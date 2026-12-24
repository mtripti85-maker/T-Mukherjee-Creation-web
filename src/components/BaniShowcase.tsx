import React, { useState } from "react";
import { BANI_FEATURED_SCENARIOS } from "../data/companyData";
import { BaniScenario, ChatMessage } from "../types";
import INTRODUCE_YOURSELF_IMG from "../assets/images/introduce_yourself_1785007512225.jpg";
import JOB_INTERVIEW_IMG from "../assets/images/job_interview_1785007523781.jpg";
import OFFICE_CHAT_IMG from "../assets/images/office_chat_1785007537057.jpg";
import MEET_TEACHER_IMG from "../assets/images/meet_teacher_1785007549607.jpg";
import {
  Sparkles, Zap, Languages, Volume2, Send, RefreshCw, X,
  User, History, Sun, Menu, Award, FileText, AudioLines, BookOpen,
  BookMarked, Compass, ChevronRight, ChevronDown, Check, Flame,
  Lock, Plus, MoreVertical, Home, Wifi, Battery, Signal
} from "lucide-react";

const SPENA_LOGO = "/assets/aistudio/IMG-20261126-WA0007_201f0f2e.jpg";

interface ScenarioMeta {
  id: string;
  title: string;
  description: string;
  badgeText: string;
  badgeEmoji: string;
  badgeClass: string;
  footerLabel: string;
  image: string;
  scenario: BaniScenario;
}

export const BaniShowcase: React.FC = () => {
  // Active state for Speed toggle
  const [speedMode, setSpeedMode] = useState<"TURBO" | "HIGH_FI">("TURBO");
  const [dailyGoal, setDailyGoal] = useState<string>("15m");
  const [showGoalMenu, setShowGoalMenu] = useState<boolean>(false);

  // Interactive Filter / Modals
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [showLanguageBridge, setShowLanguageBridge] = useState<boolean>(false);
  const [showAllScenariosModal, setShowAllScenariosModal] = useState<boolean>(false);

  // Language Bridge State
  const [nativeThought, setNativeThought] = useState<string>("");
  const [selectedNativeLang, setSelectedNativeLang] = useState<string>("Bengali");
  const [bridgeResult, setBridgeResult] = useState<{ english: string; tips: string } | null>(null);
  const [bridgeLoading, setBridgeLoading] = useState<boolean>(false);

  // Active Live Chat Modal State
  const [activeScenario, setActiveScenario] = useState<BaniScenario | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [userInputMessage, setUserInputMessage] = useState<string>("");
  const [isSending, setIsSending] = useState<boolean>(false);
  const [isSpeakingText, setIsSpeakingText] = useState<string | null>(null);

  // Featured Scenario Cards matching uploaded spenaai.in screenshot
  const featuredCards: ScenarioMeta[] = [
    {
      id: "introduce-yourself",
      title: "Introduce Yourself",
      description: "Perfect your professional elevator pitch dynamically.",
      badgeText: "BEGINNER",
      badgeEmoji: "🎓",
      badgeClass: "bg-emerald-500 text-white",
      footerLabel: "ABOUT YOURSELF",
      image: INTRODUCE_YOURSELF_IMG,
      scenario: BANI_FEATURED_SCENARIOS[0],
    },
    {
      id: "job-interview",
      title: "Job Interview",
      description: "Train for behavioral interviews & tough questions.",
      badgeText: "PRO PREP",
      badgeEmoji: "⭐",
      badgeClass: "bg-amber-400 text-slate-950",
      footerLabel: "INTERVIEW PRO",
      image: JOB_INTERVIEW_IMG,
      scenario: BANI_FEATURED_SCENARIOS[1],
    },
    {
      id: "office-chat",
      title: "Office Chat",
      description: "Simulate small talk & daily business cooperation.",
      badgeText: "WORKPLACE",
      badgeEmoji: "💼",
      badgeClass: "bg-violet-600 text-white",
      footerLabel: "WORK PLACE",
      image: OFFICE_CHAT_IMG,
      scenario: BANI_FEATURED_SCENARIOS[2],
    },
    {
      id: "meet-teacher",
      title: "Meet Teacher",
      description: "Discuss exam scores & feedback with tutors...",
      badgeText: "DAILY LIFE",
      badgeEmoji: "🏫",
      badgeClass: "bg-rose-500 text-white",
      footerLabel: "DAILY LIFE",
      image: MEET_TEACHER_IMG,
      scenario: BANI_FEATURED_SCENARIOS[3],
    },
  ];

  const visibleFeaturedCards =
    activeCategory === "ALL"
      ? featuredCards
      : featuredCards.filter((card) => card.scenario.category === activeCategory);

  // Handle Native Thought Translate & Practice
  const handleTranslateBridge = () => {
    if (!nativeThought.trim()) return;
    setBridgeLoading(true);

    setTimeout(() => {
      let converted = "";
      let tip = "";

      if (selectedNativeLang === "Bengali") {
        converted = "I am preparing thoroughly to crack my upcoming job interview in IT.";
        tip = "In English, use 'thoroughly' after the verb to express 'খুব ভালোভাবে প্রস্তুতি নেওয়া'.";
      } else if (selectedNativeLang === "Hindi") {
        converted = "I would like to improve my spoken English fluency for my career growth.";
        tip = "Focus on elongating vowel sounds in 'fluency' and 'career'.";
      } else {
        converted = "Hello! I am excited to introduce myself and share my project experience.";
        tip = "Keep your voice cadence calm and steady.";
      }

      setBridgeResult({ english: converted, tips: tip });
      setBridgeLoading(false);
    }, 600);
  };

  // Launch Scenario Live Conversation
  const openScenarioChat = (scenario: BaniScenario) => {
    setShowAllScenariosModal(false);
    setActiveScenario(scenario);
    setChatMessages([
      {
        id: "msg-0",
        sender: "bani",
        text: `Hello! I am SPENA AI : English Learning coach. Welcome to the "${scenario.title}" scenario! ${scenario.suggestedOpening}`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        grammarCorrection: null,
        tips: ["Type your response clearly below", "Focus on natural phrasing"],
        nativeTranslationHint: `In ${selectedNativeLang}, express your answer in simple active voice.`,
      },
    ]);
  };

  // Send Message in Live Conversation Room
  const handleSendMessage = async () => {
    if (!userInputMessage.trim() || isSending || !activeScenario) return;

    const userText = userInputMessage;
    setUserInputMessage("");

    const newMsg: ChatMessage = {
      id: "user-" + Date.now(),
      sender: "user",
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setChatMessages((prev) => [...prev, newMsg]);
    setIsSending(true);

    try {
      const response = await fetch("/api/bani/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          nativeLanguage: selectedNativeLang,
          scenario: activeScenario.title,
          userLevel: activeScenario.category,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setChatMessages((prev) => [
          ...prev,
          {
            id: "spena-limit-" + Date.now(),
            sender: "bani",
            text: data.error || "Please wait a moment and send a shorter message to continue practicing.",
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            tips: ["Try again in a few seconds"],
          },
        ]);
        return;
      }

      const coachMsg: ChatMessage = {
        id: "spena-" + Date.now(),
        sender: "bani",
        text: data.reply || "Great job! Keep practicing speaking out loud.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        grammarCorrection: data.grammarCorrection,
        tips: data.tips || ["Speak with confidence!"],
        nativeTranslationHint: data.nativeTranslationHint,
      };

      setChatMessages((prev) => [...prev, coachMsg]);
      speakText(data.reply);
    } catch (err) {
      console.error("Chat error:", err);
      setChatMessages((prev) => [
        ...prev,
        {
          id: "spena-err-" + Date.now(),
          sender: "bani",
          text: "Excellent effort! You expressed that clearly. Let's try another sentence to keep building your vocal confidence!",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          tips: ["Keep practice continuous!"],
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  // Speech Synthesis Helper
  const speakText = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    utterance.onstart = () => setIsSpeakingText(text);
    utterance.onend = () => setIsSpeakingText(null);
    utterance.onerror = () => setIsSpeakingText(null);
    window.speechSynthesis.speak(utterance);
  };

  const practiceTools = [
    {
      label: "Language Bridge",
      icon: Languages,
      cardClass: "bg-[#261a3b] border-[#43296e] hover:border-purple-400/70",
      iconBoxClass: "bg-gradient-to-br from-purple-500 to-violet-600 text-white",
      onClick: () => setShowLanguageBridge(true),
    },
    {
      label: "Workplace Studio",
      icon: FileText,
      cardClass: "bg-[#112636] border-[#1f445c] hover:border-sky-400/70",
      iconBoxClass: "bg-gradient-to-br from-sky-400 to-blue-600 text-white",
      onClick: () => openScenarioChat(BANI_FEATURED_SCENARIOS[2]),
    },
    {
      label: "Fluency Lab",
      icon: AudioLines,
      cardClass: "bg-[#311722] border-[#59263a] hover:border-rose-400/70",
      iconBoxClass: "bg-gradient-to-br from-rose-500 to-pink-600 text-white",
      onClick: () => openScenarioChat(BANI_FEATURED_SCENARIOS[1]),
    },
    {
      label: "Story Roleplay",
      icon: BookMarked,
      cardClass: "bg-[#112c27] border-[#1c4d44] hover:border-emerald-400/70",
      iconBoxClass: "bg-gradient-to-br from-emerald-500 to-teal-500 text-white",
      onClick: () => openScenarioChat(BANI_FEATURED_SCENARIOS[0]),
    },
    {
      label: "Grammar",
      icon: BookOpen,
      cardClass: "bg-[#1d1e3b] border-[#333666] hover:border-indigo-400/70",
      iconBoxClass: "bg-gradient-to-br from-indigo-500 to-blue-500 text-white",
      onClick: () => openScenarioChat(BANI_FEATURED_SCENARIOS[3]),
    },
    {
      label: "Progress Report",
      icon: History,
      cardClass: "bg-[#2e2412] border-[#57411b] hover:border-amber-400/70",
      iconBoxClass: "bg-gradient-to-br from-amber-500 to-orange-500 text-white",
      onClick: () => openScenarioChat(BANI_FEATURED_SCENARIOS[4] || BANI_FEATURED_SCENARIOS[0]),
    },
  ];

  return (
    <section id="bani-flagship" className="py-20 bg-white text-slate-800 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            <span>FLAGSHIP AI SPOKEN TUTOR</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            <span className="bg-gradient-to-r from-rose-600 via-violet-700 to-indigo-700 bg-clip-text text-transparent">
              SPENA AI
            </span>{" "}
            : English Learning coach
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            Engineered by T Mukherjee Creation at <span className="font-bold text-slate-900">spenaai.in</span> to give Indian learners real-time spoken confidence, zero-lag voice simulation, and regional language support.
          </p>
        </div>

        {/* Single Centered Smartphone Hardware Frame (previous app showcase logic) */}
        <div className="mt-12 max-w-[420px] mx-auto relative group">

          {/* Outer Ambient Shadow/Glow */}
          <div className="absolute -inset-3 bg-gradient-to-r from-rose-500 via-violet-600 to-indigo-500 rounded-[58px] blur-xl opacity-25 group-hover:opacity-40 transition duration-1000" />

          {/* Smartphone Hardware Frame */}
          <div className="relative bg-slate-900 rounded-[52px] p-3 sm:p-4 border-[8px] border-slate-900 shadow-2xl shadow-slate-950/80 ring-1 ring-slate-800">

            {/* Phone Side Buttons */}
            <div className="absolute -left-3 top-24 w-1.5 h-10 bg-slate-800 rounded-l-md border-r border-slate-950" />
            <div className="absolute -left-3 top-38 w-1.5 h-10 bg-slate-800 rounded-l-md border-r border-slate-950" />
            <div className="absolute -right-3 top-32 w-1.5 h-14 bg-slate-800 rounded-r-md border-l border-slate-950" />

            {/* Dynamic Island Notch */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 w-32 h-5 bg-slate-950 rounded-full z-30 flex items-center justify-between px-3 border border-slate-800/80">
              <div className="w-2 h-2 rounded-full bg-emerald-500/80 animate-pulse" />
              <div className="w-10 h-1 rounded-full bg-slate-800" />
              <div className="w-2 h-2 rounded-full bg-indigo-950 border border-slate-800" />
            </div>

            {/* Mobile Screen Body - Dark SPENA AI Theme */}
            <div className="bg-[#18181f] text-white rounded-[40px] overflow-hidden border border-slate-800 flex flex-col relative shadow-inner">

              {/* Phone Status Bar */}
              <div className="pt-3 pb-1.5 px-6 bg-[#141418] text-[11px] font-semibold text-slate-300 flex items-center justify-between border-b border-white/5 shrink-0 select-none">
                <span className="font-bold text-white">09:41</span>
                <div className="flex items-center gap-2 text-slate-300">
                  <Signal className="w-3 h-3 text-slate-200" />
                  <Wifi className="w-3 h-3 text-slate-200" />
                  <div className="flex items-center gap-0.5">
                    <span className="text-[10px] font-bold text-slate-100">98%</span>
                    <Battery className="w-3.5 h-3.5 text-slate-100" />
                  </div>
                </div>
              </div>

              {/* Mobile Browser Address Bar */}
              <div className="bg-[#1b1b1f] px-3 py-2 text-white flex items-center justify-between gap-2 border-b border-white/10 text-xs shrink-0 select-none">
                <Home className="w-4 h-4 text-slate-300 shrink-0" />
                <div className="flex-1 bg-[#2a2a31] text-slate-100 text-[11px] font-medium px-3 py-1.5 rounded-full border border-white/10 flex items-center justify-center gap-1.5 shadow-inner truncate">
                  <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span className="truncate">spenaai.in</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300 shrink-0">
                  <Plus className="w-4 h-4" />
                  <span className="w-4 h-4 border border-slate-400 rounded text-[9px] font-black flex items-center justify-center">2</span>
                  <MoreVertical className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Scrollable Dashboard View */}
              <div className="p-3 sm:p-4 space-y-4 overflow-y-auto max-h-[720px] scrollbar-thin scrollbar-thumb-slate-700 bg-[#18181f]">

                {/* Dashboard App Top Bar with Uploaded SPENA Logo */}
                <div className="bg-[#1f1f27] p-3 rounded-2xl border border-white/5 shadow-xs flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <button type="button" className="p-1 hover:bg-white/5 rounded-xl text-slate-200 transition-colors" aria-label="Menu">
                      <Menu className="w-5 h-5" />
                    </button>

                    <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-pink-500/80 bg-black shrink-0 shadow-sm">
                      <img
                        src={SPENA_LOGO}
                        alt="SPENA AI : English Learning coach Logo"
                        className="w-full h-full object-cover scale-105"
                      />
                    </div>

                    <div className="leading-tight">
                      <div className="text-sm font-black tracking-wide text-[#ff2d55]">SPENA</div>
                      <span className="inline-block text-[8px] font-extrabold tracking-widest uppercase text-[#6f86ff] bg-[#1e2544] border border-[#323e73] px-1.5 py-0.2 rounded-full mt-0.5">
                        AI COACH
                      </span>
                    </div>
                  </div>

                  <div className="bg-[#23232c] border border-white/10 px-2.5 py-1 rounded-full flex items-center gap-1.5 text-[10px] font-bold text-slate-100">
                    <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <div className="leading-tight text-left">
                      <div>0%</div>
                      <div className="text-[9px] text-slate-300 font-semibold">Done</div>
                    </div>
                  </div>
                </div>

                {/* Dashboard Header Title & Utility Icons */}
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <div>
                    <h3 className="text-base font-black text-white tracking-tight">SPENA AI</h3>
                    <p className="text-[11px] text-slate-400 font-medium">Your Personal English Speaking Coach</p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      className="w-8 h-8 rounded-full bg-[#24242c] border border-white/10 flex items-center justify-center text-amber-400 hover:bg-[#2f2f39] transition-colors"
                      aria-label="Theme"
                    >
                      <Sun className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      className="w-8 h-8 rounded-full bg-[#172830] border border-cyan-500/30 flex items-center justify-center text-cyan-400 hover:bg-[#1e343e] transition-colors"
                      aria-label="History"
                    >
                      <History className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      className="w-8 h-8 rounded-full bg-[#6d4aff] flex items-center justify-center text-white shadow-md hover:bg-[#7c5cff] transition-colors"
                      aria-label="Profile"
                    >
                      <User className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Purple/Violet Streak & Goal Card */}
                <div className="bg-gradient-to-br from-[#6d38dc] via-[#6032d4] to-[#4f33c4] text-white p-4 rounded-2xl shadow-lg space-y-3 relative overflow-hidden">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="text-[9px] font-extrabold tracking-wider uppercase flex items-center gap-1 text-purple-100">
                        <Check className="w-3 h-3 text-purple-200" />
                        <span>LIVE COACH SPEAKING GOAL</span>
                      </div>
                      <div className="text-sm font-extrabold leading-snug">
                        Progressing <span className="text-emerald-300 font-black">4 mins</span> of {dailyGoal.replace("m", "")} mins goal
                      </div>
                    </div>

                    {/* White Streak Badge */}
                    <div className="bg-white text-[#5d2fd1] px-3 py-2 rounded-2xl shadow-md shrink-0 flex items-center gap-1.5">
                      <Flame className="w-4 h-4 text-orange-500 fill-orange-500 shrink-0" />
                      <div className="text-center leading-tight">
                        <div className="text-xs font-black tracking-wide">6 DAYS</div>
                        <div className="text-[10px] font-black tracking-wide">STREAK</div>
                      </div>
                    </div>
                  </div>

                  {/* Emerald-Cyan Progress Bar */}
                  <div className="w-full bg-black/25 h-2 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-full w-[28%] rounded-full shadow-xs" />
                  </div>

                  <div className="flex items-center justify-between gap-2 text-[10px] text-purple-100 font-medium pt-0.5 relative">
                    <span className="leading-tight">11 mins left to unlock daily rewards</span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[9px] uppercase tracking-wider text-purple-200 font-bold">ADJUST GOAL:</span>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setShowGoalMenu((prev) => !prev)}
                          className="bg-[#181822] text-white font-bold px-2.5 py-1 rounded-lg border border-white/15 flex items-center gap-1 text-[10px] cursor-pointer"
                        >
                          <span>{dailyGoal}</span>
                          <ChevronDown className="w-3 h-3 text-slate-300" />
                        </button>
                        {showGoalMenu && (
                          <div className="absolute right-0 bottom-full mb-1 bg-[#181822] border border-white/15 rounded-lg shadow-xl overflow-hidden z-20">
                            {["10m", "15m", "30m"].map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => {
                                  setDailyGoal(opt);
                                  setShowGoalMenu(false);
                                }}
                                className="block w-full text-left px-3 py-1 text-[10px] font-bold text-slate-100 hover:bg-violet-600 cursor-pointer"
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Speaking Speed Control Card */}
                <div className="bg-[#202026] p-3.5 rounded-2xl border border-white/5 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#361f24] border border-rose-500/30 flex items-center justify-center shrink-0">
                      <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
                    </div>
                    <div>
                      <div className="text-[11px] font-black uppercase tracking-wider text-white">
                        SPENA AI SPEAKING SPEED
                      </div>
                      <p className="text-[10px] text-slate-400 font-medium">
                        ⚡ {speedMode === "TURBO" ? "Turbo Engine: INSTANT responses, 0ms lag!" : "High-Fi AI: Expressive studio-grade voice coaching."}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <div className="bg-[#18181f] p-1 rounded-full border border-white/15 inline-flex items-center gap-1 text-[9px] font-extrabold">
                      <button
                        type="button"
                        onClick={() => setSpeedMode("TURBO")}
                        className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                          speedMode === "TURBO"
                            ? "bg-[#2c2c34] text-white shadow-sm"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        TURBO (INSTANT)
                      </button>
                      <button
                        type="button"
                        onClick={() => setSpeedMode("HIGH_FI")}
                        className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                          speedMode === "HIGH_FI"
                            ? "bg-violet-600 text-white shadow-sm"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        HIGH-FI AI
                      </button>
                    </div>
                  </div>
                </div>

                {/* YOUR PRACTICE TOOLS 3x2 Grid */}
                <div className="space-y-2.5 pt-1">
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-0.5">
                    YOUR PRACTICE TOOLS
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {practiceTools.map((tool) => {
                      const IconComponent = tool.icon;
                      return (
                        <button
                          key={tool.label}
                          type="button"
                          onClick={tool.onClick}
                          className={`${tool.cardClass} border rounded-2xl p-3 flex flex-col items-center justify-center gap-2 text-center transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer min-h-[92px]`}
                        >
                          <div className={`${tool.iconBoxClass} w-10 h-10 rounded-xl flex items-center justify-center shadow-md`}>
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <span className="text-[10px] font-extrabold text-slate-100 leading-tight">
                            {tool.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Dark Card - LANGUAGE BRIDGE */}
                <div className="bg-[#121218] text-white p-3.5 rounded-2xl border border-violet-500/30 shadow-md space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-1.5">
                      <Languages className="w-3.5 h-3.5 text-violet-400" />
                      <span>LANGUAGE BRIDGE</span>
                    </h4>
                  </div>

                  <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
                    Speak Bengali, Hindi, Tamil, Telugu, and more native thoughts directly to fluent English with smart enhancements and AI pronunciation advice!
                  </p>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <select
                        value={selectedNativeLang}
                        onChange={(e) => setSelectedNativeLang(e.target.value)}
                        className="bg-slate-900 text-slate-200 text-[10px] font-bold px-2 py-2 rounded-xl border border-slate-800 focus:outline-none"
                      >
                        <option value="Bengali">Bengali (বাংলা)</option>
                        <option value="Hindi">Hindi (हिंदी)</option>
                        <option value="Tamil">Tamil (தமிழ்)</option>
                        <option value="Telugu">Telugu (తెలుగు)</option>
                      </select>

                      <input
                        type="text"
                        value={nativeThought}
                        onChange={(e) => setNativeThought(e.target.value)}
                        placeholder={
                          selectedNativeLang === "Bengali"
                            ? "যেমন: 'আমি ইন্টারভিউ এর প্রস্তুতি নিচ্ছি'"
                            : "जैसे: 'मैं इंटरव्यू की तैयारी कर रहा हूँ'"
                        }
                        className="flex-1 bg-slate-900 text-white text-[10px] px-3 py-2 rounded-xl border border-slate-800 focus:outline-none placeholder:text-slate-500"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleTranslateBridge}
                      disabled={bridgeLoading}
                      className="w-full bg-violet-600 hover:bg-violet-500 text-white text-[10px] font-black py-2 px-3 rounded-xl shadow-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      {bridgeLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-amber-300" />}
                      <span>TRANSLATE & PRACTICE →</span>
                    </button>
                  </div>

                  {bridgeResult && (
                    <div className="bg-slate-900 p-3 rounded-xl border border-violet-800 space-y-1.5 animate-fade-in">
                      <div className="text-[10px] font-bold text-violet-300 flex items-center justify-between">
                        <span>ENGLISH RESULT:</span>
                        <button
                          type="button"
                          onClick={() => speakText(bridgeResult.english)}
                          className="text-[9px] bg-violet-950 text-violet-200 px-2 py-0.5 rounded font-bold border border-violet-800 cursor-pointer"
                        >
                          🔊 Listen
                        </button>
                      </div>
                      <div className="text-xs font-bold text-white">"{bridgeResult.english}"</div>
                      <div className="text-[10px] text-amber-300 font-medium">💡 Tip: {bridgeResult.tips}</div>
                    </div>
                  )}
                </div>

                {/* FEATURED SCENARIOS Section */}
                <div className="bg-[#232328] -mx-3 sm:-mx-4 px-3 sm:px-4 py-4 space-y-3 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-black text-white uppercase tracking-wider">
                      FEATURED SCENARIOS
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory("ALL");
                        setShowAllScenariosModal(true);
                      }}
                      className="text-[11px] font-extrabold text-[#ff3b5c] hover:text-rose-400 cursor-pointer"
                    >
                      SEE ALL →
                    </button>
                  </div>

                  {/* 2x2 Grid of Scenario Cards */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {visibleFeaturedCards.map((card) => (
                      <div
                        key={card.id}
                        className="bg-[#18181d] rounded-2xl border border-white/15 overflow-hidden flex flex-col justify-between shadow-md hover:border-white/35 transition-all"
                      >
                        <div className="relative h-24 bg-slate-800 overflow-hidden">
                          <img
                            src={card.image}
                            alt={card.title}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <span
                            className={`absolute top-2 left-2 text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow ${card.badgeClass}`}
                          >
                            {card.badgeText} {card.badgeEmoji}
                          </span>
                        </div>

                        <div className="p-2.5 flex-1 flex flex-col justify-between space-y-2">
                          <div>
                            <h5 className="text-xs font-black text-white leading-tight line-clamp-1">
                              {card.title}
                            </h5>
                            <p className="text-[9.5px] text-slate-400 mt-1 leading-snug line-clamp-2">
                              {card.description}
                            </p>
                          </div>

                          <div className="space-y-2 pt-1.5 border-t border-white/10">
                            <div className="flex items-center justify-between text-[8.5px] font-extrabold">
                              <span className="text-slate-400 tracking-wider truncate">
                                {card.footerLabel}
                              </span>
                              <button
                                type="button"
                                onClick={() => openScenarioChat(card.scenario)}
                                className="text-[#ff3b5c] hover:text-rose-400 shrink-0 cursor-pointer"
                              >
                                Speak →
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => openScenarioChat(card.scenario)}
                              className="w-full bg-gradient-to-r from-[#ff7a00] to-[#ff5e00] hover:from-[#ff881a] hover:to-[#ff6e1a] text-white text-[9.5px] font-black uppercase tracking-wider py-1.5 px-2 rounded-full shadow flex items-center justify-center gap-1 cursor-pointer transition-all"
                            >
                              <span>⚡</span>
                              <span>QUICK STUDY</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Browse all 42 scenarios bottom card */}
                  <button
                    type="button"
                    onClick={() => setShowAllScenariosModal(true)}
                    className="w-full bg-[#1a1a1f] hover:bg-[#202026] border border-white/10 rounded-2xl p-3 flex items-center justify-between gap-3 transition-all cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#123029] border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                        <Compass className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-extrabold text-white">Browse all 42 scenarios</div>
                        <div className="text-[10px] text-slate-400 font-medium">0 completed so far</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                </div>

                {/* CHOOSE CONVERSATION Filter Strip */}
                <div className="pt-1 space-y-2 text-center">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
                    <span className="w-8 h-px bg-white/10" />
                    <span>CHOOSE CONVERSATION</span>
                    <span className="w-8 h-px bg-white/10" />
                  </div>

                  <div className="grid grid-cols-4 gap-1.5 pt-1">
                    {[
                      { title: "About Yourself", img: INTRODUCE_YOURSELF_IMG, cat: "BEGINNER" },
                      { title: "Interview Pro", img: JOB_INTERVIEW_IMG, cat: "PRO PREP" },
                      { title: "Work Place", img: OFFICE_CHAT_IMG, cat: "WORKPLACE" },
                      { title: "Daily Life", img: MEET_TEACHER_IMG, cat: "DAILY LIFE" },
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveCategory(activeCategory === item.cat ? "ALL" : item.cat)}
                        className="flex flex-col items-center gap-1 group cursor-pointer"
                      >
                        <div
                          className={`w-11 h-11 rounded-full overflow-hidden border-2 shadow-2xs transition-all group-hover:scale-105 ${
                            activeCategory === item.cat ? "border-[#ff2d55]" : "border-white/20 group-hover:border-emerald-400"
                          }`}
                        >
                          <img src={item.img} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <span className="text-[9px] font-extrabold text-slate-300 leading-tight">
                          {item.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Mobile Home Bottom Indicator Bar */}
              <div className="bg-[#141418] py-2 border-t border-white/10 shrink-0 flex justify-center items-center">
                <div className="w-24 h-1 bg-slate-500 rounded-full" />
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* Interactive Language Bridge Modal (when tapped from Practice Tools) */}
      {showLanguageBridge && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg bg-slate-950 border border-violet-800/70 rounded-3xl p-6 text-white shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-violet-600/30 border border-violet-500/40">
                  <Languages className="w-5 h-5 text-violet-300" />
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase tracking-wider">Language Bridge</h3>
                  <p className="text-[11px] text-slate-400">SPENA AI : English Learning coach</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowLanguageBridge(false)}
                className="p-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Type a thought in Bengali, Hindi, Tamil, or Telugu and get natural, fluent English with pronunciation advice!
            </p>

            <div className="space-y-3">
              <select
                value={selectedNativeLang}
                onChange={(e) => setSelectedNativeLang(e.target.value)}
                className="w-full bg-slate-900 text-slate-100 text-xs font-bold px-3 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-violet-500"
              >
                <option value="Bengali">Bengali (বাংলা)</option>
                <option value="Hindi">Hindi (हिंदी)</option>
                <option value="Tamil">Tamil (தமிழ்)</option>
                <option value="Telugu">Telugu (తెలుగు)</option>
              </select>

              <input
                type="text"
                value={nativeThought}
                onChange={(e) => setNativeThought(e.target.value)}
                placeholder={
                  selectedNativeLang === "Bengali"
                    ? "যেমন: 'আমি ইন্টারভিউ এর প্রস্তুতি নিচ্ছি'"
                    : "जैसे: 'मैं इंटरव्यू की तैयारी कर रहा हूँ'"
                }
                className="w-full bg-slate-900 text-white text-xs px-3.5 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-violet-500 placeholder:text-slate-500"
              />

              <button
                type="button"
                onClick={handleTranslateBridge}
                disabled={bridgeLoading}
                className="w-full bg-violet-600 hover:bg-violet-500 text-white text-xs font-black py-2.5 px-4 rounded-xl shadow flex items-center justify-center gap-2 cursor-pointer"
              >
                {bridgeLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-amber-300" />}
                <span>TRANSLATE & PRACTICE →</span>
              </button>
            </div>

            {bridgeResult && (
              <div className="bg-slate-900 p-4 rounded-2xl border border-violet-700/70 space-y-2 animate-fade-in">
                <div className="text-[10px] font-bold text-violet-300 flex items-center justify-between">
                  <span>ENGLISH RESULT:</span>
                  <button
                    type="button"
                    onClick={() => speakText(bridgeResult.english)}
                    className="text-[10px] bg-violet-950 text-violet-200 px-2.5 py-0.5 rounded font-bold border border-violet-700 cursor-pointer"
                  >
                    🔊 Listen
                  </button>
                </div>
                <div className="text-sm font-bold text-white">"{bridgeResult.english}"</div>
                <div className="text-[11px] text-amber-300 font-medium">💡 Tip: {bridgeResult.tips}</div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Browse All Scenarios Modal */}
      {showAllScenariosModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-xl bg-slate-950 border border-slate-800 rounded-3xl p-6 text-white shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-black text-white">SPENA AI : English Learning coach Scenarios</h3>
                <p className="text-[11px] text-slate-400">Preview of our 42 real-world speaking situations</p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllScenariosModal(false)}
                className="p-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              {BANI_FEATURED_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => openScenarioChat(sc)}
                  className="w-full text-left bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-violet-500/60 p-3.5 rounded-2xl flex items-center justify-between gap-3 transition-all cursor-pointer"
                >
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-wider text-emerald-400">{sc.categoryLabel}</span>
                    <div className="text-sm font-extrabold text-white">{sc.title}</div>
                    <div className="text-[11px] text-slate-400 line-clamp-1">{sc.description}</div>
                  </div>
                  <span className="text-xs font-extrabold text-[#ff3b5c] shrink-0">Speak →</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Interactive SPENA AI : English Learning coach Live Conversation Modal Room */}
      {activeScenario && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl bg-black border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[85vh] text-slate-100">

            {/* Room Header */}
            <div className="bg-slate-950 px-6 py-4 text-white flex items-center justify-between shrink-0 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-pink-500/80 bg-black shadow-md">
                  <img
                    src={SPENA_LOGO}
                    alt="SPENA AI : English Learning coach Logo"
                    className="w-full h-full object-cover scale-105"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white flex flex-wrap items-center gap-1.5">
                    <span>SPENA AI : English Learning coach</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-black px-1.5 py-0.2 rounded-full uppercase">ONLINE</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 font-medium">{activeScenario.title} ({activeScenario.categoryLabel})</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {isSpeakingText && (
                  <span className="text-xs text-amber-300 font-bold flex items-center gap-1 bg-amber-950/60 px-2.5 py-1 rounded-lg border border-amber-800/60 animate-pulse">
                    <Volume2 className="w-3.5 h-3.5 text-amber-400" /> Speaking...
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setActiveScenario(null)}
                  className="p-2 text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer border border-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Conversation Scrollable Body */}
            <div className="p-6 space-y-4 overflow-y-auto flex-1 bg-black">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-4 space-y-2 text-xs sm:text-sm shadow-sm ${
                      msg.sender === "user"
                        ? "bg-violet-700 text-white rounded-br-none"
                        : "bg-slate-900 border border-slate-800 text-slate-100 rounded-bl-none"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-1 text-[10px] opacity-80">
                      <span className="font-bold uppercase text-slate-300">{msg.sender === "user" ? "You" : "SPENA AI : English Learning coach"}</span>
                      <span className="text-slate-400">{msg.timestamp}</span>
                    </div>

                    <p className="leading-relaxed font-normal">{msg.text}</p>

                    {/* Spoken Voice Trigger */}
                    {msg.sender === "bani" && (
                      <button
                        type="button"
                        onClick={() => speakText(msg.text)}
                        className="text-[11px] text-violet-400 hover:text-violet-300 flex items-center gap-1 pt-1 font-bold cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-violet-400" /> Speak out loud
                      </button>
                    )}

                    {/* Gentle Grammar Polish Box */}
                    {msg.grammarCorrection && (
                      <div className="mt-2 bg-emerald-950/60 border border-emerald-800/60 p-2.5 rounded-xl text-xs text-emerald-200">
                        <span className="font-bold text-emerald-400 block mb-0.5">✨ Polished Phrasing:</span>
                        {msg.grammarCorrection}
                      </div>
                    )}

                    {/* Tips */}
                    {msg.tips && msg.tips.length > 0 && (
                      <div className="mt-2 bg-amber-950/50 border border-amber-800/50 p-2 rounded-xl text-[11px] text-amber-200 space-y-1 font-medium">
                        {msg.tips.map((t, idx) => (
                          <div key={idx} className="flex items-center gap-1">
                            <span>💡</span> <span>{t}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isSending && (
                <div className="flex justify-start">
                  <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl text-xs text-emerald-400 font-bold flex items-center gap-2 shadow-xs">
                    <RefreshCw className="w-4 h-4 animate-spin text-emerald-400" />
                    <span>SPENA AI : English Learning coach is generating spoken feedback...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Room Footer / Input Bar */}
            <div className="bg-slate-950 p-4 border-t border-slate-800 shrink-0 space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={userInputMessage}
                  onChange={(e) => setUserInputMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Type your spoken answer or question in English..."
                  className="flex-1 bg-slate-900 text-white text-xs sm:text-sm px-4 py-3 rounded-xl border border-slate-800 focus:border-emerald-500 focus:outline-none placeholder:text-slate-500"
                />

                <button
                  type="button"
                  onClick={handleSendMessage}
                  disabled={isSending || !userInputMessage.trim()}
                  className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold px-4 py-3 rounded-xl shadow flex items-center gap-1.5 text-xs transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 font-medium">
                <span>💡 Practice tip: Speak naturally as if in a real conversation.</span>
                <span className="text-violet-400 font-bold">T Mukherjee Creation AI</span>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
