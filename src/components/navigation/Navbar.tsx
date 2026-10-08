"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { MAIN_NAVIGATION, PRIMARY_CTA } from "@/data/navigation";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MegaMenu } from "./MegaMenu";
import { MobileNav } from "./MobileNav";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMenuMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setMegaMenuOpen(true);
  };

  const handleMenuMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 250);
  };

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMegaMenuOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  return (
    <>
      {megaMenuOpen && (
        <div
          className="ea-mega-backdrop"
          onClick={() => setMegaMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <header
        className={cn(
          "ea-navbar",
          isScrolled && "ea-navbar--scrolled"
        )}
      >
        <div className="ea-container">
          <div className="ea-navbar__inner">
            {/* 1. Left: Official Brand Lockup */}
            <Link
              href="/"
              className="ea-brand-lockup"
              aria-label="Euro Asia Group"
              onClick={() => {
                setMegaMenuOpen(false);
                setMobileMenuOpen(false);
              }}
            >
              <Image
                src="/logo.png"
                alt="Euro Asia Group"
                width={842}
                height={442}
                priority
                className="ea-brand-logo"
              />
            </Link>

            {/* 2. Center/Right: Desktop Navigation Menu (STRICT DESKTOP ONLY) */}
            <nav
              className="ea-nav-menu ea-desktop-only"
              aria-label="Main Navigation"
            >
              {MAIN_NAVIGATION.map((item) => {
                const hasDropdown = !!item.children;
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href);

                if (hasDropdown) {
                  return (
                    <div
                      key={item.href}
                      className="ea-nav-item"
                      onMouseEnter={handleMenuMouseEnter}
                      onMouseLeave={handleMenuMouseLeave}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (closeTimeoutRef.current) {
                            clearTimeout(closeTimeoutRef.current);
                            closeTimeoutRef.current = null;
                          }
                          setMegaMenuOpen((prev) => !prev);
                        }}
                        aria-expanded={megaMenuOpen}
                        className={cn(
                          "ea-nav-link",
                          (isActive || megaMenuOpen) && "ea-nav-link--active"
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          size={14}
                          className={cn(
                            "transition-transform duration-200",
                            megaMenuOpen && "rotate-180"
                          )}
                        />
                      </button>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMegaMenuOpen(false)}
                    className={cn(
                      "ea-nav-link",
                      isActive && "ea-nav-link--active"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* 3. Far Right: Primary CTA (Desktop Only) */}
            <div className="ea-desktop-only">
              <MagneticButton
                href={PRIMARY_CTA.href}
                variant="gold"
                size="sm"
              >
                {PRIMARY_CTA.label}
              </MagneticButton>
            </div>

            {/* 4. Mobile Hamburger Button (STRICT MOBILE ONLY) */}
            <div className="ea-mobile-only">
              <button
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open mobile navigation menu"
                className="ea-nav-mobile-toggle"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>

        {/* 5. Mega Menu: Positioned directly below navbar, matching the navbar width */}
        <MegaMenu
          isOpen={megaMenuOpen}
          onClose={() => setMegaMenuOpen(false)}
          onMouseEnter={handleMenuMouseEnter}
          onMouseLeave={handleMenuMouseLeave}
        />
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
