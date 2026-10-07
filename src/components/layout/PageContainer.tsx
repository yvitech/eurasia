import React from "react";
import { cn } from "@/lib/utils";

export interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "default" | "narrow" | "wide" | "full";
  className?: string;
  children: React.ReactNode;
}

export function PageContainer({
  size = "default",
  className,
  children,
  ...props
}: PageContainerProps) {
  const sizeClasses = {
    narrow: "max-w-5xl",
    default: "ea-container", // uses --container-max-width (1360px)
    wide: "max-w-[1520px]",
    full: "max-w-none px-0",
  };

  return (
    <div
      className={cn(
        "w-full mx-auto",
        sizeClasses[size],
        size !== "full" && "ea-container-pad",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
