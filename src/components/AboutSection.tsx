import React from "react";
import { COMPANY_DETAILS } from "../data/companyData";
import { Building2, Award, Target, Heart, CheckCircle2, MapPin } from "lucide-react";

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-50/60 text-slate-800 relative overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
            <Building2 className="w-3.5 h-3.5 text-emerald-700" />
            <span>ABOUT OUR ENTERPRISE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Democratizing English Language Education Across India
          </h2>
          <p className="text-base text-slate-600 leading-relaxed font-medium">
            {COMPANY_DETAILS.aboutSummary}
          </p>
        </div>

        {/* Story & Background Card */}
        <div className="mt-14 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xl relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-900 bg-amber-100 px-3 py-1 rounded-lg border border-amber-300">
                <Award className="w-4 h-4 text-amber-600" /> Verified Micro Enterprise
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Empowering Millions of Indian Learners with AI Innovation
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                {COMPANY_DETAILS.aboutFull}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-200 flex items-start gap-3">
                  <div className="p-2.5 bg-emerald-600 rounded-xl text-white shrink-0 shadow-sm">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Our Mission</h4>
                    <p className="text-xs text-slate-600 mt-0.5">To eliminate speech hesitation and make spoken English fluency accessible to every learner across India.</p>
                  </div>
                </div>

                <div className="bg-violet-50/80 p-4 rounded-2xl border border-violet-200 flex items-start gap-3">
                  <div className="p-2.5 bg-violet-600 rounded-xl text-white shrink-0 shadow-sm">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Our Native Bridge</h4>
                    <p className="text-xs text-slate-600 mt-0.5">Empowering learners by bridging Bengali, Hindi, Tamil, Telugu, and native thought patterns directly into natural English.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Corporate Profile Column */}
            <div className="lg:col-span-5 bg-gradient-to-b from-slate-50 to-emerald-50/40 p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-4">
              <h4 className="text-base font-extrabold text-slate-900 flex items-center justify-between pb-3 border-b border-slate-200">
                <span>Enterprise Identity</span>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-300 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" /> Official Enterprise
                </span>
              </h4>

              <dl className="space-y-3 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <dt className="text-slate-500 font-medium">Business Name:</dt>
                  <dd className="font-bold text-slate-900 text-right">{COMPANY_DETAILS.name}</dd>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <dt className="text-slate-500 font-medium">Headquarters:</dt>
                  <dd className="font-semibold text-slate-800 text-right flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-violet-700" /> Kolkata
                  </dd>
                </div>
                <div className="flex justify-between py-1">
                  <dt className="text-slate-500 font-medium">State / Country:</dt>
                  <dd className="font-semibold text-slate-800 text-right">West Bengal, India</dd>
                </div>
              </dl>

              <div className="pt-2 bg-white p-3.5 rounded-xl border border-slate-200 text-center shadow-xs">
                <p className="text-[11px] text-slate-600 font-semibold">
                  Focused on AI Educational Tech, Digital E-Books & Interactive Language Software
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
