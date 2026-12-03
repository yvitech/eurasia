"use client";

import React, { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Send, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { isValidEmail, isValidPhone, submitWeb3Form } from "@/lib/web3forms";

const VERTICAL_OPTIONS = [
  {
    value: "Travel & Tourism (Euro Asia Travel & Events DMC)",
    label: "Travel & Tourism (Euro Asia Travel & Events DMC)",
  },
  { value: "Education Division", label: "Education Division" },
  { value: "Healthcare Division", label: "Healthcare Division" },
  { value: "Charter Flights", label: "Charter Flights" },
  { value: "Executive Partnerships", label: "Executive Partnerships" },
];

export function EnquireForm() {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [vertical, setVertical] = useState(VERTICAL_OPTIONS[0].value);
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
      setErrorMessage("Please fill in your name, email address, phone number, and requirements.");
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
        company: organization,
        enquiryType: vertical,
        subject: `New ${vertical} Enquiry – Euro Asia Group`,
        message,
        sourcePage: typeof window !== "undefined" ? window.location.pathname : "/enquire/",
        botcheck,
      });

      if (!result.ok) {
        setErrorMessage(result.message);
        return;
      }

      setSuccessMessage(result.message);
      setName("");
      setOrganization("");
      setEmail("");
      setPhone("");
      setVertical(VERTICAL_OPTIONS[0].value);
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
        <label htmlFor="enquire-botcheck">Leave blank</label>
        <input
          id="enquire-botcheck"
          type="text"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          value={botcheck}
          onChange={(e) => setBotcheck(e.target.value)}
        />
      </div>

      {/* Row 1: 2 Columns on Desktop */}
      <div className="ea-form-grid ea-form-grid--2col">
        <div className="ea-form-group">
          <label className="ea-form-label" htmlFor="enquire-name">
            Contact Name *
          </label>
          <input
            id="enquire-name"
            type="text"
            name="name"
            required
            placeholder="Your Full Name"
            className="ea-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="ea-form-group">
          <label className="ea-form-label" htmlFor="enquire-org">
            Organization / Company (Optional)
          </label>
          <input
            id="enquire-org"
            type="text"
            name="organization"
            placeholder="Company Name"
            className="ea-input"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
          />
        </div>
      </div>

      {/* Row 2: 2 Columns on Desktop */}
      <div className="ea-form-grid ea-form-grid--2col">
        <div className="ea-form-group">
          <label className="ea-form-label" htmlFor="enquire-email">
            Email Address *
          </label>
          <input
            id="enquire-email"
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
          <label className="ea-form-label" htmlFor="enquire-phone">
            Phone Number *
          </label>
          <input
            id="enquire-phone"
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

      {/* Row 3: Primary Vertical */}
      <div className="ea-form-group">
        <label className="ea-form-label" htmlFor="enquire-vertical">
          Primary Vertical
        </label>
        <select
          id="enquire-vertical"
          name="vertical"
          className="ea-select"
          value={vertical}
          onChange={(e) => setVertical(e.target.value)}
        >
          {VERTICAL_OPTIONS.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      {/* Row 4: Textarea */}
      <div className="ea-form-group">
        <label className="ea-form-label" htmlFor="enquire-body">
          Scope &amp; Requirements *
        </label>
        <textarea
          id="enquire-body"
          name="body"
          rows={5}
          required
          placeholder="Please specify estimated dates, participant counts, destination, or institutional scope..."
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

      <div style={{ paddingTop: "0.5rem" }}>
        <Button
          type="submit"
          variant="gold"
          size="lg"
          disabled={isSubmitting}
          className="ea-w-full ea-justify-center"
        >
          {isSubmitting ? "Sending Corporate Enquiry..." : "Transmit Corporate Enquiry"}
          <Send size={16} />
        </Button>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.5rem",
          fontSize: "0.75rem",
          color: "rgba(255, 255, 255, 0.5)",
          paddingTop: "0.5rem",
        }}
      >
        <ShieldCheck size={14} style={{ color: "var(--brand-teal-light)" }} />
        <span>100% confidential corporate communications. Direct dispatch.</span>
      </div>
    </form>
  );
}
