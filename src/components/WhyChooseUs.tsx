import React from "react";
import { WHY_CHOOSE_US } from "../data/companyData";
import { ShieldCheck, Cpu, Lock, UserCheck, IndianRupee, Flag, CheckCircle2 } from "lucide-react";

export const WhyChooseUs: React.FC = () => {
  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case "ShieldCheck":
        return <ShieldCheck className="w-7 h-7 text-amber-600" />;
      case "Cpu":
        return <Cpu className="w-7 h-7 text-emerald-700" />;
      case "Lock":
        return <Lock className="w-7 h-7 text-violet-700" />;
      case "UserCheck":
        return <UserCheck className="w-7 h-7 text-teal-700" />;
      case "IndianRupee":
        return <IndianRupee className="w-7 h-7 text-indigo-700" />;
      case "Flag":
        return <Flag className="w-7 h-7 text-emerald-800" />;
      default:
        return <ShieldCheck className="w-7 h-7 text-emerald-700" />;
    }
  };

  return (
    <section id="why-us" className="py-20 bg-slate-50/60 text-slate-800 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
            <span>OUR CORE DISTINCTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Why Choose T Mukherjee Creation?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            Foundational pillars that make T Mukherjee Creation a trusted partner for learners, parents, and educational institutions across India.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((card) => (
            <div
              key={card.id}
              className="bg-white hover:bg-emerald-50/30 border border-slate-200 hover:border-emerald-300 p-7 rounded-3xl transition-all duration-300 transform hover:-translate-y-1 shadow-md hover:shadow-lg group relative overflow-hidden"
            >
              {/* Top Card Icon & Tag */}
              <div className="flex items-center justify-between pb-4">
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 shadow-xs group-hover:scale-110 transition-transform">
                  {getFeatureIcon(card.iconName)}
                </div>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 group-hover:bg-emerald-100 group-hover:text-emerald-900 transition-colors">
                  {card.tag}
                </span>
              </div>

              {/* Title with Green Checkmark */}
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2 mt-2 group-hover:text-emerald-800 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{card.title}</span>
              </h3>

              {/* Description */}
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                {card.description}
              </p>

              {/* Accent hover line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-600 via-teal-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
