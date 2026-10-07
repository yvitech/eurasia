"use client";

import React, { forwardRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glass" | "gold";
  size?: "sm" | "md" | "lg";
  href?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      href,
      icon,
      iconPosition = "right",
      className,
      children,
      ...props
    },
    ref
  ) => {
    const content = (
      <>
        {icon && iconPosition === "left" && (
          <span style={{ display: "inline-flex", transition: "transform 200ms ease" }}>
            {icon}
          </span>
        )}
        <span style={{ letterSpacing: "0.02em" }}>{children}</span>
        {icon && iconPosition === "right" && (
          <span style={{ display: "inline-flex", transition: "transform 200ms ease" }}>
            {icon}
          </span>
        )}
      </>
    );

    const mergedClassName = cn(
      "ea-btn",
      `ea-btn--${variant}`,
      `ea-btn--${size}`,
      className
    );

    if (href) {
      return (
        <Link
          href={href}
          className={mergedClassName}
          ref={ref as React.Ref<HTMLAnchorElement>}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={mergedClassName}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";
