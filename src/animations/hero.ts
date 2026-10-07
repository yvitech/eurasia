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
      y: 40,
      filter: "blur(8px)",
    },
    {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 1.1,
      stagger: 0.15,
      ease: "power3.out",
    }
  );
}
