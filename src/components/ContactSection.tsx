import React, { useRef, useState } from "react";
import { COMPANY_DETAILS, FAQS_LIST, submitContactInquiry } from "../data/companyData";
import { MapPin, Mail, Phone, Send, CheckCircle2, Building, MessageSquare, ChevronDown, ChevronUp, ShieldCheck, Lock, User, PhoneCall } from "lucide-react";

interface ContactSectionProps {
  onOpenContactModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenContactModal }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    organization: "",
    subject: "General Inquiry & Contact Details Request",
    message: ""
  });

  const [formStatus, setFormStatus] = useState<{
    success?: boolean;
    message?: string;
    refId?: string;
    mailtoUrl?: string;
    confirmationEmailSent?: boolean;
    submittedEmail?: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const statusCardRef = useRef<HTMLDivElement | null>(null);

  const scrollToStatus = () => {
    setTimeout(() => {
      statusCardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 50);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus(null);
    const submittedName = formData.name;
    const submittedEmail = formData.email;

    try {
      const result = await submitContactInquiry(formData);
      if (!result.ok) {
        setFormStatus({
          success: false,
          message: result.message,
          mailtoUrl: result.mailtoUrl
        });
        scrollToStatus();
        return;
      }

      setFormStatus({
        success: true,
        message: `Thank you, ${submittedName}! Your request has been submitted successfully to our team.`,
        refId: result.referenceId,
        confirmationEmailSent: result.confirmationEmailSent,
        submittedEmail,
      });
      setFormData({
        name: "",
        phone: "",
        email: "",
        organization: "",
        subject: "General Inquiry & Contact Details Request",
        message: ""
      });
      scrollToStatus();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-white text-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
            <Building className="w-3.5 h-3.5 text-emerald-700" />
            <span>CONNECT WITH US</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Get in Touch with T Mukherjee Creation
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            We welcome partnership requests, institutional inquiries, digital publishing proposals, and student feedback.
          </p>
        </div>

        {/* Contact Content Grid */}
        <div className="mt-14 grid lg:grid-cols-12 gap-10">
          
          {/* Left Column: Corporate Location & Seek Contact Details Card */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-6 shadow-sm">
              <h3 className="text-xl font-extrabold text-slate-900 pb-3 border-b border-slate-200 flex items-center justify-between">
                <span>Corporate Office Details</span>
                <span className="text-xs bg-emerald-100 text-emerald-900 font-bold px-2.5 py-0.5 rounded-full border border-emerald-300">
                  MSME Reg.
                </span>
              </h3>

              <div className="space-y-4 text-sm">
                {/* Registered Business Address */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-800 border border-emerald-300 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">Business Address</h4>
                    <p className="text-slate-900 font-bold mt-0.5">{COMPANY_DETAILS.location}</p>
                    <p className="text-xs text-slate-500">Registered MSME Micro Enterprise</p>
                  </div>
                </div>

                {/* Direct Email */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-violet-100 rounded-xl text-violet-800 border border-violet-300 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">Direct Email</h4>
                    <a
                      href={`mailto:${COMPANY_DETAILS.destinationEmail}`}
                      className="text-slate-900 hover:text-emerald-700 font-bold mt-0.5 block break-all transition-colors"
                    >
                      {COMPANY_DETAILS.destinationEmail}
                    </a>
                    <p className="text-xs text-slate-500">Send queries directly anytime</p>
                  </div>
                </div>

                {/* Contact Details Prompt Card */}
                <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-violet-50 p-4.5 rounded-2xl border-2 border-emerald-200 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-xs uppercase tracking-wider">
                    <Lock className="w-4 h-4 text-emerald-700" />
                    <span>Contact Info Access Portal</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    Click below to submit your details and seek direct phone & email communication.
                  </p>
                  <button
                    onClick={onOpenContactModal}
                    className="w-full bg-gradient-to-r from-emerald-700 via-teal-700 to-violet-800 hover:from-emerald-800 hover:to-violet-900 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all"
                  >
                    <PhoneCall className="w-4 h-4 text-amber-300" />
                    <span>Seek Phone & Email Details</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Quick FAQ Section */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-3 shadow-xs">
              <h4 className="text-base font-extrabold text-slate-900 mb-2">Frequently Asked Questions</h4>
              {FAQS_LIST.map((faq, idx) => (
                <div key={idx} className="border-b border-slate-200 pb-2.5">
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                    className="w-full text-left text-xs font-bold text-slate-800 hover:text-emerald-700 flex items-center justify-between gap-2 py-1"
                  >
                    <span>{faq.question}</span>
                    {openFaqIndex === idx ? <ChevronUp className="w-4 h-4 text-emerald-700 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                  </button>
                  {openFaqIndex === idx && (
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed animate-fade-in pl-1 font-medium">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Interactive Contact Request Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-7 sm:p-9 rounded-3xl border-2 border-emerald-100 shadow-xl space-y-6">
              
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-violet-100 text-violet-900 border border-violet-200 mb-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-violet-700" /> Secure Submission to Corporate Representative
                </div>
                <h3 className="text-2xl font-black text-slate-900">Seek Information & Submit Inquiry</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                  Provide your Name, Phone Number, and Email Address below to submit your inquiry directly to our corporate team.
                </p>
              </div>

              <div ref={statusCardRef}>
                {formStatus && !formStatus.success && (
                  <div className="bg-amber-50 border border-amber-300 p-4 rounded-2xl text-xs text-amber-950 space-y-3 animate-fade-in shadow-xs">
                    <p className="font-semibold">{formStatus.message}</p>
                    {formStatus.mailtoUrl && (
                      <a
                        href={formStatus.mailtoUrl}
                        className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-4 py-2.5 rounded-xl shadow transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Send via Email App ({COMPANY_DETAILS.destinationEmail})</span>
                      </a>
                    )}
                  </div>
                )}
              </div>

              {formStatus?.success ? (
                <div className="bg-emerald-50 border-2 border-emerald-300 p-7 sm:p-8 rounded-2xl text-center space-y-4 animate-fade-in shadow-sm">
                  <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-extrabold text-emerald-900">
                    Request Submitted Successfully!
                  </h4>
                  <p className="text-sm text-slate-700 font-medium max-w-md mx-auto leading-relaxed">
                    {formStatus.message}
                  </p>
                  {formStatus.confirmationEmailSent && formStatus.submittedEmail && (
                    <p className="text-xs text-emerald-800 font-semibold">
                      A confirmation email has been sent to <span className="underline">{formStatus.submittedEmail}</span>.
                    </p>
                  )}
                  {formStatus.refId && (
                    <div className="inline-block bg-white border border-emerald-300 rounded-xl px-4 py-2 text-xs font-mono font-bold text-emerald-800">
                      Reference ID: {formStatus.refId}
                    </div>
                  )}
                  <p className="text-xs text-slate-500">
                    Our representative in Kolkata will reach out to you via phone or email shortly.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setFormStatus(null)}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl shadow transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                
                {/* Full Name */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-emerald-700" /> Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full bg-slate-50 text-slate-900 px-4 py-3 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 focus:outline-none"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Phone Number */}
                  <div>
                    <label className="block font-bold text-slate-700 mb-1 flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-violet-700" /> Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98000 00000"
                      className="w-full bg-slate-50 text-slate-900 px-4 py-3 rounded-xl border border-slate-300 focus:border-violet-600 focus:ring-2 focus:ring-violet-100 focus:outline-none"
                    />
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block font-bold text-slate-700 mb-1 flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-emerald-700" /> Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full bg-slate-50 text-slate-900 px-4 py-3 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Subject</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-slate-50 text-slate-900 px-4 py-3 rounded-xl border border-slate-300 focus:border-emerald-600 focus:outline-none font-medium"
                    >
                      <option value="General Inquiry & Contact Details Request">General Inquiry & Contact Request</option>
                      <option value="SPENA AI : English Learning coach">SPENA AI : English Learning coach</option>
                      <option value="Digital Publishing & Ebooks">Digital Publishing & Ebooks</option>
                      <option value="Institutional Partnership">Institutional Partnership</option>
                      <option value="MSME Verification">MSME Verification Request</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Organization / College (Optional)</label>
                    <input
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="e.g. University / Enterprise"
                      className="w-full bg-slate-50 text-slate-900 px-4 py-3 rounded-xl border border-slate-300 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Your Message / Request Purpose *</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message or inquiry in detail..."
                    className="w-full bg-slate-50 text-slate-900 px-4 py-3 rounded-xl border border-slate-300 focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-emerald-700 via-teal-700 to-violet-800 hover:from-emerald-800 hover:to-violet-900 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? "Submitting Request..." : "Submit Information"}</span>
                </button>
              </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
