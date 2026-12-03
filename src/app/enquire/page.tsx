import { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { PageTransition } from "@/components/animation/PageTransition";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { HEROES_DATA } from "@/data/heroes";
import { COMPANY_DATA } from "@/data/company";
import { Send, ShieldCheck } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Enquire Now",
  description:
    "Submit a direct enquiry to Euro Asia Group across Travel DMC, Education, or Healthcare verticals.",
  path: "/enquire/",
});

export default function EnquirePage() {
  return (
    <PageTransition>
      {/* 1. Cinematic Hero */}
      <CinematicHero {...HEROES_DATA.enquire} />

      {/* 2. Structured Corporate Enquiry Form */}
      <Section id="enquiry-content" spacing="spacious" theme="dark" className="pt-20 pb-24">
        <PageContainer size="narrow">
          <div className="ea-form-card">
            <form
              action={`mailto:${COMPANY_DATA.contact.email}`}
              method="GET"
              style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
            >
              {/* Row 1: 2 Columns on Desktop */}
              <div className="ea-form-grid ea-form-grid--2col">
                <div className="ea-form-group">
                  <label className="ea-form-label">
                    Contact Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your Full Name"
                    className="ea-input"
                  />
                </div>
                <div className="ea-form-group">
                  <label className="ea-form-label">
                    Organization / Company
                  </label>
                  <input
                    type="text"
                    name="organization"
                    required
                    placeholder="Company Name"
                    className="ea-input"
                  />
                </div>
              </div>

              {/* Row 2: 2 Columns on Desktop */}
              <div className="ea-form-grid ea-form-grid--2col">
                <div className="ea-form-group">
                  <label className="ea-form-label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="name@company.com"
                    className="ea-input"
                  />
                </div>
                <div className="ea-form-group">
                  <label className="ea-form-label">
                    Primary Vertical
                  </label>
                  <select
                    name="vertical"
                    className="ea-select"
                  >
                    <option value="Travel & Tourism DMC">
                      Travel &amp; Tourism (Euro Asia Travel &amp; Events DMC)
                    </option>
                    <option value="Education Division">Education Division</option>
                    <option value="Healthcare Division">Healthcare Division</option>
                    <option value="Charter Flights">Charter Flights</option>
                    <option value="Executive Partnerships">Executive Partnerships</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Textarea */}
              <div className="ea-form-group">
                <label className="ea-form-label">
                  Scope & Requirements
                </label>
                <textarea
                  name="body"
                  rows={5}
                  required
                  placeholder="Please specify estimated dates, participant counts, destination, or institutional scope..."
                  className="ea-textarea"
                />
              </div>

              <div style={{ paddingTop: "0.5rem" }}>
                <Button type="submit" variant="gold" size="lg" className="ea-w-full ea-justify-center">
                  Transmit Corporate Enquiry <Send size={16} />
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
          </div>
        </PageContainer>
      </Section>
    </PageTransition>
  );
}
