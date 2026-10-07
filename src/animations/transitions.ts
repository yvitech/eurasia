import type { Variants } from "framer-motion";
import { EASINGS } from "./reveal";

export const pageTransitionVariants: Variants = {
  initial: {
    opacity: 0,
    y: 12,
    filter: "blur(6px)",
  },
  enter: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.45,
      ease: EASINGS.smooth,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    filter: "blur(4px)",
    transition: {
      duration: 0.3,
      ease: EASINGS.editorial,
    },
  },
};
