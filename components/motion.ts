"use client";

import type { Transition, Variants } from "framer-motion";

export const easeOutCubic: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const durations = {
  fast: 0.25,
  base: 0.4,
  slow: 0.6,
} as const;

export const baseTransition: Transition = {
  duration: durations.base,
  ease: easeOutCubic,
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: baseTransition,
  },
};

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: baseTransition,
  },
};

export const softScaleVariant: Variants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: {
      duration: durations.fast,
      ease: easeOutCubic,
    },
  },
};

export const overlayVariant: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: durations.base },
  },
  exit: {
    opacity: 0,
    transition: { duration: durations.fast },
  },
};

export const staggerContainerVariant: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export function getMotionValue<T>(shouldReduceMotion: boolean | null, animated: T, reduced: T): T {
  return shouldReduceMotion ? reduced : animated;
}
