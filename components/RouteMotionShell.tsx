"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { easeOutCubic, getMotionValue } from "@/components/motion";

type RouteMotionShellProps = {
  children: ReactNode;
};

export default function RouteMotionShell({ children }: RouteMotionShellProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const initial = getMotionValue(reduceMotion, { opacity: 0, y: 10 }, { opacity: 0 });
  const animate = { opacity: 1, y: 0 };
  const exit = getMotionValue(reduceMotion, { opacity: 0, y: 0 }, { opacity: 0 });

  const transition = getMotionValue(
    reduceMotion,
    { duration: 0.32, ease: easeOutCubic },
    { duration: 0.12, ease: easeOutCubic },
  );

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={pathname}
        initial={initial}
        animate={animate}
        exit={exit}
        transition={transition}
        className="flex min-h-0 min-w-0 flex-1 flex-col"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
