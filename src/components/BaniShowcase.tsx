import React, { useState } from "react";
import { BANI_FEATURED_SCENARIOS } from "../data/companyData";
import { BaniScenario, ChatMessage } from "../types";
import BANI_AVATAR from "../assets/images/bani_3d_avatar_1785003818980.jpg";
import INTRODUCE_YOURSELF_IMG from "../assets/images/introduce_yourself_1785007512225.jpg";
import JOB_INTERVIEW_IMG from "../assets/images/job_interview_1785007523781.jpg";
import OFFICE_CHAT_IMG from "../assets/images/office_chat_1785007537057.jpg";
import MEET_TEACHER_IMG from "../assets/images/meet_teacher_1785007549607.jpg";
import {
  Sparkles, Flame, Zap, Languages, MessageSquare, Volume2,
  Send, CheckCircle2, RefreshCw, X, ArrowRight, User, Briefcase, GraduationCap, Award, BookMarked,
  Wifi, Battery, Signal, Smartphone
} from "lucide-react";

export const BaniShowcase: React.FC = () => {
  // Active state for Speed toggle
  const [speedMode, setSpeedMode] = useState<"TURBO" | "HIGH_FI">("TURBO");
  
  // Active Filter for Scenarios
  const [activeCategory, setActiveCategory] = useState<string>("ALL");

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

  // Scenario Icon Helper
  const getScenarioIcon = (iconName: string) => {
    switch (iconName) {
      case "User": return <User className="w-5 h-5 text-emerald-700" />;
      case "Briefcase": return <Briefcase className="w-5 h-5 text-amber-700" />;
      case "MessageSquare": return <MessageSquare className="w-5 h-5 text-violet-700" />;
      case "GraduationCap": return <GraduationCap className="w-5 h-5 text-teal-700" />;
      case "BookMarked": return <BookMarked className="w-5 h-5 text-indigo-700" />;
      case "Award": return <Award className="w-5 h-5 text-rose-700" />;
      default: return <User className="w-5 h-5 text-emerald-700" />;
    }
  };

  // Scenario Illustration Image Helper
  const getScenarioImage = (id: string) => {
    switch (id) {
      case "introduce-yourself": return INTRODUCE_YOURSELF_IMG;
      case "job-interview": return JOB_INTERVIEW_IMG;
      case "office-chat": return OFFICE_CHAT_IMG;
      case "meet-teacher": return MEET_TEACHER_IMG;
      default: return INTRODUCE_YOURSELF_IMG;
    }
  };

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
    setActiveScenario(scenario);
    setChatMessages([
      {
        id: "msg-0",
        sender: "bani",
        text: `Hello! I am BANI, your AI Spoken Coach. Welcome to the "${scenario.title}" scenario! ${scenario.suggestedOpening}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        grammarCorrection: null,
        tips: ["Speak clearly into your microphone or type below", "Focus on natural phrasing"],
        nativeTranslationHint: `In ${selectedNativeLang}, express your answer in simple active voice.`
      }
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
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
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
          userLevel: activeScenario.category
        })
      });

      const data = await response.json();

      const baniMsg: ChatMessage = {
        id: "bani-" + Date.now(),
        sender: "bani",
        text: data.reply || "Great job! Keep practicing speaking out loud.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        grammarCorrection: data.grammarCorrection,
        tips: data.tips || ["Speak with confidence!"],
        nativeTranslationHint: data.nativeTranslationHint
      };

      setChatMessages((prev) => [...prev, baniMsg]);
      speakText(data.reply);

    } catch (err) {
      console.error("Chat error:", err);
      setChatMessages((prev) => [
        ...prev,
        {
          id: "bani-err-" + Date.now(),
          sender: "bani",
          text: "Excellent effort! You expressed that clearly. Let's try another sentence to keep building your vocal confidence!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          tips: ["Keep practice continuous!"]
        }
      ]);
    } finally {
      setIsSending(false);
    }
  };

  // Speech Synthesis Helper
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    utterance.onstart = () => setIsSpeakingText(text);
    utterance.onend = () => setIsSpeakingText(null);
    utterance.onerror = () => setIsSpeakingText(null);
    window.speechSynthesis.speak(utterance);
  };

  // Filter Scenarios
  const filteredScenarios = activeCategory === "ALL"
    ? BANI_FEATURED_SCENARIOS
    : BANI_FEATURED_SCENARIOS.filter((s) => s.category === activeCategory);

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
            English Coach BANI AI <span className="bg-gradient-to-r from-emerald-700 via-teal-700 to-violet-700 bg-clip-text text-transparent">(AI COACH)</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            Engineered by T Mukherjee Creation to give Indian learners real-time spoken confidence, zero-lag voice simulation, and regional language support.
          </p>
        </div>

        {/* BANI App Dashboard Container - Mobile Phone Frame */}
        <div className="mt-12 max-w-[420px] mx-auto relative group">
          
          {/* Outer Ambient Shadow/Glow */}
          <div className="absolute -inset-3 bg-gradient-to-r from-emerald-500 via-teal-500 to-rose-500 rounded-[58px] blur-xl opacity-25 group-hover:opacity-40 transition duration-1000"></div>

          {/* Smartphone Hardware Frame */}
          <div className="relative bg-slate-900 rounded-[52px] p-3 sm:p-4 border-[8px] border-slate-900 shadow-2xl shadow-slate-950/80 ring-1 ring-slate-800">
            
            {/* Phone Buttons */}
            <div className="absolute -left-3 top-24 w-1.5 h-10 bg-slate-800 rounded-l-md border-r border-slate-950"></div>
            <div className="absolute -left-3 top-38 w-1.5 h-10 bg-slate-800 rounded-l-md border-r border-slate-950"></div>
            <div className="absolute -right-3 top-32 w-1.5 h-14 bg-slate-800 rounded-r-md border-l border-slate-950"></div>

            {/* Dynamic Island Notch */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 w-32 h-5 bg-slate-950 rounded-full z-30 flex items-center justify-between px-3 border border-slate-800/80">
              <div className="w-2 h-2 rounded-full bg-emerald-500/80 animate-pulse"></div>
              <div className="w-10 h-1 rounded-full bg-slate-800"></div>
              <div className="w-2 h-2 rounded-full bg-indigo-950 border border-slate-800"></div>
            </div>

            {/* Mobile Screen Body - Clean Light Dashboard Background */}
            <div className="bg-slate-50 text-slate-800 rounded-[40px] overflow-hidden border border-slate-200 flex flex-col relative shadow-inner">
              
              {/* Phone Status Bar */}
              <div className="pt-3 pb-1.5 px-6 bg-white text-[11px] font-semibold text-slate-600 flex items-center justify-between border-b border-slate-100 shrink-0 select-none">
                <span className="font-bold text-slate-900">09:41</span>
                <div className="flex items-center gap-2 text-slate-500">
                  <Signal className="w-3 h-3 text-slate-700" />
                  <Wifi className="w-3 h-3 text-slate-700" />
                  <div className="flex items-center gap-0.5">
                    <span className="text-[10px] font-bold text-slate-800">98%</span>
                    <Battery className="w-3.5 h-3.5 text-slate-800" />
                  </div>
                </div>
              </div>

              {/* Mobile Browser Address Bar */}
              <div className="bg-slate-900 px-3 py-2 text-white flex items-center justify-between gap-2 border-b border-slate-800 text-xs shrink-0 select-none">
                <button className="text-slate-300 hover:text-white">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 00-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
                </button>

                <div className="flex-1 bg-slate-800/90 text-slate-200 text-[11px] font-medium px-3 py-1.5 rounded-full border border-slate-700/80 flex items-center justify-center gap-1.5 shadow-inner truncate">
                  <span className="text-emerald-400 text-[10px]">🔒</span>
                  <span className="truncate">easyenglish.bani.ai</span>
                </div>

                <div className="flex items-center gap-2 text-slate-300">
                  <span className="text-sm font-bold">+</span>
                  <span className="w-4 h-4 border border-slate-400 rounded text-[9px] font-black flex items-center justify-center">2</span>
                  <span className="text-xs">⋮</span>
                </div>
              </div>

              {/* Scrollable Dashboard View */}
              <div className="p-3 sm:p-4 space-y-4 overflow-y-auto max-h-[720px] scrollbar-thin scrollbar-thumb-slate-300 bg-slate-50">
                
                {/* Dashboard App Top Bar */}
                <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
                  <button className="p-1.5 hover:bg-slate-100 rounded-xl text-slate-700 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <div className="w-6 h-6 rounded-full overflow-hidden border border-emerald-500 shrink-0">
                      <img src={BANI_AVATAR} alt="BANI" className="w-full h-full object-cover" />
                    </div>
                    <span className="font-extrabold text-sm text-slate-900">BANI</span>
                    <span className="text-[9px] bg-indigo-100 text-indigo-900 font-black px-1.5 py-0.5 rounded-md border border-indigo-200">
                      AI COACH
                    </span>
                  </div>

                  <div className="bg-amber-50 text-amber-900 border border-amber-200 px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
                    <span>🏅</span> <span>0% Done</span>
                  </div>
                </div>

                {/* Dashboard Header Title & Progress Report Button */}
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <h3 className="text-base font-black text-slate-900 tracking-tight">
                      English Coach BANI AI Dashboard
                    </h3>
                    <p className="text-[11px] text-slate-500 font-semibold">
                      Your Personal English Speaking Coach
                    </p>
                  </div>

                  <button className="bg-sky-50 text-sky-800 border border-sky-200 px-2.5 py-1.5 rounded-xl text-[10px] font-extrabold flex items-center gap-1 shadow-2xs hover:bg-sky-100 transition-all shrink-0">
                    <span>📈</span>
                    <span>Progress Report</span>
                  </button>
                </div>

                {/* Main Vibrant Pink/Red Streak & Goal Card */}
                <div className="bg-gradient-to-r from-rose-600 via-pink-600 to-rose-600 text-white p-3.5 rounded-2xl shadow-md space-y-3 relative overflow-hidden">
                  
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="text-[10px] font-black tracking-wider uppercase flex items-center gap-1 text-rose-100">
                        <span>✓</span> LIVE COACH SPEAKING GOAL
                      </div>
                      <div className="text-xs font-extrabold">
                        Progressing <span className="text-amber-200 font-black">4 mins</span> of <span className="text-white">15 mins</span> goal
                      </div>
                    </div>

                    {/* Streak Badge */}
                    <div className="bg-white text-rose-600 p-2 rounded-xl text-center shadow-sm shrink-0 min-w-[76px] border border-rose-100">
                      <div className="text-base leading-none">🔥</div>
                      <div className="text-[10px] font-black tracking-tight uppercase mt-0.5">6 DAYS</div>
                      <div className="text-[9px] font-black uppercase text-rose-700">STREAK</div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-rose-950/40 h-2 rounded-full overflow-hidden border border-rose-400/30">
                    <div className="bg-emerald-400 h-full w-[28%] rounded-full shadow-xs"></div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-rose-100 font-semibold pt-0.5">
                    <span>11 mins left to unlock daily rewards</span>
                    <span className="text-white font-extrabold bg-rose-700/60 px-2 py-0.5 rounded-md border border-rose-400/40 cursor-pointer">
                      ADJUST GOAL: 15m ▾
                    </span>
                  </div>

                </div>

                {/* Speaking Speed Control Card */}
                <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-amber-100 text-amber-800 rounded-xl border border-amber-200">
                        <Zap className="w-4 h-4 fill-amber-500 text-amber-500" />
                      </div>
                      <div>
                        <div className="text-[10px] font-black uppercase tracking-wider text-slate-800">
                          ENGLISH COACH BANI AI SPEAKING SPEED
                        </div>
                        <p className="text-[10px] text-slate-500 font-medium">
                          ⚡ Turbo Engine: INSTANT responses, 0ms lag!
                        </p>
                      </div>
                    </div>

                    <div className="bg-slate-100 p-1 rounded-xl border border-slate-200 flex items-center gap-1 text-[10px] font-extrabold">
                      <button
                        onClick={() => setSpeedMode("TURBO")}
                        className={`px-2.5 py-1 rounded-lg transition-all ${
                          speedMode === "TURBO"
                            ? "bg-slate-900 text-white shadow-xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        TURBO (INSTANT)
                      </button>
                      <button
                        onClick={() => setSpeedMode("HIGH_FI")}
                        className={`px-2 py-1 rounded-lg transition-all ${
                          speedMode === "HIGH_FI"
                            ? "bg-violet-700 text-white shadow-xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        HIGH-FI AI
                      </button>
                    </div>
                  </div>
                </div>

                {/* Dark Card - LANGUAGE BRIDGE */}
                <div className="bg-slate-950 text-white p-3.5 rounded-2xl shadow-md border border-slate-800 space-y-3">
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
                          onClick={() => speakText(bridgeResult.english)}
                          className="text-[9px] bg-violet-950 text-violet-200 px-2 py-0.5 rounded font-bold border border-violet-800"
                        >
                          🔊 Listen
                        </button>
                      </div>
                      <div className="text-xs font-bold text-white">"{bridgeResult.english}"</div>
                      <div className="text-[10px] text-amber-300 font-medium">💡 Tip: {bridgeResult.tips}</div>
                    </div>
                  )}
                </div>

                {/* Dark Card - LIVE ART DECK */}
                <div className="bg-slate-900 text-white p-3.5 rounded-2xl border border-slate-800 shadow-md space-y-2 relative overflow-hidden">
                  <div className="inline-flex items-center gap-1 bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full text-[9px] font-black uppercase">
                    ✨ LIVE ART DECK
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-extrabold text-white">Tour 41 AI Scenario Masterpieces</h4>
                      <p className="text-[10px] text-slate-300 mt-0.5 leading-tight">
                        Explore all 41 illustrated speaking situations. Tap to hear English Coach BANI AI's multi-sensory audio tour & launch immediate practice!
                      </p>
                    </div>

                    <div className="flex items-center -space-x-2 shrink-0">
                      <div className="w-6 h-6 rounded-full bg-emerald-600 border border-slate-900 text-[9px] font-bold flex items-center justify-center">🎓</div>
                      <div className="w-6 h-6 rounded-full bg-indigo-600 border border-slate-900 text-[9px] font-bold flex items-center justify-center">💼</div>
                      <div className="w-6 h-6 rounded-full bg-rose-600 border border-slate-900 text-[9px] font-bold flex items-center justify-center">+38</div>
                    </div>
                  </div>
                </div>

                {/* FEATURED SCENARIOS Section Header */}
                <div className="pt-2 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                      FEATURED SCENARIOS
                    </h4>
                    <button
                      onClick={() => setActiveCategory("ALL")}
                      className="text-[11px] font-extrabold text-rose-600 hover:text-rose-700 cursor-pointer"
                    >
                      SEE ALL →
                    </button>
                  </div>

                  {/* 2x2 Grid of Scenario Cards */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {filteredScenarios.slice(0, 4).map((scenario) => (
                      <div
                        key={scenario.id}
                        className="bg-white rounded-2xl border border-slate-200 p-2.5 flex flex-col justify-between shadow-2xs hover:border-emerald-500 transition-all group"
                      >
                        <div>
                          {/* Tag & Illustration */}
                          <div className="space-y-1.5">
                            <span className={`inline-block text-[8px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider ${
                              scenario.category === "BEGINNER" ? "bg-cyan-100 text-cyan-900 border border-cyan-200" :
                              scenario.category === "PRO PREP" ? "bg-amber-100 text-amber-900 border border-amber-200" :
                              scenario.category === "WORKPLACE" ? "bg-blue-100 text-blue-900 border border-blue-200" :
                              "bg-orange-100 text-orange-900 border border-orange-200"
                            }`}>
                              {scenario.categoryLabel} ★
                            </span>

                            {/* Graphic Thumbnail Image */}
                            <div className="w-full h-22 bg-slate-100 rounded-xl overflow-hidden border border-slate-200 relative group-hover:scale-[1.02] transition-transform">
                              <img 
                                src={getScenarioImage(scenario.id)} 
                                alt={scenario.title} 
                                className="w-full h-full object-cover" 
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          </div>

                          <h5 className="text-xs font-black text-slate-900 mt-2 line-clamp-1">
                            {scenario.title}
                          </h5>

                          <p className="text-[10px] text-slate-500 mt-0.5 leading-tight line-clamp-2">
                            {scenario.description}
                          </p>
                        </div>

                        {/* Card Bottom Meta & Button */}
                        <div className="pt-2 mt-2 border-t border-slate-100 space-y-1.5">
                          <div className="flex items-center justify-between text-[9px] font-bold">
                            <span className="text-slate-400 uppercase tracking-tight">
                              {scenario.category}
                            </span>
                            <button
                              onClick={() => openScenarioChat(scenario)}
                              className="text-rose-600 font-extrabold hover:underline"
                            >
                              Speak →
                            </button>
                          </div>

                          <button
                            onClick={() => openScenarioChat(scenario)}
                            className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-[10px] font-black py-1 px-2 rounded-xl shadow-2xs flex items-center justify-center gap-1 cursor-pointer transition-all"
                          >
                            <span>⚡</span> QUICK STUDY
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>

                {/* CHOOSE CONVERSATION Section */}
                <div className="pt-3 space-y-2 text-center">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
                    <span className="w-8 h-px bg-slate-200"></span>
                    <span>CHOOSE CONVERSATION</span>
                    <span className="w-8 h-px bg-slate-200"></span>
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
                        onClick={() => setActiveCategory(item.cat)}
                        className="flex flex-col items-center gap-1 group cursor-pointer"
                      >
                        <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-slate-200 group-hover:border-emerald-500 shadow-2xs transition-all group-hover:scale-105">
                          <img src={item.img} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <span className="text-[9px] font-extrabold text-slate-700 leading-tight">
                          {item.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Search 40+ Conversation Topics */}
                <div className="pt-2 space-y-2">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="🔍 Search 40+ conversation topics & questions..."
                      className="w-full bg-white text-slate-900 text-[10px] font-medium px-3.5 py-2.5 rounded-xl border border-slate-200 shadow-2xs focus:border-emerald-500 focus:outline-none placeholder:text-slate-400"
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-black text-slate-800 pt-1">
                    <span>ALL TOPICS (41)</span>
                  </div>

                  {/* Topic Items List */}
                  <div className="space-y-1.5">
                    {[
                      { title: "Introduce Yourself", theme: "ABOUT YOURSELF", img: INTRODUCE_YOURSELF_IMG, id: "introduce-yourself" },
                      { title: "Describe Your Education", theme: "ABOUT YOURSELF", img: JOB_INTERVIEW_IMG, id: "job-interview" },
                      { title: "Talk About Experience", theme: "ABOUT YOURSELF", img: OFFICE_CHAT_IMG, id: "office-chat" }
                    ].map((topic, i) => (
                      <div
                        key={i}
                        className="bg-white p-2.5 rounded-xl border border-slate-200 flex items-center justify-between shadow-2xs hover:border-emerald-500 transition-all cursor-pointer"
                        onClick={() => openScenarioChat(BANI_FEATURED_SCENARIOS[i] || BANI_FEATURED_SCENARIOS[0])}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-lg overflow-hidden border border-slate-200 shrink-0">
                            <img src={topic.img} alt={topic.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="bg-emerald-100 text-emerald-900 text-[8px] font-black px-1.5 py-0.2 rounded uppercase">
                                SPEAKING
                              </span>
                              <span className="text-xs font-black text-slate-900">{topic.title}</span>
                            </div>
                            <div className="text-[8px] font-bold text-slate-400 uppercase">THEME: {topic.theme}</div>
                          </div>
                        </div>

                        <span className="text-[10px] font-extrabold text-slate-400 hover:text-emerald-700">
                          SPEAK ›
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Mobile Home Bottom Indicator Bar */}
              <div className="bg-slate-100 py-2 border-t border-slate-200 shrink-0 flex justify-center items-center">
                <div className="w-24 h-1 bg-slate-400 rounded-full"></div>
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* Interactive BANI Live Conversation Modal Room */}
      {activeScenario && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl bg-black border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[85vh] text-slate-100">
            
            {/* Room Header */}
            <div className="bg-slate-950 px-6 py-4 text-white flex items-center justify-between shrink-0 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden border border-emerald-500/50 shadow-md">
                  <img src={BANI_AVATAR} alt="BANI Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <span>BANI AI Coach</span>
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
                      <span className="font-bold uppercase text-slate-300">{msg.sender === "user" ? "You" : "BANI AI Coach"}</span>
                      <span className="text-slate-400">{msg.timestamp}</span>
                    </div>

                    <p className="leading-relaxed font-normal">{msg.text}</p>

                    {/* BANI Spoken Voice Trigger */}
                    {msg.sender === "bani" && (
                      <button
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

                    {/* BANI Tips */}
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
                    <span>BANI AI is generating spoken feedback...</span>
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
