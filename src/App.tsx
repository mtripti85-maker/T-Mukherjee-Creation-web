import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { HeroBanner } from "./components/HeroBanner";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
import { BaniShowcase } from "./components/BaniShowcase";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { PublishingStore } from "./components/PublishingStore";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { MSMEBadgeModal } from "./components/MSMEBadgeModal";
import { ContactRequestModal } from "./components/ContactRequestModal";
import { LegalPoliciesModal } from "./components/LegalPoliciesModal";

export default function App() {
  const [msmeModalOpen, setMsmeModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<"terms" | "privacy" | "refund" | "subscriptions">("terms");

  const openLegalModal = (tab: "terms" | "privacy" | "refund" | "subscriptions" = "terms") => {
    setLegalTab(tab);
    setLegalModalOpen(true);
  };

  const scrollToBaniDemo = () => {
    const el = document.getElementById("bani-flagship");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 selection:bg-emerald-600 selection:text-white">
      {/* Navigation Header */}
      <Navbar
        onOpenMSMEModal={() => setMsmeModalOpen(true)}
        onOpenBaniDemo={scrollToBaniDemo}
        onOpenContactModal={() => setContactModalOpen(true)}
        onOpenLegalModal={openLegalModal}
        activeSection="home"
      />

      {/* Main Corporate Sections */}
      <main>
        <HeroBanner
          onOpenMSMEModal={() => setMsmeModalOpen(true)}
          onOpenBaniDemo={scrollToBaniDemo}
          onOpenContactModal={() => setContactModalOpen(true)}
        />

        <AboutSection />

        <ServicesSection
          onOpenBaniDemo={scrollToBaniDemo}
        />

        <BaniShowcase />

        <WhyChooseUs />

        <PublishingStore />

        <ContactSection
          onOpenContactModal={() => setContactModalOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenMSMEModal={() => setMsmeModalOpen(true)}
        onOpenBaniDemo={scrollToBaniDemo}
        onOpenContactModal={() => setContactModalOpen(true)}
        onOpenLegalModal={openLegalModal}
      />

      {/* MSME Verification Credential Modal */}
      <MSMEBadgeModal
        isOpen={msmeModalOpen}
        onClose={() => setMsmeModalOpen(false)}
      />

      {/* Seek Contact Details Request Modal */}
      <ContactRequestModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />

      {/* Terms, Privacy, Refund & Pricing Policies Modal */}
      <LegalPoliciesModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
        initialTab={legalTab}
      />
    </div>
  );
}
