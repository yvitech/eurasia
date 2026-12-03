"use client";

import React, { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { isValidEmail, isValidPhone, submitWeb3Form } from "@/lib/web3forms";

const DIVISIONS = [
  { value: "General Corporate Inquiry", label: "General Corporate Inquiry" },
  {
    value: "Travel & Tourism (Euro Asia Travel & Events DMC)",
    label: "Travel & Tourism (Euro Asia Travel & Events DMC)",
  },
  { value: "Education Division", label: "Education Division" },
  { value: "Healthcare Division", label: "Healthcare Division" },
  { value: "Charter Flights", label: "Charter Flights" },
  { value: "Strategic Partnership Proposal", label: "Strategic Partnership Proposal" },
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [division, setDivision] = useState(DIVISIONS[0].value);
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const submittingRef = useRef(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;

    setErrorMessage(null);
    setSuccessMessage(null);

    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setErrorMessage("Please fill in your full name, email address, phone number, and inquiry details.");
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

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const result = await submitWeb3Form({
        name,
        email,
        phone,
        company,
        enquiryType: division,
        subject: `New Contact Inquiry – ${division} | Euro Asia Group`,
        message,
        sourcePage: typeof window !== "undefined" ? window.location.pathname : "/contact/",
        botcheck,
      });

      if (!result.ok) {
        setErrorMessage(result.message);
        return;
      }

      setSuccessMessage(result.message);
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setDivision(DIVISIONS[0].value);
      setMessage("");
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
    >
      <div style={{ position: "absolute", left: "-9999px", opacity: 0 }} aria-hidden="true">
        <label htmlFor="contact-botcheck">Leave blank</label>
        <input
          id="contact-botcheck"
          type="text"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          value={botcheck}
          onChange={(e) => setBotcheck(e.target.value)}
        />
      </div>

      <div className="ea-form-grid ea-form-grid--2col">
        <div className="ea-form-group">
          <label className="ea-form-label" htmlFor="contact-name">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            required
            placeholder="e.g. Eleanor Vance"
            className="ea-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="ea-form-group">
          <label className="ea-form-label" htmlFor="contact-company">
            Organization (Optional)
          </label>
          <input
            id="contact-company"
            type="text"
            name="company"
            placeholder="e.g. Global Ventures Ltd"
            className="ea-input"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>
      </div>

      <div className="ea-form-grid ea-form-grid--2col">
        <div className="ea-form-group">
          <label className="ea-form-label" htmlFor="contact-email">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            required
            placeholder="name@company.com"
            className="ea-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="ea-form-group">
          <label className="ea-form-label" htmlFor="contact-phone">
            Phone Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            required
            placeholder="+91 98000 00000"
            className="ea-input"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </div>

      <div className="ea-form-group">
        <label className="ea-form-label" htmlFor="contact-division">
          Division of Interest
        </label>
        <select
          id="contact-division"
          name="subject"
          className="ea-select"
          value={division}
          onChange={(e) => setDivision(e.target.value)}
        >
          {DIVISIONS.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div className="ea-form-group">
        <label className="ea-form-label" htmlFor="contact-message">
          Inquiry Details *
        </label>
        <textarea
          id="contact-message"
          name="body"
          rows={4}
          required
          placeholder="Outline your scope, destination, or partnership requirements..."
          className="ea-textarea"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "0.55rem",
            padding: "0.85rem 1rem",
            borderRadius: "10px",
            backgroundColor: "rgba(239, 68, 68, 0.14)",
            border: "1px solid rgba(239, 68, 68, 0.4)",
            color: "#FCA5A5",
            fontSize: "0.8125rem",
            lineHeight: 1.5,
          }}
        >
          <AlertCircle size={16} style={{ flexShrink: 0, marginTop: "0.1rem" }} />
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
            gap: "0.55rem",
            padding: "0.85rem 1rem",
            borderRadius: "10px",
            backgroundColor: "rgba(7, 135, 154, 0.18)",
            border: "1px solid rgba(12, 165, 189, 0.45)",
            color: "#E0F7FA",
            fontSize: "0.8125rem",
            lineHeight: 1.5,
          }}
        >
          <CheckCircle2 size={16} style={{ color: "var(--brand-teal-light)", flexShrink: 0, marginTop: "0.1rem" }} />
          <span>{successMessage}</span>
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={isSubmitting}
        className="ea-w-full ea-justify-center"
      >
        {isSubmitting ? "Sending Corporate Inquiry..." : "Transmit Corporate Inquiry"}
        <Send size={16} />
      </Button>
    </form>
  );
}
