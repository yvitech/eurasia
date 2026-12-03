import { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { PageTransition } from "@/components/animation/PageTransition";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { HEROES_DATA } from "@/data/heroes";
import { COMPANY_DATA } from "@/data/company";
import { REGIONAL_HUBS } from "@/data/locations";
import { Mail, Phone, MapPin, Building2 } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Euro Asia Group corporate headquarters and regional destination desks.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <PageTransition>
      {/* 1. Cinematic Hero */}
      <CinematicHero {...HEROES_DATA.contact} />

      {/* 2. Direct Corporate Engagement Content */}
      <Section id="contact-content" spacing="spacious" theme="dark">
        <PageContainer>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "2.5rem",
              alignItems: "start",
            }}
          >
            {/* Direct Contact Cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div className="ea-glass-card ea-glass-card--dark" style={{ padding: "2rem" }}>
                <h3 className="text-h3" style={{ color: "#FFFFFF", marginBottom: "1.5rem" }}>
                  Corporate Desks
                </h3>

                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                    <div
                      style={{
                        padding: "0.75rem",
                        borderRadius: "12px",
                        backgroundColor: "rgba(7, 135, 154, 0.2)",
                        color: "var(--brand-teal-light)",
                        flexShrink: 0,
                      }}
                    >
                      <Mail size={20} />
                    </div>
                    <div>
                      <span
                        style={{
                          fontSize: "0.6875rem",
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                          color: "rgba(255, 255, 255, 0.5)",
                          fontWeight: 700,
                          display: "block",
                          marginBottom: "0.25rem",
                        }}
                      >
                        Email Inquiries
                      </span>
                      <a
                        href={`mailto:${COMPANY_DATA.contact.email}`}
                        style={{
                          color: "#FFFFFF",
                          fontFamily: "var(--font-display)",
                          fontWeight: 600,
                          fontSize: "1rem",
                          textDecoration: "none",
                        }}
                      >
                        {COMPANY_DATA.contact.email}
                      </a>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                    <div
                      style={{
                        padding: "0.75rem",
                        borderRadius: "12px",
                        backgroundColor: "rgba(245, 166, 35, 0.2)",
                        color: "var(--brand-gold)",
                        flexShrink: 0,
                      }}
                    >
                      <Phone size={20} />
                    </div>
                    <div>
                      <span
                        style={{
                          fontSize: "0.6875rem",
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                          color: "rgba(255, 255, 255, 0.5)",
                          fontWeight: 700,
                          display: "block",
                          marginBottom: "0.25rem",
                        }}
                      >
                        Telephone
                      </span>
                      <a
                        href={`tel:${COMPANY_DATA.contact.phone.replace(/\s+/g, "")}`}
                        style={{
                          color: "#FFFFFF",
                          fontFamily: "var(--font-display)",
                          fontWeight: 600,
                          fontSize: "1rem",
                          textDecoration: "none",
                        }}
                      >
                        {COMPANY_DATA.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                    <div
                      style={{
                        padding: "0.75rem",
                        borderRadius: "12px",
                        backgroundColor: "rgba(7, 135, 154, 0.2)",
                        color: "var(--brand-teal-light)",
                        flexShrink: 0,
                      }}
                    >
                      <MapPin size={20} />
                    </div>
                    <div>
                      <span
                        style={{
                          fontSize: "0.6875rem",
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                          color: "rgba(255, 255, 255, 0.5)",
                          fontWeight: 700,
                          display: "block",
                          marginBottom: "0.25rem",
                        }}
                      >
                        Head Office
                      </span>
                      <div
                        style={{
                          color: "#FFFFFF",
                          fontFamily: "var(--font-display)",
                          fontWeight: 600,
                          fontSize: "0.9375rem",
                          lineHeight: 1.5,
                        }}
                      >
                        Euro Asia Travel &amp; Events DMC
                        <br />
                        <span style={{ fontWeight: 400, color: "rgba(255, 255, 255, 0.8)" }}>
                          {COMPANY_DATA.contact.address}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    marginTop: "2rem",
                    paddingTop: "1.5rem",
                    borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                    fontSize: "0.8125rem",
                    color: "rgba(255, 255, 255, 0.6)",
                    lineHeight: "1.6",
                  }}
                >
                  {COMPANY_DATA.contact.inquiryNotice}
                </div>
              </div>

              {/* Operating Representations */}
              <div className="ea-glass-card ea-glass-card--accent" style={{ padding: "1.75rem" }}>
                <h4
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    fontSize: "0.9375rem",
                    marginBottom: "1rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <Building2 size={16} /> Regional Representations
                </h4>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "0.75rem",
                    fontSize: "0.8125rem",
                    color: "rgba(255, 255, 255, 0.85)",
                  }}
                >
                  {REGIONAL_HUBS.map((h) => (
                    <div key={h.city} style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                      <MapPin size={13} style={{ color: "var(--brand-teal-light)" }} />
                      <span>{h.city}, {h.country}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Corporate Inquiry Interface */}
            <div className="ea-form-card">
              <h3 className="text-h3" style={{ color: "#FFFFFF", marginBottom: "0.5rem" }}>
                Send a Direct Message
              </h3>
              <p style={{ fontSize: "0.8125rem", color: "rgba(255, 255, 255, 0.6)", marginBottom: "2rem" }}>
                Submit your enquiry directly to our corporate coordination desk.
              </p>

              <ContactForm />
            </div>
          </div>
        </PageContainer>
      </Section>
    </PageTransition>
  );
}
