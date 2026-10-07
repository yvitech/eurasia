/**
 * GSAP ScrollTrigger Integration Foundation
 * Safely registers plugins in browser context
 */

let gsapInstance: typeof import("gsap").gsap | null = null;
let scrollTriggerInstance: unknown = null;

export async function getGsap() {
  if (typeof window === "undefined") return null;

  if (!gsapInstance) {
    const gsapModule = await import("gsap");
    const scrollTriggerModule = await import("gsap/ScrollTrigger");

    gsapInstance = gsapModule.gsap;
    scrollTriggerInstance = scrollTriggerModule.ScrollTrigger;

    gsapInstance.registerPlugin(scrollTriggerInstance as object);
  }

  return {
    gsap: gsapInstance,
    ScrollTrigger: scrollTriggerInstance,
  };
}
