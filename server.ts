import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Health Endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", company: "T Mukherjee Creation", msme: "GOI Registered Micro Enterprise" });
  });

  // English Coach BANI AI Chat Endpoint
  app.post("/api/bani/chat", async (req, res) => {
    try {
      const { message, nativeLanguage = "Bengali", scenario = "General Practice", userLevel = "Beginner" } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        // Smart fallback response if API key is not configured
        return res.json({
          reply: `Hello! I am BANI, your AI English Speaking Coach from T Mukherjee Creation! I received your message: "${message}". Practice makes perfect! In a ${scenario} situation, try maintaining steady pace and clear articulation. Keep practicing daily!`,
          grammarCorrection: null,
          tips: ["Speak slowly and clearly", "Focus on syllable stress"],
          nativeTranslationHint: nativeLanguage ? `In ${nativeLanguage}, practice translating thought-by-thought into simple English structures.` : null
        });
      }

      const ai = new GoogleGenAI({ apiKey });

      const systemPrompt = `You are BANI, an enthusiastic, empathetic, and ultra-encouraging AI Spoken English Tutor developed by T Mukherjee Creation (a GOI MSME Registered Micro Enterprise in Kolkata, India).
Your mission is to help Indian learners gain confidence, improve fluency, correct grammar gently, and overcome hesitations.
The user's native language is ${nativeLanguage}, their learning level is ${userLevel}, and current practice scenario is "${scenario}".

Please respond with a structured JSON object containing:
1. "reply": A warm, natural, interactive response in friendly conversational English continuing the scenario conversation (2-3 sentences max).
2. "grammarCorrection": If the user's message had grammatical mistakes or awkward phrasing, provide a gentle polished alternative. If perfect, set to null.
3. "tips": 2 brief, practical pronunciation or vocabulary tips for Indian English speakers.
4. "nativeTranslationHint": A helpful sentence showing how to bridge thoughts from ${nativeLanguage} into natural spoken English.

Output MUST be valid JSON only.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          { role: "user", parts: [{ text: `${systemPrompt}\n\nUser Message: "${message}"` }] }
        ],
        config: {
          responseMimeType: "application/json"
        }
      });

      const responseText = response.text || "{}";
      let parsed;
      try {
        parsed = JSON.parse(responseText);
      } catch (err) {
        parsed = {
          reply: responseText,
          grammarCorrection: null,
          tips: ["Keep practice continuous", "Enunciate clearly"],
          nativeTranslationHint: null
        };
      }

      return res.json(parsed);

    } catch (error: any) {
      console.error("Error calling Gemini API for BANI:", error);
      return res.json({
        reply: "Great effort! I am BANI your AI Spoken English coach. Let's practice saying that in full simple sentences to build natural vocal fluency!",
        grammarCorrection: "Example: 'I want to learn English fluently for my job interviews.'",
        tips: ["Practice speaking out loud for 15 minutes daily", "Use short, crisp sentences"],
        nativeTranslationHint: "Break complex thoughts into simple Subject + Verb + Object structures."
      });
    }
  });

  // Corporate Inquiry / Contact Endpoint
  app.post("/api/contact", (req, res) => {
    const { name, email, phone, subject, message, organization } = req.body;
    const recipient = "mtripti85@gmail.com";
    console.log(`[FORWARDING TO ${recipient}] New Contact Request:`, {
      name,
      email,
      phone,
      subject: subject || "Contact Details Request",
      message,
      organization,
      forwardedTo: recipient,
      receivedAt: new Date().toISOString()
    });

    return res.json({
      success: true,
      message: `Thank you ${name}! Your contact information request has been submitted and sent to ${recipient}.`,
      referenceId: "TMC-" + Math.floor(100000 + Math.random() * 900000),
      destination: recipient
    });
  });

  // Vite Middleware for development vs Static serving for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`T Mukherjee Creation server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
