import { getGsap } from "./scroll";
import { isPrefersReducedMotion } from "./reduced-motion";

/**
 * Initializes hero entry animation using GSAP
 */
export async function animateHeroEntrance(containerSelector: string) {
  if (typeof window === "undefined" || isPrefersReducedMotion()) return;

  const gsapData = await getGsap();
  if (!gsapData) return;
  const { gsap } = gsapData;

  const container = document.querySelector(containerSelector);
  if (!container) return;

  const elements = container.querySelectorAll("[data-hero-animate]");
  if (!elements.length) return;

  gsap.fromTo(
    elements,
    {
      opacity: 0,
      y: 28,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
    }
  );
}
