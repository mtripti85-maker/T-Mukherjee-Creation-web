import React, { useState } from "react";
import { X, FileText, Shield, RefreshCw, CreditCard, CheckCircle, ShieldCheck, Mail, AlertCircle, Building2 } from "lucide-react";

interface LegalPoliciesModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: "terms" | "privacy" | "refund" | "subscriptions";
}

export const LegalPoliciesModal: React.FC<LegalPoliciesModalProps> = ({
  isOpen,
  onClose,
  initialTab = "terms"
}) => {
  const [activeTab, setActiveTab] = useState<"terms" | "privacy" | "refund" | "subscriptions">(initialTab);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden text-slate-800 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-violet-950 px-6 py-5 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white">T Mukherjee Creation — Legal & Compliance</h2>
              <p className="text-xs text-emerald-200 font-medium">Terms of Service • Privacy Policy • Refund & Cancellation Policy</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-emerald-200 hover:text-white bg-white/10 hover:bg-white/20 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-slate-100 border-b border-slate-200 px-4 sm:px-6 pt-3 flex gap-2 overflow-x-auto shrink-0 scrollbar-none">
          <button
            onClick={() => setActiveTab("terms")}
            className={`px-4 py-2.5 rounded-t-xl font-bold text-xs flex items-center gap-2 transition-all whitespace-nowrap ${
              activeTab === "terms"
                ? "bg-white text-emerald-800 border-t-2 border-emerald-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Terms & Conditions
          </button>

          <button
            onClick={() => setActiveTab("privacy")}
            className={`px-4 py-2.5 rounded-t-xl font-bold text-xs flex items-center gap-2 transition-all whitespace-nowrap ${
              activeTab === "privacy"
                ? "bg-white text-emerald-800 border-t-2 border-emerald-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            Privacy Policy
          </button>

          <button
            onClick={() => setActiveTab("refund")}
            className={`px-4 py-2.5 rounded-t-xl font-bold text-xs flex items-center gap-2 transition-all whitespace-nowrap ${
              activeTab === "refund"
                ? "bg-white text-emerald-800 border-t-2 border-emerald-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refund & Cancellation
          </button>

          <button
            onClick={() => setActiveTab("subscriptions")}
            className={`px-4 py-2.5 rounded-t-xl font-bold text-xs flex items-center gap-2 transition-all whitespace-nowrap ${
              activeTab === "subscriptions"
                ? "bg-white text-violet-800 border-t-2 border-violet-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            Subscription Plans
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
          
          {/* TAB 1: TERMS AND CONDITIONS */}
          {activeTab === "terms" && (
            <div className="space-y-6">
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl flex items-start gap-3 text-emerald-950">
                <FileText className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-extrabold text-sm text-emerald-900">TERMS AND CONDITIONS</h3>
                  <p className="text-xs text-emerald-800 font-medium pt-0.5">
                    SPENA AI : English Learning coach — AI-Powered English Learning Application • Effective Date: July 2026
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-xs font-normal">
                <section className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900 text-sm">1. Entity & Acceptance of Terms</h4>
                  <p>
                    These Terms and Conditions govern your access to and use of <strong>SPENA AI : English Learning coach</strong>, an AI-powered spoken English learning application developed and operated by <strong>T Mukherjee Creation</strong>, a registered Micro Enterprise based in Kolkata, West Bengal, India.
                  </p>
                  <p>
                    By downloading, installing, accessing, or using SPENA AI : English Learning coach, you agree to be bound by these Terms and Conditions and our Privacy Policy. If you do not agree to these terms, please do not use the Application.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900 text-sm">2. About T Mukherjee Creation & SPENA AI : English Learning coach</h4>
                  <p>
                    T Mukherjee Creation specializes in educational technology software and digital educational publishing. SPENA AI : English Learning coach is an interactive AI-powered spoken English tutor designed to simulate real-life practice scenarios (job interviews, daily conversations, workplace discussions) with instant pronunciation, grammar, and fluency feedback.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900 text-sm">3. Eligibility & User Accounts</h4>
                  <p>
                    You must be at least 18 years of age, or have the consent and supervision of a parent or legal guardian if under 18, to use this service. You are responsible for maintaining the confidentiality of your mobile number, OTP, and account credentials.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900 text-sm">4. Prohibited Uses</h4>
                  <p>
                    Users agree not to:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-600">
                    <li>Reverse engineer, decompile, or attempt to extract source code from SPENA AI : English Learning coach.</li>
                    <li>Use the AI conversation engine for transmitting abusive, defamatory, or unlawful content.</li>
                    <li>Circumvent subscription payments or attempt unauthorized access to premium scenarios.</li>
                    <li>Share individual login accounts across multiple unauthorized users.</li>
                  </ul>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900 text-sm">5. AI Features & Accuracy Disclaimer</h4>
                  <p>
                    SPENA AI : English Learning coach uses Google Gemini AI API for conversation generation and language feedback. While SPENA AI is trained for high pedagogical accuracy, AI responses are intended as educational learning aids and not official certification or error-free guarantees.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900 text-sm">6. Governing Law & Dispute Resolution</h4>
                  <p>
                    These terms shall be governed by and construed in accordance with the laws of India. Any legal dispute arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts in Kolkata, West Bengal, India.
                  </p>
                </section>
              </div>
            </div>
          )}

          {/* TAB 2: PRIVACY POLICY */}
          {activeTab === "privacy" && (
            <div className="space-y-6">
              <div className="bg-violet-50 border border-violet-200 p-4 rounded-2xl flex items-start gap-3 text-violet-950">
                <Shield className="w-5 h-5 text-violet-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-extrabold text-sm text-violet-900">PRIVACY POLICY</h3>
                  <p className="text-xs text-violet-800 font-medium pt-0.5">
                    Data Protection & Security Guidelines • Last Updated: July 2026
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-xs font-normal">
                <section className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900 text-sm">1. Collection of Personal Information</h4>
                  <p>
                    T Mukherjee Creation collects minimal necessary personal information to deliver our educational services, including:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-600">
                    <li>Contact details: Name, mobile phone number, email address.</li>
                    <li>Audio/Voice recordings: Temporary voice clips submitted during live spoken English practice sessions for AI pronunciation evaluation.</li>
                    <li>Payment information: Processed securely via PCI-DSS compliant payment gateways (Razorpay). We do NOT store card numbers or banking passwords.</li>
                    <li>Device diagnostics: App usage statistics, app crash logs, and operating system versions.</li>
                  </ul>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900 text-sm">2. Purpose of Data Usage</h4>
                  <p>
                    Your data is strictly used to:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-600">
                    <li>Deliver personalized AI spoken English lessons and instant audio feedback.</li>
                    <li>Process subscription payments, trial activations, and generate GST compliant receipts.</li>
                    <li>Provide customer support and resolve technical inquiries.</li>
                    <li>Improve AI language models and user experience across Indian native language speakers.</li>
                  </ul>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900 text-sm">3. Data Security & Storage</h4>
                  <p>
                    We implement industry-standard encryption protocols (HTTPS/TLS) for data transmission. All personal profile details and learning histories are stored securely on enterprise cloud infrastructure.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900 text-sm">4. Data Erasure & User Rights</h4>
                  <p>
                    Users have the right to request access to, correction of, or complete deletion of their personal information and practice transcripts. You may submit an erasure request to our Privacy Officer via the contact form or directly via email.
                  </p>
                </section>
              </div>
            </div>
          )}

          {/* TAB 3: REFUND & CANCELLATION */}
          {activeTab === "refund" && (
            <div className="space-y-6">
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start gap-3 text-amber-950">
                <RefreshCw className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-extrabold text-sm text-amber-900">REFUND & CANCELLATION POLICY</h3>
                  <p className="text-xs text-amber-800 font-medium pt-0.5">
                    Transparent Billing & Support Policy • T Mukherjee Creation
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-xs font-normal">
                <section className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900 text-sm">1. General Refund Policy</h4>
                  <p>
                    Due to the immediate digital activation of SPENA AI : English Learning coach features, subscription fees are generally non-refundable once activated. However, we review refund requests submitted within <strong>24 hours</strong> of transaction on a case-by-case basis.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900 text-sm">2. Eligible Circumstances for Refund</h4>
                  <ul className="list-disc pl-5 space-y-1 text-slate-600">
                    <li><strong>Technical Failure:</strong> Subscription amount deducted but premium features were not unlocked due to a server error, and resolution was not provided within 48 hours.</li>
                    <li><strong>Duplicate Payment:</strong> Multiple deductions for the same subscription plan during a single checkout session.</li>
                  </ul>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900 text-sm">3. Cancellation Rules</h4>
                  <p>
                    You can cancel your subscription auto-renewal at any time prior to the renewal date through the app settings. Upon cancellation:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-600">
                    <li><strong>₹7 Four-Day Trial:</strong> Cancellation prevents auto-conversion into the ₹299 Monthly Plan.</li>
                    <li><strong>Monthly & 6-Month Plans:</strong> You retain access to all premium practice scenarios until the end of your paid billing cycle. No partial prorated refunds are issued for unused days.</li>
                  </ul>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900 text-sm">4. How to Request a Refund</h4>
                  <p>
                    To lodge a refund request, submit an inquiry through the "Seek Contact Details" modal on our website or contact our support desk with your registered mobile number, transaction ID, and description. Eligible refunds are processed back to the original payment method within 5–7 working days.
                  </p>
                </section>
              </div>
            </div>
          )}

          {/* TAB 4: SUBSCRIPTION PLANS */}
          {activeTab === "subscriptions" && (
            <div className="space-y-6">
              <div className="bg-emerald-900 text-white p-5 rounded-2xl flex items-center justify-between gap-4">
                <div>
                  <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                    Official Pricing Structure
                  </span>
                  <h3 className="text-lg font-black text-white pt-1">SPENA AI : English Learning coach Subscription Plans</h3>
                  <p className="text-xs text-emerald-200">Affordable AI Spoken English Tutoring for Every Indian Learner</p>
                </div>
                <CreditCard className="w-10 h-10 text-emerald-300 shrink-0" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Plan 1 */}
                <div className="bg-slate-50 border-2 border-slate-200 p-5 rounded-2xl space-y-3 relative">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Introductory Trial</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-slate-900">₹7</span>
                    <span className="text-xs text-slate-500 font-semibold">/ 4 Days</span>
                  </div>
                  <p className="text-xs text-slate-600 font-medium">Test SPENA AI : English Learning coach with basic conversational scenarios before subscribing.</p>
                  <ul className="space-y-1.5 text-xs text-slate-700 pt-2 font-medium">
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Access ~30% practice scenarios</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Instant speech recognition</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> One-time introductory price</li>
                  </ul>
                  <div className="text-[10px] text-amber-800 bg-amber-100/80 p-2 rounded-lg font-semibold border border-amber-200">
                    Auto-converts to ₹299/mo unless cancelled prior to Day 4.
                  </div>
                </div>

                {/* Plan 2 */}
                <div className="bg-gradient-to-b from-emerald-50 to-white border-2 border-emerald-500 p-5 rounded-2xl space-y-3 relative shadow-md">
                  <div className="absolute -top-3 right-4 bg-emerald-700 text-white text-[10px] font-extrabold px-3 py-0.5 rounded-full uppercase">
                    Most Popular
                  </div>
                  <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Monthly Premium</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-slate-900">₹299</span>
                    <span className="text-xs text-slate-500 font-semibold">/ Month</span>
                  </div>
                  <p className="text-xs text-slate-600 font-medium">Complete unlimited access to SPENA AI : English Learning coach & all 42+ learning modules.</p>
                  <ul className="space-y-1.5 text-xs text-slate-700 pt-2 font-medium">
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> All 42+ practice scenarios</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Unlimited grammar & pronunciation</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> "Call with SPENA AI" voice tutor</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Cancel anytime flexibility</li>
                  </ul>
                </div>

                {/* Plan 3 */}
                <div className="bg-slate-50 border-2 border-violet-200 p-5 rounded-2xl space-y-3 relative">
                  <div className="text-xs font-bold text-violet-800 uppercase tracking-wider">6-Month Value Pass</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-slate-900">₹1,500</span>
                    <span className="text-xs text-slate-500 font-semibold">/ 6 Months</span>
                  </div>
                  <p className="text-xs text-slate-600 font-medium">Best savings (~₹250/mo) for serious English fluency improvement.</p>
                  <ul className="space-y-1.5 text-xs text-slate-700 pt-2 font-medium">
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-violet-600 shrink-0" /> Save ₹294 compared to monthly</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-violet-600 shrink-0" /> All Monthly Premium features</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-violet-600 shrink-0" /> Priority customer support</li>
                  </ul>
                  <div className="text-[10px] text-violet-900 bg-violet-100 p-2 rounded-lg font-semibold border border-violet-200">
                    Billed ₹1,500 every 6 months. Auto-renews until cancelled.
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-2 text-slate-500 font-medium">
            <Building2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>T Mukherjee Creation • Registered Micro Enterprise</span>
          </div>
          <button
            onClick={onClose}
            className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-6 py-2 rounded-xl transition-colors shadow-xs"
          >
            Acknowledge & Close
          </button>
        </div>

      </div>
    </div>
  );
};
