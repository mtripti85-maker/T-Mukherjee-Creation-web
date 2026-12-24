import type { IncomingMessage, ServerResponse } from "node:http";
import crypto from "node:crypto";
import nodemailer from "nodemailer";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d][\d\s\-()]{5,24}$/;
const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_MS = 15 * 60_000;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

type ApiRequest = IncomingMessage & {
  body?: unknown;
};

type ApiResponse = ServerResponse & {
  status?: (code: number) => ApiResponse;
  json?: (body: unknown) => void;
};

function setSecurityHeaders(res: ApiResponse) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "microphone=(), camera=(), geolocation=()");
  res.setHeader("X-DNS-Prefetch-Control", "off");
  res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
  res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
}

function sendJson(res: ApiResponse, statusCode: number, payload: unknown) {
  setSecurityHeaders(res);
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.statusCode = statusCode;
  res.end(JSON.stringify(payload));
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripSurroundingQuotes(val: string): string {
  return val.trim().replace(/^["']|["']$/g, "").trim();
}

function stripKeyPrefix(val: string, keyName: string): string {
  const cleaned = stripSurroundingQuotes(val);
  const prefixRegex = new RegExp(`^${keyName}\\s*=\\s*`, "i");
  return stripSurroundingQuotes(cleaned.replace(prefixRegex, ""));
}

function normalizeEmailValue(val: string, keyName: string): string {
  let cleaned = stripKeyPrefix(val, keyName);
  cleaned = cleaned.replace(/^mailto:\s*/i, "").trim();
  const angleMatch = cleaned.match(/<([^<>]+)>/);
  if (angleMatch) {
    cleaned = angleMatch[1].trim();
  }
  return cleaned.trim();
}

function normalizeHostValue(val: string): string {
  let cleaned = stripKeyPrefix(val, "SMTP_HOST");
  cleaned = cleaned.replace(/^https?:\/\//i, "").split("/")[0].trim();
  return cleaned;
}

function getClientIp(req: ApiRequest): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) {
    return forwarded.split(",")[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded[0]) {
    return forwarded[0].split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function checkRateLimit(clientIp: string): number | null {
  const now = Date.now();
  if (rateLimitStore.size > 500) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (now >= entry.resetAt) rateLimitStore.delete(key);
    }
  }

  const existing = rateLimitStore.get(clientIp);
  if (!existing || now >= existing.resetAt) {
    rateLimitStore.set(clientIp, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return null;
  }
  if (existing.count >= RATE_LIMIT_MAX) {
    return Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
  }
  existing.count += 1;
  return null;
}

async function parseJsonBody(req: ApiRequest): Promise<Record<string, unknown> | "too_large" | "invalid"> {
  if (req.body !== undefined) {
    if (typeof req.body === "string") {
      if (Buffer.byteLength(req.body, "utf8") > MAX_BODY_BYTES) return "too_large";
      try {
        const parsed = JSON.parse(req.body);
        return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : {};
      } catch {
        return "invalid";
      }
    }
    if (typeof req.body === "object" && req.body !== null) {
      return req.body as Record<string, unknown>;
    }
    return {};
  }

  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    let settled = false;

    req.on("data", (chunk: Buffer | string) => {
      if (settled) return;
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      totalBytes += buf.length;
      if (totalBytes > MAX_BODY_BYTES) {
        settled = true;
        resolve("too_large");
        req.destroy();
        return;
      }
      chunks.push(buf);
    });

    req.on("end", () => {
      if (settled) return;
      settled = true;
      const raw = Buffer.concat(chunks).toString("utf8").trim();
      if (!raw) return resolve({});
      try {
        const parsed = JSON.parse(raw);
        resolve(parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : {});
      } catch {
        resolve("invalid");
      }
    });

    req.on("error", () => {
      if (settled) return;
      settled = true;
      resolve("invalid");
    });
  });
}

function getMailTransporter() {
  const rawUser = process.env.SMTP_USER;
  const rawPass = process.env.SMTP_PASS;
  const smtpUser = rawUser ? normalizeEmailValue(rawUser, "SMTP_USER") : "";
  const smtpPass = rawPass ? stripKeyPrefix(rawPass, "SMTP_PASS").replace(/\s+/g, "") : "";
  if (!smtpUser || !smtpPass) return { missingConfig: true as const };

  if (!EMAIL_REGEX.test(smtpUser)) {
    return { invalidConfig: true as const };
  }

  const rawHost = process.env.SMTP_HOST ? normalizeHostValue(process.env.SMTP_HOST) : "";
  const smtpHost = rawHost || "smtp.gmail.com";
  const rawPort = process.env.SMTP_PORT ? stripKeyPrefix(process.env.SMTP_PORT, "SMTP_PORT") : "465";
  const parsedPort = Number.parseInt(rawPort, 10);
  const smtpPort = Number.isFinite(parsedPort) && parsedPort > 0 && parsedPort <= 65535 ? parsedPort : 465;

  return {
    missingConfig: false as const,
    invalidConfig: false as const,
    senderAddress: smtpUser,
    transporter: nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 10000,
    }),
  };
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { error: "Method not allowed." });
  }

  const retryAfter = checkRateLimit(getClientIp(req));
  if (retryAfter !== null) {
    res.setHeader("Retry-After", String(retryAfter));
    return sendJson(res, 429, { error: "Too many requests. Please wait a moment and try again." });
  }

  const body = await parseJsonBody(req);
  if (body === "too_large") {
    return sendJson(res, 413, { error: "Request body is too large." });
  }
  if (body === "invalid") {
    return sendJson(res, 400, { error: "Invalid JSON request body." });
  }

  const name = sanitizeText(body.name, 120);
  const email = sanitizeText(body.email, 254);
  const phone = sanitizeText(body.phone, 25);
  const subject = sanitizeText(body.subject, 150) || "Contact Details Request";
  const message = sanitizeText(body.message, 2000);
  const organization = sanitizeText(body.organization, 150);

  if (!name) {
    return sendJson(res, 400, { error: "Please provide your full name." });
  }
  if (!EMAIL_REGEX.test(email)) {
    return sendJson(res, 400, { error: "Please provide a valid email address." });
  }
  if (!phone || !PHONE_REGEX.test(phone)) {
    return sendJson(res, 400, { error: "Please provide a valid phone number." });
  }

  const mailConfig = getMailTransporter();
  if (mailConfig.missingConfig) {
    console.error("[CONTACT_INQUIRY] Email delivery failed: missing SMTP environment variables.");
    return sendJson(res, 503, {
      error: "Unable to deliver your inquiry right now. Please try again later.",
    });
  }
  if (mailConfig.invalidConfig) {
    console.error("[CONTACT_INQUIRY] Email delivery failed: SMTP_USER is not a valid email address.");
    return sendJson(res, 502, {
      error: "Unable to deliver your inquiry right now. Please try again later.",
    });
  }

  const referenceId = "TMC-" + crypto.randomBytes(4).toString("hex").toUpperCase();
  const configuredRecipient = process.env.CONTACT_RECIPIENT_EMAIL
    ? normalizeEmailValue(process.env.CONTACT_RECIPIENT_EMAIL, "CONTACT_RECIPIENT_EMAIL")
    : "";
  const recipientEmail =
    configuredRecipient && EMAIL_REGEX.test(configuredRecipient)
      ? configuredRecipient
      : "tmukherjeecreation@gmail.com";

  let confirmationEmailSent = false;
  try {
    const { senderAddress, transporter } = mailConfig;
    const safeTextLines = [
      `Reference ID: ${referenceId}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      organization ? `Organization: ${organization}` : "",
      `Subject: ${subject}`,
      "",
      "Message:",
      message || "(No additional message provided)",
    ]
      .filter(Boolean)
      .join("\n");

    const safeHtml = `
      <div style="font-family: Arial, sans-serif; color: #1e293b; line-height: 1.5;">
        <h2 style="margin: 0 0 12px;">New Website Inquiry (${escapeHtml(referenceId)})</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        ${organization ? `<p><strong>Organization:</strong> ${escapeHtml(organization)}</p>` : ""}
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong><br/>${escapeHtml(message || "(No additional message provided)")}</p>
      </div>
    `;

    const confirmText = [
      `Hello ${name},`,
      "",
      "Thank you for contacting T Mukherjee Creation! We have received your inquiry successfully.",
      `Reference ID: ${referenceId}`,
      `Subject: ${subject}`,
      "",
      "Our representative in Kolkata will review your message and get back to you shortly.",
      "",
      "Warm regards,",
      "T Mukherjee Creation",
    ].join("\n");

    const confirmHtml = `
      <div style="font-family: Arial, sans-serif; color: #1e293b; line-height: 1.6; max-width: 560px;">
        <h2 style="margin: 0 0 12px; color: #047857;">Thank You for Reaching Out!</h2>
        <p>Hello <strong>${escapeHtml(name)}</strong>,</p>
        <p>We have received your inquiry at <strong>T Mukherjee Creation</strong>. Our representative in Kolkata will review your request and contact you shortly.</p>
        <div style="background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 10px; padding: 12px 16px; margin: 16px 0;">
          <p style="margin: 0;"><strong>Reference ID:</strong> ${escapeHtml(referenceId)}</p>
          <p style="margin: 4px 0 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        </div>
        <p style="color: #64748b; font-size: 13px; margin-top: 20px;">Warm regards,<br/><strong>T Mukherjee Creation</strong><br/>Kolkata, West Bengal – 700033</p>
      </div>
    `;

    const [adminResult, confirmResult] = await Promise.allSettled([
      transporter.sendMail({
        from: `"T Mukherjee Creation Website" <${senderAddress}>`,
        to: recipientEmail,
        replyTo: email,
        subject: `[Website Inquiry ${referenceId}] ${subject}`,
        text: safeTextLines,
        html: safeHtml,
      }),
      transporter.sendMail({
        from: `"T Mukherjee Creation" <${senderAddress}>`,
        to: email,
        subject: `Confirmation: We received your inquiry (${referenceId})`,
        text: confirmText,
        html: confirmHtml,
      }),
    ]);

    if (adminResult.status === "rejected") {
      throw adminResult.reason;
    }

    if (confirmResult.status === "fulfilled") {
      confirmationEmailSent = true;
    } else {
      const cErr = confirmResult.reason as { code?: string; responseCode?: number };
      console.error("[CONTACT_INQUIRY] Confirmation email failed:", {
        code: cErr?.code || "UNKNOWN",
        responseCode: cErr?.responseCode ?? null,
      });
    }
  } catch (err: unknown) {
    const mailErr = err as { code?: string; responseCode?: number; command?: string };
    console.error("[CONTACT_INQUIRY] Email delivery failed:", {
      code: mailErr?.code || "UNKNOWN",
      responseCode: mailErr?.responseCode ?? null,
      command: mailErr?.command || null,
    });
    return sendJson(res, 502, {
      error: "Unable to deliver your inquiry right now. Please try again later.",
    });
  }

  console.log("[CONTACT_INQUIRY]", {
    referenceId,
    subject,
    hasOrganization: Boolean(organization),
    messageLength: message.length,
    emailDelivered: true,
    confirmationEmailSent,
    receivedAt: new Date().toISOString(),
  });

  return sendJson(res, 200, {
    success: true,
    message: "Thank you! Your contact information request has been submitted successfully.",
    referenceId,
    confirmationEmailSent,
  });
}
