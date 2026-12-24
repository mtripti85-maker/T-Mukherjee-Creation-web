import React from "react";
import { COMPANY_DETAILS } from "../data/companyData";
import TMC_EMBLEM_LOGO from "../assets/images/tmc_emblem_logo_1785049603949.jpg";
import { ShieldCheck, Award, Sparkles, MapPin, PhoneCall } from "lucide-react";

interface FooterProps {
  onOpenMSMEModal: () => void;
  onOpenBaniDemo: () => void;
  onOpenContactModal: () => void;
  onOpenLegalModal?: (tab?: "terms" | "privacy" | "refund" | "subscriptions") => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenMSMEModal,
  onOpenBaniDemo,
  onOpenContactModal,
  onOpenLegalModal
}) => {
  return (
    <footer className="bg-slate-100 text-slate-600 text-xs border-t border-slate-200 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Col 1: Brand & Enterprise Profile */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-amber-400/80 bg-white shadow-sm shrink-0">
                <img src={TMC_EMBLEM_LOGO} alt="T Mukherjee Creation Official Emblem" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">{COMPANY_DETAILS.name}</h3>
                <p className="text-[10px] text-violet-800 font-bold uppercase">EdTech & Digital Publishing Enterprise</p>
              </div>
            </div>

            <p className="text-slate-600 leading-relaxed text-xs font-normal">
              Specializing in innovative educational technology, AI spoken English applications, and digital educational publishing services across India.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-2">
              <button
                onClick={onOpenMSMEModal}
                className="bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-[11px] font-bold transition-colors"
              >
                <Award className="w-3.5 h-3.5 text-amber-700" /> MSME Credentials
              </button>

              <button
                onClick={onOpenContactModal}
                className="bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-[11px] font-bold transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-emerald-700" /> Seek Contact Info
              </button>
            </div>
          </div>

          {/* Col 2: Services & Flagship */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Educational Solutions</h4>
            <ul className="space-y-2 font-medium">
              <li>
                <button onClick={onOpenBaniDemo} className="hover:text-emerald-800 transition-colors text-left flex items-center gap-1 font-bold text-violet-800">
                  <Sparkles className="w-3 h-3 text-emerald-700 shrink-0" /> SPENA AI : English Learning coach
                </button>
              </li>
              <li><a href="#services" className="hover:text-emerald-800 transition-colors">AI Spoken English Apps</a></li>
              <li><a href="#publishing" className="hover:text-emerald-800 transition-colors">Educational E-Books</a></li>
              <li><a href="#services" className="hover:text-emerald-800 transition-colors">Online Learning Platforms</a></li>
              <li><a href="#services" className="hover:text-emerald-800 transition-colors">Native Language Bridge</a></li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Enterprise Navigation</h4>
            <ul className="space-y-2 font-medium">
              <li><a href="#home" className="hover:text-emerald-800 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-emerald-800 transition-colors">About Us</a></li>
              <li><a href="#why-us" className="hover:text-emerald-800 transition-colors">Why Choose Us</a></li>
              <li><a href="#publishing" className="hover:text-emerald-800 transition-colors">Digital Publishing</a></li>
              <li><a href="#contact" className="hover:text-emerald-800 transition-colors">Contact Office</a></li>
            </ul>
          </div>

          {/* Col 4: Corporate Office */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Head Office</h4>
            <div className="space-y-2 text-slate-700 font-medium">
              <p className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-violet-700 shrink-0 mt-0.5" />
                <span>{COMPANY_DETAILS.location}</span>
              </p>
              <div className="pt-2">
                <button
                  onClick={onOpenContactModal}
                  className="w-full bg-white hover:bg-emerald-50 text-emerald-800 font-bold border border-emerald-300 py-2 px-3 rounded-xl shadow-xs text-[11px] flex items-center justify-center gap-1.5"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-emerald-700" /> Seek Contact Details
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Legal & MSME Disclaimer Box */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] shadow-xs">
          <div className="flex items-center gap-2 text-slate-700 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>
              <strong>T Mukherjee Creation</strong> is a registered MSME Micro Enterprise dedicated to innovative educational technology and digital publishing.
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-600 font-bold shrink-0">
            <button onClick={() => onOpenLegalModal?.("privacy")} className="hover:text-emerald-800 transition-colors cursor-pointer">Privacy Policy</button>
            <span>•</span>
            <button onClick={() => onOpenLegalModal?.("terms")} className="hover:text-emerald-800 transition-colors cursor-pointer">Terms of Service</button>
            <span>•</span>
            <button onClick={() => onOpenLegalModal?.("refund")} className="hover:text-emerald-800 transition-colors cursor-pointer">Refund Policy</button>
            <span>•</span>
            <button onClick={() => onOpenLegalModal?.("subscriptions")} className="hover:text-violet-800 transition-colors cursor-pointer">Pricing Plans</button>
          </div>
        </div>

        {/* Bottom Copyright & Made in India */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} T Mukherjee Creation. All rights reserved.</p>
          <p className="flex items-center gap-1.5 text-slate-700 font-bold">
            <span>Building AI-Powered Educational Solutions for India</span>
            <span className="text-rose-600">🇮🇳</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
