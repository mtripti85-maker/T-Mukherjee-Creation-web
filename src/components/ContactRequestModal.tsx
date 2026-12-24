import React, { useState } from "react";
import { X, Send, CheckCircle2, ShieldCheck, Mail, Phone, User, MessageSquare } from "lucide-react";
import { COMPANY_DETAILS, buildContactMailtoUrl } from "../data/companyData";

interface ContactRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export const ContactRequestModal: React.FC<ContactRequestModalProps> = ({
  isOpen,
  onClose,
  title = "Seek Contact Information"
}) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "Request Contact Details & Information",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [mailtoUrl, setMailtoUrl] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setErrorMsg(null);
    setMailtoUrl(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (res.status >= 500 || res.status === 404) {
          setErrorMsg("Direct server sending is currently unavailable. Click below to send your inquiry directly via your email app.");
          setMailtoUrl(buildContactMailtoUrl(formData));
          return;
        }
        setErrorMsg(data.error || "Unable to submit your request right now. Please try again shortly.");
        return;
      }

      setRefId(data.referenceId || "");
      setSubmitted(true);
    } catch (err) {
      console.error("Submission error:", err);
      setErrorMsg("Direct server sending is currently unavailable. Click below to send your inquiry directly via your email app.");
      setMailtoUrl(buildContactMailtoUrl(formData));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrorMsg(null);
    setMailtoUrl(null);
    setFormData({
      name: "",
      phone: "",
      email: "",
      subject: "Request Contact Details & Information",
      message: ""
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-white border border-emerald-200 rounded-3xl shadow-2xl overflow-hidden text-slate-800">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-violet-800 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 text-emerald-200">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white">{title}</h3>
              <p className="text-xs text-emerald-100">Provide your details to connect with T Mukherjee Creation</p>
            </div>
          </div>

          <button
            onClick={handleResetAndClose}
            className="p-1.5 text-emerald-100 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-5">
          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-300 p-6 rounded-2xl text-center space-y-3 animate-fade-in">
              <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-emerald-900">Information Submitted Successfully!</h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Thank you, <strong className="text-emerald-900">{formData.name}</strong>! Your contact details request has been securely processed and sent to our corporate team.
              </p>
              <div className="pt-2 text-xs font-mono text-emerald-700 font-bold bg-white p-2.5 rounded-xl border border-emerald-200 inline-block">
                Reference ID: {refId}
              </div>
              <p className="text-[11px] text-slate-500">
                Our representative in Kolkata will reach out to you via your phone or email shortly.
              </p>

              <div className="pt-3">
                <button
                  onClick={handleResetAndClose}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow transition-all"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="bg-amber-50 border border-amber-300 text-amber-950 px-3.5 py-3 rounded-xl text-xs space-y-2.5">
                  <p className="font-semibold">{errorMsg}</p>
                  {mailtoUrl && (
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3.5 py-2 rounded-lg shadow transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Send via Email App ({COMPANY_DETAILS.destinationEmail})</span>
                    </a>
                  )}
                </div>
              )}
              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-emerald-600" /> Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full bg-slate-50 text-slate-900 px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 focus:outline-none text-xs sm:text-sm"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-violet-600" /> Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Enter your contact phone number (e.g. +91 98000 00000)"
                  className="w-full bg-slate-50 text-slate-900 px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-violet-600 focus:ring-2 focus:ring-violet-100 focus:outline-none text-xs sm:text-sm"
                />
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-emerald-600" /> Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter your email address"
                  className="w-full bg-slate-50 text-slate-900 px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 focus:outline-none text-xs sm:text-sm"
                />
              </div>

              {/* Message / Purpose */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-violet-600" /> Message / Purpose
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Briefly state your query or institutional request..."
                  className="w-full bg-slate-50 text-slate-900 px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-violet-600 focus:ring-2 focus:ring-violet-100 focus:outline-none text-xs sm:text-sm"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-violet-700 hover:from-emerald-700 hover:to-violet-800 text-white font-bold py-3 px-6 rounded-xl shadow-lg flex items-center justify-center gap-2 text-xs sm:text-sm transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? "Submitting Request..." : "Submit Information"}</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 text-center text-[11px] text-slate-500">
          T Mukherjee Creation • Registered Micro Enterprise, Kolkata
        </div>

      </div>
    </div>
  );
};
