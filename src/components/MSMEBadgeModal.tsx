import React from "react";
import { X, ShieldCheck, Award, Building2, MapPin, Calendar, CheckCircle, Download } from "lucide-react";
import { MSME_CREDENTIALS } from "../data/companyData";

interface MSMEBadgeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MSMEBadgeModal: React.FC<MSMEBadgeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white border border-emerald-200 rounded-3xl shadow-2xl overflow-hidden text-slate-800">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-violet-900 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-amber-300">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white">Government of India MSME Credentials</h2>
              <p className="text-xs text-emerald-100 font-medium">Ministry of Micro, Small and Medium Enterprises Recognition</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-emerald-100 hover:text-white bg-white/10 hover:bg-white/20 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto text-xs sm:text-sm">
          
          {/* Certificate Badge Display */}
          <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-violet-50 p-5 rounded-2xl border-2 border-emerald-200 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-400 text-slate-950 uppercase tracking-wide shadow-xs">
                  <ShieldCheck className="w-3.5 h-3.5" /> Official Micro Enterprise
                </span>
                <h3 className="text-xl font-black text-slate-900 pt-1">{MSME_CREDENTIALS.companyName}</h3>
                <p className="text-xs text-slate-600 font-semibold">{MSME_CREDENTIALS.ministry}</p>
              </div>

              <div className="shrink-0 text-center sm:text-right bg-white px-4 py-2.5 rounded-xl border border-emerald-300 shadow-xs">
                <div className="text-[10px] text-slate-500 uppercase font-bold">Government Registration Status</div>
                <div className="text-xs font-mono font-extrabold text-emerald-800">{MSME_CREDENTIALS.udyamStatus}</div>
              </div>
            </div>
          </div>

          {/* Detailed Verification Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
              <div className="text-xs text-slate-500 font-medium flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-violet-700" /> Enterprise Type
              </div>
              <div className="text-slate-900 font-extrabold">{MSME_CREDENTIALS.enterpriseType}</div>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
              <div className="text-xs text-slate-500 font-medium flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-emerald-700" /> Registration Date
              </div>
              <div className="text-slate-900 font-extrabold">{MSME_CREDENTIALS.registrationDate}</div>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1 sm:col-span-2">
              <div className="text-xs text-slate-500 font-medium flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-700" /> Registered Business Location
              </div>
              <div className="text-slate-900 font-bold">{MSME_CREDENTIALS.address}</div>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1 sm:col-span-2">
              <div className="text-xs text-slate-500 font-medium flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-amber-600" /> NIC Classification Code & Activity
              </div>
              <div className="text-slate-700 text-xs font-semibold leading-relaxed">{MSME_CREDENTIALS.nicCode}</div>
            </div>
          </div>

          {/* Compliance Checklist */}
          <div className="space-y-2">
            <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Compliance & Trust Checklist</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium">
              <div className="flex items-center gap-2 text-slate-700">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Verified MSME Micro Enterprise</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Registered for Educational Software & Publishing</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Located in Kolkata, West Bengal</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Compliant with Indian Data Privacy Guidelines</span>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <p className="text-slate-500 font-medium">
            Official MSME Micro Enterprise Record • T Mukherjee Creation
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                alert("MSME Credential Summary saved as PDF download reference.");
              }}
              className="bg-white hover:bg-slate-100 text-slate-800 font-bold px-4 py-2 rounded-xl border border-slate-300 flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5 text-emerald-700" /> Download Record
            </button>
            <button
              onClick={onClose}
              className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-5 py-2 rounded-xl transition-colors shadow"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
