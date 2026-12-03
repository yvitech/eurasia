import React from "react";
import { PackageStatus } from "@/data/packages";
import { cn } from "@/lib/utils";

interface PackageStatusBadgeProps {
  status: PackageStatus;
  className?: string;
}

export function PackageStatusBadge({ status, className }: PackageStatusBadgeProps) {
  const statusClass =
    status === "Upcoming" || status === "Active"
      ? "ea-pkg-status--upcoming"
      : status === "Requires Confirmation"
        ? "ea-pkg-status--confirmation"
        : "ea-pkg-status--expired";

  return <span className={cn("ea-pkg-status", statusClass, className)}>{status}</span>;
}
