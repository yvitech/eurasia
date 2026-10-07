import type { Variants } from "framer-motion";

export const EASINGS = {
  smooth: [0.16, 1, 0.3, 1] as const,
  gentle: [0.25, 0.1, 0.25, 1] as const,
  editorial: [0.65, 0, 0.35, 1] as const,
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (custom = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.6,
      delay: custom,
      ease: EASINGS.smooth,
    },
  }),
};

export const slideUpVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: custom,
      ease: EASINGS.smooth,
    },
  }),
};

export const slideLeftVariants: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: (custom = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.65,
      delay: custom,
      ease: EASINGS.smooth,
    },
  }),
};

export const slideRightVariants: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: (custom = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.65,
      delay: custom,
      ease: EASINGS.smooth,
    },
  }),
};

export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (custom = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.55,
      delay: custom,
      ease: EASINGS.smooth,
    },
  }),
};

export const blurRevealVariants: Variants = {
  hidden: { opacity: 0, filter: "blur(10px)", y: 20 },
  visible: (custom = 0) => ({
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: {
      duration: 0.75,
      delay: custom,
      ease: EASINGS.smooth,
    },
  }),
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASINGS.smooth,
    },
  },
};
