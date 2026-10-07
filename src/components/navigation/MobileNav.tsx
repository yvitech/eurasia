"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion, type Variants } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { MAIN_NAVIGATION, PRIMARY_CTA } from "@/data/navigation";
import { Button } from "@/components/ui/Button";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const shouldReduceMotion = useReducedMotion();

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const menuVariants: Variants = {
    closed: {
      opacity: 0,
      y: "-100%",
      transition: { duration: shouldReduceMotion ? 0.01 : 0.35, ease: [0.65, 0, 0.35, 1] as const },
    },
    open: {
      opacity: 1,
      y: "0%",
      transition: { duration: shouldReduceMotion ? 0.01 : 0.45, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const itemVariants: Variants = {
    closed: { opacity: 0, x: -20 },
    open: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: shouldReduceMotion ? 0 : 0.06 * i + 0.1,
        duration: shouldReduceMotion ? 0.01 : 0.35,
      },
    }),
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial="closed"
          animate="open"
          exit="closed"
          variants={menuVariants}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            backgroundColor: "rgba(5, 8, 22, 0.98)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "1.5rem",
            overflowY: "auto",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              paddingBottom: "1.25rem",
            }}
          >
            <Link
              href="/"
              onClick={onClose}
              className="ea-brand-lockup"
              aria-label="Euro Asia Group"
            >
              <Image
                src="/logo.png"
                alt="Euro Asia Group"
                width={294}
                height={115}
                priority
                className="ea-brand-logo"
              />
            </Link>

            <button
              onClick={onClose}
              aria-label="Close navigation menu"
              className="ea-nav-mobile-toggle"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Items */}
          <nav
            style={{
              margin: "2rem 0",
              display: "flex",
              flexDirection: "column",
              gap: "1.25rem",
            }}
          >
            {MAIN_NAVIGATION.map((item, idx) => {
              return (
                <motion.div
                  key={item.href}
                  custom={idx}
                  variants={itemVariants}
                  initial="closed"
                  animate="open"
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontSize: "1.65rem",
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "rgba(255, 255, 255, 0.9)",
                      textDecoration: "none",
                      padding: "0.25rem 0",
                    }}
                  >
                    <span>{item.label}</span>
                    <ArrowRight size={20} style={{ color: "var(--brand-teal-light)" }} />
                  </Link>

                  {item.children && (
                    <div
                      style={{
                        paddingLeft: "1rem",
                        marginTop: "0.5rem",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.5rem",
                        borderLeft: "1px solid rgba(255, 255, 255, 0.15)",
                      }}
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={onClose}
                          style={{
                            fontSize: "0.875rem",
                            fontFamily: "var(--font-display)",
                            color: "rgba(255, 255, 255, 0.65)",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            textDecoration: "none",
                            padding: "0.25rem 0",
                          }}
                        >
                          <span
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: "50%",
                              backgroundColor: "var(--brand-teal)",
                            }}
                          />
                          <span>{child.label}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </nav>

          {/* CTA & Footer */}
          <div
            style={{
              paddingTop: "1.5rem",
              borderTop: "1px solid rgba(255, 255, 255, 0.1)",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            <Button
              href={PRIMARY_CTA.href}
              variant="gold"
              size="lg"
              className="ea-w-full ea-justify-center"
              onClick={onClose}
            >
              {PRIMARY_CTA.label}
            </Button>

            <div
              style={{
                textAlign: "center",
                fontSize: "0.75rem",
                color: "rgba(255, 255, 255, 0.4)",
                fontFamily: "var(--font-display)",
              }}
            >
              © {new Date().getFullYear()} Euro Asia Group. All rights reserved.
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
