import React from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: "section" | "div" | "article";
  theme?: "dark" | "light" | "deepNavy" | "gradient" | "glass";
  spacing?: "none" | "compact" | "default" | "spacious" | "fullHeight";
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export function Section({
  as: Component = "section",
  theme = "dark",
  spacing = "default",
  id,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <Component
      id={id}
      className={cn(
        "ea-section relative w-full overflow-hidden",
        `ea-section--${theme}`,
        `ea-section-spacing--${spacing}`,
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
