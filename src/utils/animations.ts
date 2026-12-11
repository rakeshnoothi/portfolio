import type { Variants } from "motion/react";

export const fadeUpLine: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

export const cursorBlink: Variants = {
  animate: { opacity: [1, 0.25, 1], transition: { duration: 1.1, repeat: Infinity } },
};
