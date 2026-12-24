import React, { useState } from "react";
import { SERVICES_LIST } from "../data/companyData";
import { ServiceItem } from "../types";
import { Sparkles, BookOpen, Globe, Languages, ArrowRight, CheckCircle2, Zap, X } from "lucide-react";

interface ServicesSectionProps {
  onOpenBaniDemo: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBaniDemo }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "Sparkles":
        return <Sparkles className="w-6 h-6 text-emerald-700" />;
      case "BookOpen":
        return <BookOpen className="w-6 h-6 text-violet-700" />;
      case "Globe":
        return <Globe className="w-6 h-6 text-teal-700" />;
      case "Languages":
        return <Languages className="w-6 h-6 text-indigo-700" />;
      default:
        return <Sparkles className="w-6 h-6 text-emerald-700" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-white text-slate-800 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-violet-100 text-violet-900 border border-violet-300">
            <span>OUR CORE SERVICES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Innovative Educational Services & Digital Solutions
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            T Mukherjee Creation delivers high-impact educational software, digital ebooks, and AI language tutors designed for Indian learners and institutions.
          </p>
        </div>

        {/* 4 Core Service Cards Grid */}
        <div className="mt-14 grid md:grid-cols-2 gap-8">
          {SERVICES_LIST.map((service) => {
            const isFlagship = service.id === "ai-english-apps";

            return (
              <div
                key={service.id}
                className={`relative rounded-3xl p-7 sm:p-8 transition-all duration-300 flex flex-col justify-between group border ${
                  isFlagship
                    ? "bg-gradient-to-b from-emerald-50/90 via-white to-violet-50/80 border-2 border-emerald-500/60 shadow-xl ring-1 ring-emerald-300"
                    : "bg-slate-50 hover:bg-white border-slate-200 hover:border-emerald-300 shadow-md hover:shadow-lg"
                }`}
              >
                <div>
                  {/* Badge & Icon row */}
                  <div className="flex items-center justify-between pb-4">
                    <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-sm">
                      {getServiceIcon(service.iconName)}
                    </div>
                    {service.badge && (
                      <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                        isFlagship
                          ? "bg-emerald-700 text-white shadow-xs"
                          : "bg-violet-100 text-violet-900 border border-violet-300"
                      }`}>
                        {service.badge}
                      </span>
                    )}
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-emerald-800 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed font-normal">
                    {service.shortDesc}
                  </p>

                  {/* Highlight Flagship Banner if applicable */}
                  {service.highlightApp && (
                    <div className="mt-4 bg-emerald-100/80 border border-emerald-300 p-3.5 rounded-2xl flex items-center justify-between shadow-xs">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-emerald-700 fill-emerald-700" />
                        <span className="text-xs font-bold text-emerald-900">Flagship AI Tutor: {service.highlightApp}</span>
                      </div>
                      <button
                        onClick={onOpenBaniDemo}
                        className="text-[11px] font-bold bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-1 rounded-lg transition-all shadow-xs"
                      >
                        Try Live Demo
                      </button>
                    </div>
                  )}

                  {/* Features List */}
                  <ul className="mt-5 space-y-2.5 text-xs text-slate-700 border-t border-slate-200 pt-4 font-medium">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action */}
                <div className="pt-6 mt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="text-xs font-bold text-slate-700 hover:text-emerald-700 flex items-center gap-1.5 transition-colors"
                  >
                    <span>View Service Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
                  </button>

                  {isFlagship && (
                    <button
                      onClick={onOpenBaniDemo}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md transition-all flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" /> Launch SPENA AI : English Learning coach
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-xl bg-white border border-emerald-200 rounded-3xl p-6 sm:p-8 text-slate-800 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <h3 className="text-xl font-extrabold text-slate-900">{selectedService.title}</h3>
              <button
                onClick={() => setSelectedService(null)}
                className="p-1.5 text-slate-500 hover:text-slate-900 bg-slate-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-4 text-sm text-slate-600">
              <p className="leading-relaxed font-normal">{selectedService.fullDesc}</p>
              
              <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200">
                <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-wider mb-2">Key Service Deliverables</h4>
                <ul className="space-y-2 text-xs font-medium text-slate-700">
                  {selectedService.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 flex justify-end border-t border-slate-200">
              <button
                onClick={() => setSelectedService(null)}
                className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow"
              >
                Close Specifications
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
