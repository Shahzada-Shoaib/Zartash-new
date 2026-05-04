"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { durations, easeOutCubic, getMotionValue } from "@/components/motion";
import { shouldUseMarketingSiteChrome } from "@/lib/site-chrome";

type TemplateProps = {
  children: ReactNode;
};

export default function Template({ children }: TemplateProps) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  if (!shouldUseMarketingSiteChrome(pathname)) {
    return <>{children}</>;
  }

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={pathname}
        initial={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
        animate={{ opacity: 1 }}
        exit={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
        transition={{
          duration: getMotionValue(shouldReduceMotion, durations.fast, 0),
          ease: easeOutCubic,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
