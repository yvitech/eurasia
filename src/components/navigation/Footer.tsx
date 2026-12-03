"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FOOTER_LINKS, PRIMARY_CTA } from "@/data/navigation";
import { COMPANY_DATA } from "@/data/company";
import { Button } from "@/components/ui/Button";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="ea-footer">
      <div className="ea-container">
        {/* Main 4-Column Grid */}
        <div className="ea-footer-grid">
          {/* Column 1: Brand & Overview (Span ~2.2fr) */}
          <div className="ea-footer-col">
            <Link
              href="/"
              className="ea-brand-lockup"
              style={{ marginBottom: "1.25rem" }}
              aria-label="Euro Asia Group"
            >
              <Image
                src="/logo.png"
                alt="Euro Asia Group"
                width={842}
                height={442}
                className="ea-brand-logo"
              />
            </Link>

            <p
              style={{
                fontSize: "0.875rem",
                color: "rgba(255, 255, 255, 0.7)",
                maxWidth: "340px",
                lineHeight: "1.6",
                marginBottom: "1.5rem",
              }}
            >
              Connecting people, opportunities, and international experiences across
              Travel & Tourism, Education, Healthcare, and Charter Flights.
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
                fontSize: "0.8125rem",
                color: "rgba(255, 255, 255, 0.6)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Mail size={14} style={{ color: "var(--brand-teal-light)", flexShrink: 0 }} />
                <a
                  href={`mailto:${COMPANY_DATA.contact.email}`}
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  {COMPANY_DATA.contact.email}
                </a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Phone size={14} style={{ color: "var(--brand-teal-light)", flexShrink: 0 }} />
                <a
                  href={`tel:${COMPANY_DATA.contact.phone.replace(/\s+/g, "")}`}
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  {COMPANY_DATA.contact.phone}
                </a>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                <MapPin
                  size={14}
                  style={{ color: "var(--brand-teal-light)", flexShrink: 0, marginTop: "0.2rem" }}
                />
                <span>{COMPANY_DATA.contact.address}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Business Verticals */}
          <div className="ea-footer-col">
            <h4 className="ea-footer-heading">
              Business Verticals
            </h4>
            <ul className="ea-footer-links">
              {FOOTER_LINKS.verticals.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="ea-footer-link">
                    <span>{link.label}</span>
                    <ArrowUpRight size={13} style={{ color: "var(--brand-teal-light)" }} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Corporate Group */}
          <div className="ea-footer-col">
            <h4 className="ea-footer-heading">
              Company
            </h4>
            <ul className="ea-footer-links">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="ea-footer-link">
                    <span>{link.label}</span>
                    <ArrowUpRight size={13} style={{ color: "var(--brand-teal-light)" }} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quick Engagement / CTA */}
          <div className="ea-footer-col">
            <h4 className="ea-footer-heading">
              Connect
            </h4>
            <p
              style={{
                fontSize: "0.8125rem",
                color: "rgba(255, 255, 255, 0.65)",
                lineHeight: "1.55",
                marginBottom: "1.25rem",
              }}
            >
              Direct corporate inquiries, destination briefs, and institutional collaborations.
            </p>
            <div>
              <Button href={PRIMARY_CTA.href} variant="gold" size="sm">
                {PRIMARY_CTA.label}
              </Button>
            </div>
          </div>
        </div>

        {/* Subfooter */}
        <div className="ea-subfooter">
          <div>
            © {currentYear} {COMPANY_DATA.legalName}. All rights reserved. 100% Static Architecture.
          </div>

          <div style={{ display: "flex", gap: "1.5rem" }}>
            {FOOTER_LINKS.legal.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                style={{ color: "rgba(255, 255, 255, 0.5)", textDecoration: "none" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
