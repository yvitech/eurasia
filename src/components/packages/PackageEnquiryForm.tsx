"use client";

import React, { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Mail, Phone, Send, ShieldCheck } from "lucide-react";
import { COMPANY_DATA } from "@/data/company";
import { PUBLISHED_PACKAGES } from "@/data/packages";
import { Button } from "@/components/ui/Button";
import { isValidEmail, isValidPhone, submitWeb3Form } from "@/lib/web3forms";

interface PackageEnquiryFormProps {
  defaultPackageTitle?: string;
  lockPackage?: boolean;
  heading?: string;
  subheading?: string;
}

export function PackageEnquiryForm({
  defaultPackageTitle = "",
  lockPackage = false,
  heading = "Enquire About This Journey",
  subheading = "Submit your travel preferences for live availability, confirmed pricing, and tailored itinerary support.",
}: PackageEnquiryFormProps) {
  const initialPackage =
    defaultPackageTitle || PUBLISHED_PACKAGES[0]?.title || "Custom International Holiday";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(initialPackage);
  const [departureDate, setDepartureDate] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const submittingRef = useRef(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;

    setErrorMessage(null);
    setSuccessMessage(null);

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage("Please fill in your name, email address, and phone number.");
      return;
    }

    if (!isValidEmail(email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!isValidPhone(phone)) {
      setErrorMessage("Please enter a valid phone number.");
      return;
    }

    const travellerCount = Number(travellers);
    if (!Number.isFinite(travellerCount) || travellerCount < 1) {
      setErrorMessage("Please enter at least 1 traveller.");
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const result = await submitWeb3Form({
        name,
        email,
        phone,
        company,
        enquiryType: "Travel Package Enquiry",
        packageName: selectedPackage,
        subject: `New Travel Package Enquiry – ${selectedPackage} | Euro Asia Group`,
        message:
          notes.trim() ||
          `Enquiry submitted for ${selectedPackage} (${travellerCount} traveller${
            travellerCount === 1 ? "" : "s"
          }).`,
        sourcePage: typeof window !== "undefined" ? window.location.pathname : "/packages/",
        preferredDepartureDate: departureDate || undefined,
        travellers: travellerCount,
        botcheck: honeypot,
      });

      if (!result.ok) {
        setErrorMessage(result.message);
        return;
      }

      setSuccessMessage(result.message);
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      if (!lockPackage) {
        setSelectedPackage(initialPackage);
      }
      setDepartureDate("");
      setTravellers("2");
      setNotes("");
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="ea-pkg-panel">
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "1.25rem",
          fontWeight: 700,
          color: "#FFFFFF",
          marginBottom: "0.4rem",
        }}
      >
        {heading}
      </h3>
      <p
        style={{
          fontSize: "0.8125rem",
          color: "rgba(255, 255, 255, 0.68)",
          lineHeight: 1.55,
          marginBottom: "1.35rem",
        }}
      >
        {subheading}
      </p>

      <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {/* Honeypot anti-spam input */}
        <div style={{ position: "absolute", left: "-9999px", opacity: 0 }} aria-hidden="true">
          <label htmlFor="pkg-enquiry-website">Website</label>
          <input
            id="pkg-enquiry-website"
            type="text"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="ea-form-grid ea-form-grid--2col">
          <div className="ea-form-group">
            <label className="ea-form-label" htmlFor="pkg-name">
              Full Name *
            </label>
            <input
              id="pkg-name"
              type="text"
              required
              placeholder="Your Full Name"
              className="ea-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="ea-form-group">
            <label className="ea-form-label" htmlFor="pkg-company">
              Company (Optional)
            </label>
            <input
              id="pkg-company"
              type="text"
              placeholder="Organization / Agency"
              className="ea-input"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>
        </div>

        <div className="ea-form-grid ea-form-grid--2col">
          <div className="ea-form-group">
            <label className="ea-form-label" htmlFor="pkg-email">
              Email Address *
            </label>
            <input
              id="pkg-email"
              type="email"
              required
              placeholder="you@example.com"
              className="ea-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="ea-form-group">
            <label className="ea-form-label" htmlFor="pkg-phone">
              Phone Number *
            </label>
            <input
              id="pkg-phone"
              type="tel"
              required
              placeholder="+91 98000 00000"
              className="ea-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>

        <div className="ea-form-group">
          <label className="ea-form-label" htmlFor="pkg-select">
            Selected Package
          </label>
          {lockPackage && defaultPackageTitle ? (
            <input
              id="pkg-select"
              type="text"
              readOnly
              className="ea-input"
              value={selectedPackage}
            />
          ) : (
            <select
              id="pkg-select"
              className="ea-select"
              value={selectedPackage}
              onChange={(e) => setSelectedPackage(e.target.value)}
            >
              {PUBLISHED_PACKAGES.map((pkg) => (
                <option key={pkg.slug} value={pkg.title}>
                  {pkg.title} ({pkg.duration})
                </option>
              ))}
              <option value="Custom International Holiday / Bulgaria & Romania">
                Custom International Holiday / Request Updated Offer
              </option>
            </select>
          )}
        </div>

        <div className="ea-form-grid ea-form-grid--2col">
          <div className="ea-form-group">
            <label className="ea-form-label" htmlFor="pkg-date">
              Preferred Departure Date
            </label>
            <input
              id="pkg-date"
              type="date"
              className="ea-input"
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
            />
          </div>

          <div className="ea-form-group">
            <label className="ea-form-label" htmlFor="pkg-travellers">
              Number of Travellers *
            </label>
            <input
              id="pkg-travellers"
              type="number"
              min={1}
              max={100}
              required
              className="ea-input"
              value={travellers}
              onChange={(e) => setTravellers(e.target.value)}
            />
          </div>
        </div>

        <div className="ea-form-group">
          <label className="ea-form-label" htmlFor="pkg-notes">
            Additional Requirements
          </label>
          <textarea
            id="pkg-notes"
            rows={3}
            placeholder="Preferred departure city, room sharing, meal preferences, or visa assistance..."
            className="ea-textarea"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {errorMessage && (
          <div
            role="alert"
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.5rem",
              padding: "0.75rem 0.9rem",
              borderRadius: "8px",
              backgroundColor: "rgba(239, 68, 68, 0.14)",
              border: "1px solid rgba(239, 68, 68, 0.4)",
              color: "#FCA5A5",
              fontSize: "0.8125rem",
              lineHeight: 1.5,
            }}
          >
            <AlertCircle size={15} style={{ flexShrink: 0, marginTop: "0.15rem" }} />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            aria-live="polite"
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.5rem",
              padding: "0.85rem 0.95rem",
              borderRadius: "8px",
              backgroundColor: "rgba(7, 135, 154, 0.18)",
              border: "1px solid rgba(12, 165, 189, 0.45)",
              color: "#E0F7FA",
              fontSize: "0.8125rem",
              lineHeight: 1.5,
            }}
          >
            <CheckCircle2
              size={16}
              style={{ color: "var(--brand-teal-light)", flexShrink: 0, marginTop: "0.1rem" }}
            />
            <div>
              <div style={{ fontWeight: 600, color: "#FFFFFF", marginBottom: "0.25rem" }}>
                {successMessage}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", fontSize: "0.75rem", opacity: 0.85 }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                  <Mail size={12} /> {COMPANY_DATA.contact.email}
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                  <Phone size={12} /> {COMPANY_DATA.contact.phone}
                </span>
              </div>
            </div>
          </div>
        )}

        <Button
          type="submit"
          variant="gold"
          size="lg"
          disabled={isSubmitting}
          className="ea-w-full ea-justify-center"
          icon={<Send size={15} />}
        >
          {isSubmitting ? "Sending Enquiry..." : "Enquire Now"}
        </Button>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.45rem",
            fontSize: "0.75rem",
            color: "rgba(255, 255, 255, 0.55)",
          }}
        >
          <ShieldCheck size={14} style={{ color: "var(--brand-teal-light)" }} />
          <span>Enquiry-based consultation — no online payment collected.</span>
        </div>
      </form>
    </div>
  );
}
