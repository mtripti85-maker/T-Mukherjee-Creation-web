import { ServiceItem, FeatureCard, BaniScenario, EbookItem, MSMEInfo } from "../types";

export const COMPANY_DETAILS = {
  name: "T Mukherjee Creation",
  tagline: "Building AI-Powered Educational Solutions for India",
  msmeBadge: "Official MSME Micro Enterprise",
  foundedDate: "July 2026",
  location: "Kolkata, West Bengal – 700033",
  addressFull: "Kolkata, West Bengal – 700033, India",
  destinationEmail: "tmukherjeecreation@gmail.com",
  aboutSummary: `Welcome to T Mukherjee Creation, specializing in innovative educational technology, AI spoken English tutors, and digital publishing services in Kolkata, West Bengal.`,
  aboutFull: `T Mukherjee Creation is dedicated to democratizing English language education across India through cutting-edge AI-powered solutions and accessible digital learning content. Our mission is to bridge native Indian languages with fluent global English communication through personalized, interactive AI spoken tutors like SPENA AI : English Learning coach.`,
};

export function buildContactMailtoUrl(payload: {
  name: string;
  phone: string;
  email: string;
  subject?: string;
  organization?: string;
  message?: string;
}): string {
  const cleanSubject = (payload.subject || "Website Inquiry").replace(/[\r\n]+/g, " ").trim().slice(0, 150);
  const bodyLines = [
    `Name: ${payload.name.trim()}`,
    `Phone: ${payload.phone.trim()}`,
    `Email: ${payload.email.trim()}`,
    payload.organization?.trim() ? `Organization: ${payload.organization.trim()}` : "",
    "",
    "Message:",
    payload.message?.trim() || "(No additional message provided)",
  ].filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""));

  const params = new URLSearchParams({
    subject: `[Website Inquiry] ${cleanSubject}`,
    body: bodyLines.join("\n"),
  });
  return `mailto:${COMPANY_DETAILS.destinationEmail}?${params.toString().replace(/\+/g, "%20")}`;
}

export interface ContactSubmissionPayload {
  name: string;
  phone: string;
  email: string;
  subject?: string;
  organization?: string;
  message?: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  referenceId?: string;
  message?: string;
  mailtoUrl?: string;
  confirmationEmailSent?: boolean;
}

function createReferenceId(): string {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
  return `TMC-${hex}`;
}

const SERVER_UNAVAILABLE_KEY = "tmc_contact_api_unavailable_until";
const SERVER_UNAVAILABLE_TTL_MS = 10 * 60_000;
let serverContactUnavailable = false;

function isServerApiTemporarilySkipped(): boolean {
  if (serverContactUnavailable) return true;
  try {
    const raw = sessionStorage.getItem(SERVER_UNAVAILABLE_KEY);
    if (raw && Number(raw) > Date.now()) {
      serverContactUnavailable = true;
      return true;
    }
  } catch {
    // Ignore storage errors (private browsing, etc.)
  }
  return false;
}

function markServerApiTemporarilySkipped() {
  serverContactUnavailable = true;
  try {
    sessionStorage.setItem(SERVER_UNAVAILABLE_KEY, String(Date.now() + SERVER_UNAVAILABLE_TTL_MS));
  } catch {
    // Ignore storage errors
  }
}

async function fetchWithTimeout(url: string, options: RequestInit, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function submitContactInquiry(payload: ContactSubmissionPayload): Promise<ContactSubmissionResult> {
  const cleanSubject = (payload.subject || "Website Inquiry").replace(/[\r\n]+/g, " ").trim().slice(0, 150);

  // 1. Primary path: server-side SMTP route (skip repeat probes for 10 min if unconfigured)
  if (!isServerApiTemporarilySkipped()) {
    try {
      const response = await fetchWithTimeout(
        "/api/contact",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
        5000
      );

      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        return {
          ok: true,
          referenceId: data.referenceId || createReferenceId(),
          confirmationEmailSent: Boolean(data.confirmationEmailSent),
        };
      }

      // Preserve validation and rate-limit responses instead of bypassing them
      if (response.status >= 400 && response.status < 500 && response.status !== 404) {
        return {
          ok: false,
          message: data.error || "Please check your details and try again.",
        };
      }

      if (response.status === 404 || response.status === 503) {
        markServerApiTemporarilySkipped();
      }
    } catch (err) {
      console.warn("Primary /api/contact unavailable, trying direct delivery:", err);
    }
  }

  // 2. Direct zero-secret fallback for static/Vercel deployments without SMTP env vars
  const fallbackRefId = createReferenceId();
  try {
    const fsResponse = await fetchWithTimeout(
      `https://formsubmit.co/ajax/${COMPANY_DETAILS.destinationEmail}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `[Website Inquiry ${fallbackRefId}] ${cleanSubject}`,
          _replyto: payload.email.trim(),
          _template: "table",
          _captcha: "false",
          _honey: "",
          "Reference ID": fallbackRefId,
          Name: payload.name.trim(),
          Phone: payload.phone.trim(),
          Email: payload.email.trim(),
          ...(payload.organization?.trim() ? { Organization: payload.organization.trim() } : {}),
          Subject: cleanSubject,
          Message: payload.message?.trim() || "(No additional message provided)",
        }),
      },
      25000
    );

    const fsData = await fsResponse.json().catch(() => ({}));
    const isSuccess = fsResponse.ok && (fsData.success === true || fsData.success === "true");
    if (isSuccess) {
      return { ok: true, referenceId: fallbackRefId };
    }

    const msg = typeof fsData.message === "string" ? fsData.message : "";
    if (/activat/i.test(msg)) {
      return {
        ok: false,
        message: "A one-time activation email has been sent to activate direct web delivery. Meanwhile, click below to send your inquiry right away via your email app.",
        mailtoUrl: buildContactMailtoUrl(payload),
      };
    }
  } catch (err) {
    console.warn("Direct FormSubmit fallback failed:", err);
  }

  // 3. Final safety net: pre-filled mailto link so inquiries are never lost
  return {
    ok: false,
    message: "Direct sending is temporarily unavailable. Click below to send your completed inquiry directly via your email app.",
    mailtoUrl: buildContactMailtoUrl(payload),
  };
}

export const MSME_CREDENTIALS: MSMEInfo = {
  companyName: "T Mukherjee Creation",
  enterpriseType: "Micro Enterprise",
  ministry: "Ministry of Micro, Small and Medium Enterprises (MoMSME), Govt. of India",
  registrationDate: "July 2026",
  udyamStatus: "Verified MSME Micro Enterprise (Govt. of India Registered)",
  city: "Kolkata",
  state: "West Bengal",
  pinCode: "700033",
  address: "Kolkata, West Bengal – 700033",
  nicCode: "85590 - Other education n.e.c / 58110 - Publishing of books and digital learning software",
  activity: "Services & Educational Technology Software Development",
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "ai-english-apps",
    title: "AI Powered English Learning Apps",
    shortDesc: "Develop intelligent spoken English applications powered by AI that help Indian learners improve fluency, pronunciation, grammar, and conversational confidence.",
    fullDesc: "Our flagship AI tutor, SPENA AI : English Learning coach, offers real-time spoken conversation simulation, instant voice pronunciation evaluation, and personalized daily fluency goals tuned specifically for Indian accent patterns and native language speakers.",
    iconName: "Sparkles",
    badge: "Flagship Innovation",
    highlightApp: "SPENA AI : English Learning coach",
    features: [
      "Real-time instant spoken conversation simulation",
      "AI pronunciation advice & fluency scoring",
      "Gentle live grammar feedback & alternative phrasing",
      "42+ Real-life practice scenarios (Job interviews, Office chat, Daily life)",
      "Zero latency Turbo Engine response technology"
    ]
  },
  {
    id: "digital-publishing",
    title: "Educational Digital Publishing",
    shortDesc: "Publish educational ebooks, study materials, learning modules, interactive exercises, and comprehensive digital educational content.",
    fullDesc: "T Mukherjee Creation creates high-quality, syllabus-aligned digital ebooks, workbook series, and self-study modules that make complex English grammar and vocabulary simple and accessible for students across India.",
    iconName: "BookOpen",
    badge: "Digital Content",
    features: [
      "Interactive E-Books & Downloadable PDFs",
      "Native language translation study guides (Bengali, Hindi, etc.)",
      "Self-paced interactive workbook modules",
      "Comprehensive grammar & workplace conversation toolkits",
      "Copyright-protected digital distribution"
    ]
  },
  {
    id: "online-solutions",
    title: "Online Learning Solutions",
    shortDesc: "Develop educational web applications and digital platforms for learners, schools, and institutions throughout India.",
    fullDesc: "We design robust, accessible cloud-based educational platforms and web apps engineered to run smoothly on smartphones, low-bandwidth connections, and desktops everywhere in India.",
    iconName: "Globe",
    badge: "Web Platforms",
    features: [
      "Responsive web apps optimized for mobile and desktop",
      "Progress tracking, daily streak counters, & analytics",
      "Scalable Cloud infrastructure hosted in India",
      "Institution & classroom dashboard integration",
      "Low-bandwidth & offline-friendly caching modes"
    ]
  },
  {
    id: "language-support",
    title: "Language Support & Native Bridge",
    shortDesc: "Provide learning assistance for non-native English speakers through interactive AI-based educational tools and translation bridges.",
    fullDesc: "Our proprietary Language Bridge enables learners to express thoughts in Bengali, Hindi, Tamil, Telugu, and other regional Indian languages, and instantly see how to construct natural, fluent English sentences.",
    iconName: "Languages",
    badge: "Inclusion Tech",
    features: [
      "Thought-to-English translation guidance",
      "Supports Bengali, Hindi, Tamil, Telugu, Marathi & more",
      "Contextual phrase recommendations & idiom builders",
      "Accent-neutral phonetics and pronunciation audio",
      "Tailored for first-generation English learners"
    ]
  }
];

export const WHY_CHOOSE_US: FeatureCard[] = [
  {
    id: "ai-tech",
    title: "AI Powered Technology",
    description: "State-of-the-art Generative AI tuned with zero-latency speech pipelines for natural, human-like voice conversation.",
    iconName: "Cpu",
    tag: "Next-Gen Tech"
  },
  {
    id: "secure",
    title: "Secure Digital Platform",
    description: "Built with Indian data protection compliance, SSL encryption, and high-security cloud infrastructure.",
    iconName: "Lock",
    tag: "100% Data Protection"
  },
  {
    id: "learner-focused",
    title: "Learner Focused",
    description: "Tailored specifically for non-native Indian speakers with native language bridges (Bengali, Hindi, Tamil, Telugu).",
    iconName: "UserCheck",
    tag: "Student Centric"
  },
  {
    id: "affordable",
    title: "Affordable Learning",
    description: "High quality educational software made accessible and cost-effective to empower every learner across India.",
    iconName: "IndianRupee",
    tag: "Democratized Access"
  },
  {
    id: "made-in-india",
    title: "Made in India",
    description: "Proudly designed, developed, and published from Kolkata, West Bengal for a self-reliant digital India.",
    iconName: "Flag",
    tag: "Atmanirbhar Bharat"
  }
];

export const BANI_FEATURED_SCENARIOS: BaniScenario[] = [
  {
    id: "introduce-yourself",
    title: "Introduce Yourself",
    category: "BEGINNER",
    categoryLabel: "Beginner",
    description: "Perfect your professional elevator pitch dynamically for interviews, meetups, and networking.",
    iconName: "User",
    sampleQuestions: [
      "Can you briefly introduce yourself?",
      "Tell me about your background and interests.",
      "How do you describe your current role or studies?"
    ],
    suggestedOpening: "Hello! My name is Alex, and I am excited to share my background with you."
  },
  {
    id: "job-interview",
    title: "Job Interview",
    category: "PRO PREP",
    categoryLabel: "Pro Prep",
    description: "Train for behavioral interviews, HR screening, tough technical questions, and career discussions.",
    iconName: "Briefcase",
    sampleQuestions: [
      "Why do you want to join our organization?",
      "What are your key strengths and areas of growth?",
      "Describe a difficult situation you solved at work or college."
    ],
    suggestedOpening: "Thank you for giving me this opportunity. I have prepared thoroughly for this interview."
  },
  {
    id: "office-chat",
    title: "Office Chat",
    category: "WORKPLACE",
    categoryLabel: "Workplace",
    description: "Simulate small talk, team meetings, email updates, and daily business cooperation smoothly.",
    iconName: "MessageSquare",
    sampleQuestions: [
      "How is the project progress coming along?",
      "Could we schedule a quick call to align on deadline?",
      "What are your thoughts on the new proposal?"
    ],
    suggestedOpening: "Good morning team! Hope you all had a productive week so far."
  },
  {
    id: "meet-teacher",
    title: "Meet Teacher",
    category: "DAILY LIFE",
    categoryLabel: "Daily Life",
    description: "Discuss exam scores, assignment feedback, and academic guidance with tutors gracefully.",
    iconName: "GraduationCap",
    sampleQuestions: [
      "Could you please explain my grade on the essay?",
      "How can I improve my English presentation skills?",
      "What study materials do you recommend for upcoming tests?"
    ],
    suggestedOpening: "Hello Sir/Madam, thank you for taking the time to review my academic progress today."
  },
  {
    id: "describe-education",
    title: "Describe Your Education",
    category: "ACADEMICS",
    categoryLabel: "Academics",
    description: "Articulate your school, university degrees, academic honors, and specialization confidently.",
    iconName: "BookMarked",
    sampleQuestions: [
      "Where did you complete your graduation?",
      "What subjects were your primary focus?",
      "How did your academic projects prepare you for your career?"
    ],
    suggestedOpening: "I completed my Bachelor's degree with a focus on science and digital technology."
  },
  {
    id: "talk-experience",
    title: "Talk About Experience",
    category: "PRO PREP",
    categoryLabel: "Pro Prep",
    description: "Detail your past work, internships, volunteer projects, and practical skills clearly.",
    iconName: "Award",
    sampleQuestions: [
      "Walk me through your work experience so far.",
      "What was your biggest achievement in your previous role?",
      "How do you handle team collaboration?"
    ],
    suggestedOpening: "Over the past two years, I have gained valuable experience leading digital projects."
  }
];

export const EBOOKS_CATALOG: EbookItem[] = [
  {
    id: "eb1",
    title: "Master Spoken English with SPENA AI : English Learning coach",
    subtitle: "A Complete Guide for Indian Learners from Beginner to Fluent Speaker",
    author: "T Mukherjee Creation Editorial Team",
    category: "Spoken English & AI Tutors",
    pages: 184,
    format: "PDF & Interactive EPUB",
    description: "Discover practical strategies to overcome speech hesitation, master syllable stress, and leverage AI tutors like SPENA AI : English Learning coach for fast conversational fluency.",
    coverGradient: "from-pink-600 via-purple-600 to-indigo-700",
    previewExcerpt: "Chapter 1: The Psychology of Speaking Confidence. Most Indian learners hesitate not because they lack vocabulary, but because they fear grammatical mistakes. SPENA AI breaks this barrier...",
    rating: 4.9
  },
  {
    id: "eb2",
    title: "Bengali to English Fluency Bridge",
    subtitle: "বাংলা থেকে সহজ ইংরেজি কথোপকথন Masterclass",
    author: "T Mukherjee Creation",
    category: "Regional Language Support",
    pages: 142,
    format: "Digital E-Book",
    description: "Specially crafted for Bengali speakers in West Bengal and Kolkata to seamlessly translate everyday thoughts into natural, polished English.",
    coverGradient: "from-blue-600 via-cyan-600 to-teal-700",
    previewExcerpt: "অধ্যায় ১: চিন্তা থেকে বাক্যে রূপান্তর। বাংলায় আমরা যেভাবে ভাবি, ইংরেজিতে সরাসরি অনুবাদ করলে অনেক সময় বাক্যটি আড়ষ্ট শোনায়...",
    rating: 4.95
  },
  {
    id: "eb3",
    title: "Corporate & Workplace English Mastery",
    subtitle: "Elevator Pitches, Job Interviews, Emails, and Professional Presentation Skills",
    author: "T Mukherjee Creation Publishing",
    category: "Professional Development",
    pages: 210,
    format: "E-Book + Audio Exercises",
    description: "A comprehensive handbook for job seekers, software professionals, and students preparing for corporate careers in Kolkata and across India.",
    coverGradient: "from-amber-500 via-orange-600 to-red-700",
    previewExcerpt: "Section 2: The Art of the Elevator Pitch. In 60 seconds, your introduction must highlight your value proposition, background, and enthusiasm...",
    rating: 4.88
  }
];

export const FAQS_LIST = [
  {
    question: "What makes SPENA AI : English Learning coach different from traditional English coaching?",
    answer: "SPENA AI : English Learning coach is an AI-powered spoken tutor available 24/7. It provides zero-latency voice interaction, real-time grammar polish, accent-neutral pronunciation advice, and a specialized Language Bridge for Bengali, Hindi, Tamil, and Telugu speakers."
  },
  {
    question: "Where is T Mukherjee Creation located?",
    answer: "Our registered corporate office is located in Kolkata, West Bengal – 700033, India."
  },
  {
    question: "Are your educational ebooks accessible on mobile devices?",
    answer: "Yes, all our digital publishing materials and ebooks are formatted in responsive PDF and EPUB formats, accessible on smartphones, tablets, e-readers, and computers."
  }
];
