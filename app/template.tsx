"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { durations, easeOutCubic, getMotionValue } from "@/components/motion";

type TemplateProps = {
  children: ReactNode;
};

export default function Template({ children }: TemplateProps) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={getMotionValue(shouldReduceMotion, { opacity: 0, y: 10 }, { opacity: 1, y: 0 })}
        animate={{ opacity: 1, y: 0 }}
        exit={getMotionValue(shouldReduceMotion, { opacity: 0, y: -8 }, { opacity: 1, y: 0 })}
        transition={{
          duration: getMotionValue(shouldReduceMotion, durations.base, 0),
          ease: easeOutCubic,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
