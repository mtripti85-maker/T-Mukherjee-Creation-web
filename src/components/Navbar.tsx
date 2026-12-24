import React, { useState } from "react";
import { Sparkles, Menu, X, Award, PhoneCall } from "lucide-react";
import { COMPANY_DETAILS } from "../data/companyData";
import TMC_OFFICIAL_LOGO from "../assets/images/tmc_official_logo_1785049588117.jpg";
import TMC_EMBLEM_LOGO from "../assets/images/tmc_emblem_logo_1785049603949.jpg";

interface NavbarProps {
  onOpenMSMEModal: () => void;
  onOpenBaniDemo: () => void;
  onOpenContactModal: () => void;
  onOpenLegalModal?: (tab?: "terms" | "privacy" | "refund" | "subscriptions") => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenMSMEModal,
  onOpenBaniDemo,
  onOpenContactModal,
  activeSection
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "SPENA AI : English Learning coach", href: "#bani-flagship", highlight: true },
    { name: "Why Choose Us", href: "#why-us" },
    { name: "Digital Publishing", href: "#publishing" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-800 shadow-sm transition-all">
      {/* Top Announcement Bar - Sober Green to Purple Violet Gradient */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-violet-900 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-slate-950 font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider flex items-center gap-1">
              <Award className="w-3 h-3" /> Official Micro Enterprise
            </span>
            <span className="font-medium text-emerald-50">
              {COMPANY_DETAILS.name} • Educational Technology & Digital Publishing
            </span>
          </div>
          <div className="flex items-center gap-4 text-emerald-100 text-[11px] shrink-0">
            <span>📍 Kolkata, West Bengal</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a href="#home" className="flex items-center gap-2.5 sm:gap-3 group">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-amber-400/80 bg-white shadow-sm group-hover:scale-105 transition-all shrink-0">
            <img
              src={TMC_EMBLEM_LOGO}
              alt="T Mukherjee Creation Official Emblem"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <span className="font-extrabold text-sm sm:text-base tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors block leading-tight">
              T Mukherjee Creation
            </span>
            <span className="text-[9px] sm:text-[10px] text-emerald-800 font-bold uppercase tracking-wide block">
              AI-Powered EdTech • Kolkata
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-3 xl:gap-5 text-xs xl:text-sm font-semibold">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`transition-colors py-1 whitespace-nowrap ${
                link.highlight
                  ? "text-violet-700 font-bold hover:text-violet-900 flex items-center gap-1 bg-violet-50 px-2.5 xl:px-3 py-1 rounded-full border border-violet-200 shadow-sm"
                  : "text-slate-700 hover:text-emerald-700"
              }`}
            >
              {link.highlight && <Sparkles className="w-3.5 h-3.5 text-violet-600 shrink-0" />}
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-2 xl:gap-3 shrink-0">
          <button
            onClick={onOpenContactModal}
            className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all shadow-sm whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5 text-emerald-700" />
            <span>Seek Contact Details</span>
          </button>

          <button
            onClick={onOpenBaniDemo}
            className="bg-gradient-to-r from-emerald-700 via-teal-700 to-violet-800 hover:from-emerald-800 hover:to-violet-900 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-md flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
            <span>Try SPENA AI</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-lg text-base font-semibold ${
                link.highlight
                  ? "bg-violet-50 text-violet-800 border border-violet-200"
                  : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContactModal();
              }}
              className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-emerald-700" /> Seek Contact Details
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBaniDemo();
              }}
              className="w-full bg-gradient-to-r from-emerald-700 to-violet-800 hover:from-emerald-800 hover:to-violet-900 text-white font-bold py-2.5 rounded-xl shadow flex items-center justify-center gap-2 text-sm"
            >
              <Sparkles className="w-4 h-4 text-amber-300" /> Try SPENA AI : English Learning coach
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
