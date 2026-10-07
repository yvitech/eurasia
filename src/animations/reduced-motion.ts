/**
 * Accessibility utility to detect prefers-reduced-motion
 */

export function isPrefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const REDUCED_MOTION_TRANSITION = {
  duration: 0.01,
  ease: "linear",
};
