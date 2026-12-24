import React from "react";
import { Sparkles, ArrowRight, Flame, Zap, Languages, PhoneCall } from "lucide-react";
import { COMPANY_DETAILS } from "../data/companyData";
const SPENA_LOGO = "/assets/aistudio/IMG-20261126-WA0007_201f0f2e.jpg";
import TMC_OFFICIAL_LOGO from "../assets/images/tmc_official_logo_1785049588117.jpg";

interface HeroBannerProps {
  onOpenMSMEModal: () => void;
  onOpenBaniDemo: () => void;
  onOpenContactModal: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onOpenMSMEModal,
  onOpenBaniDemo,
  onOpenContactModal
}) => {
  return (
    <section id="home" className="relative min-h-[85vh] bg-white text-slate-800 overflow-hidden flex items-center pt-8 pb-16 border-b border-slate-200">
      {/* Subtle Background Pattern & Light Gradient Glows */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />
      <div className="absolute inset-0 z-0 bg-gradient-to-tr from-emerald-50/70 via-white to-violet-50/60 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Main Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Official Brand Logo Top Banner Card */}
            <div className="bg-white p-2 sm:p-2.5 rounded-2xl border border-slate-200/90 shadow-sm inline-block max-w-full">
              <img
                src={TMC_OFFICIAL_LOGO}
                alt="T Mukherjee Creation - AI-Powered Educational Solutions for India"
                className="w-full h-auto max-h-32 sm:max-h-40 object-contain rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.15]">
              Building{" "}
              <span className="bg-gradient-to-r from-emerald-700 via-teal-700 to-violet-700 bg-clip-text text-transparent">
                AI-Powered
              </span>{" "}
              Educational Solutions for India
            </h1>

            {/* Tagline & Subtext */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl font-medium leading-relaxed">
              Pioneering interactive AI spoken tutors, native language bridges, and digital educational publishing designed to make English fluency accessible for every learner.
            </p>

            {/* Key Value Bullets */}
            <div className="grid sm:grid-cols-2 gap-3 pt-2 text-sm text-slate-700">
              <div className="flex items-center gap-2 bg-emerald-50/80 p-3 rounded-xl border border-emerald-200 shadow-sm">
                <Sparkles className="w-4 h-4 text-emerald-700 shrink-0" />
                <span className="font-semibold">Flagship Tutor: <strong className="text-emerald-900">SPENA AI : English Learning coach</strong></span>
              </div>
              <div className="flex items-center gap-2 bg-violet-50/80 p-3 rounded-xl border border-violet-200 shadow-sm">
                <Languages className="w-4 h-4 text-violet-700 shrink-0" />
                <span className="font-semibold">Bengali, Hindi & Regional Native Bridge</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onOpenBaniDemo}
                className="bg-gradient-to-r from-emerald-700 via-teal-700 to-violet-800 hover:from-emerald-800 hover:to-violet-900 text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg shadow-emerald-700/20 flex items-center gap-3 transition-all hover:scale-[1.02] active:scale-[0.98] group"
              >
                <Sparkles className="w-5 h-5 text-amber-300" />
                <span>Try SPENA AI : English Learning coach</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenContactModal}
                className="bg-white hover:bg-emerald-50 text-emerald-800 font-bold px-5 py-3.5 rounded-2xl border-2 border-emerald-600/40 shadow-sm transition-all flex items-center gap-2 hover:border-emerald-600"
              >
                <PhoneCall className="w-4 h-4 text-emerald-700" />
                <span>Seek Contact Information</span>
              </button>
            </div>

            {/* Government Certification Strip */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
                <span>Educational Technology & Digital Publishing</span>
              </div>
              <span className="font-mono text-slate-600 font-bold">Kolkata, West Bengal</span>
            </div>
          </div>

          {/* Right Column - Floating Live Status Card showcasing SPENA AI : English Learning coach */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md bg-white border-2 border-emerald-200/80 p-6 rounded-3xl shadow-xl space-y-5">
              
              {/* Header Badges */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">LIVE AI SPOKEN COACH</span>
                </div>
                <div className="flex items-center gap-1.5 bg-violet-100 text-violet-900 border border-violet-200 text-[11px] font-bold px-2.5 py-1 rounded-full">
                  <Flame className="w-3.5 h-3.5 text-violet-700 fill-violet-700" />
                  <span>6 DAYS STREAK</span>
                </div>
              </div>

              {/* Avatar & Title Display */}
              <div className="pt-2 pb-2 flex items-center gap-4">
                <div className="relative shrink-0">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-pink-500 shadow-md bg-black">
                    <img
                      src={SPENA_LOGO}
                      alt="SPENA AI : English Learning coach Logo"
                      className="w-full h-full object-cover scale-105"
                    />
                  </div>
                  <span className="absolute -bottom-1 -right-1 bg-emerald-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase border border-white">
                    AI 24/7
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-1.5 leading-snug">
                    <span>SPENA AI : English Learning coach</span>
                    <Sparkles className="w-4 h-4 text-violet-600 shrink-0" />
                  </h3>
                  <p className="text-xs text-slate-600 font-semibold mt-0.5">Your Personal Spoken English Coach</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md border border-emerald-200 font-bold">
                      <Zap className="w-3 h-3 text-emerald-600" /> Turbo Engine (0ms)
                    </span>
                  </div>
                </div>
              </div>

              {/* Goal Progress Bar */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-700 font-semibold">Daily Goal Progress</span>
                  <span className="text-emerald-700 font-extrabold">4 mins / 15 mins</span>
                </div>
                <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-emerald-600 to-violet-600 h-full w-[28%] rounded-full shadow-sm" />
                </div>
                <p className="text-[11px] text-slate-500 font-medium">11 mins left to unlock today's fluency badge</p>
              </div>

              {/* Featured Scenarios Quick Chips */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">Featured AI Practice Scenarios</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-emerald-50/80 hover:bg-emerald-100 border border-emerald-200 p-2.5 rounded-xl cursor-pointer transition-colors" onClick={onOpenBaniDemo}>
                    <div className="text-emerald-800 font-bold text-[11px]">BEGINNER</div>
                    <div className="text-slate-900 font-bold">Introduce Yourself</div>
                  </div>
                  <div className="bg-violet-50/80 hover:bg-violet-100 border border-violet-200 p-2.5 rounded-xl cursor-pointer transition-colors" onClick={onOpenBaniDemo}>
                    <div className="text-violet-800 font-bold text-[11px]">PRO PREP</div>
                    <div className="text-slate-900 font-bold">Job Interview</div>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Test CTA */}
              <div className="pt-2">
                <button
                  onClick={onOpenBaniDemo}
                  className="w-full bg-gradient-to-r from-emerald-700 to-violet-800 hover:from-emerald-800 hover:to-violet-900 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-amber-300 shrink-0" /> Launch SPENA AI : English Learning coach Simulator
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
