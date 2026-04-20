"use client";

import { motion, useReducedMotion } from "framer-motion";
import { getMotionValue } from "@/components/motion";

export default function FooterCoutureBanner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      className="bg-white px-4 py-[clamp(6rem,15.67vw,18.75rem)] text-black sm:px-8 lg:px-12"
      initial={getMotionValue(shouldReduceMotion, { opacity: 0, y: 24 }, { opacity: 1, y: 0 })}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: getMotionValue(shouldReduceMotion, 0.5, 0) }}
    >
      <motion.p
        className="mx-auto flex  items-center justify-center text-balance text-center uppercase"
        style={{
          fontFamily: "Bembo",
          fontWeight: 500,
          fontStyle: "normal",
          fontSize: "clamp(0.95rem, 0.95vw + 0.4rem, 1.5rem)",
          lineHeight: 1.208,
          letterSpacing: "1px",
        }}
        initial={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: getMotionValue(shouldReduceMotion, 0.5, 0), delay: 0.08 }}
      >
        &quot;Zartash Couture where every collection converges <br /> into timeless elegance,
        crafted for those who wear <br /> luxury as a language&quot;
      </motion.p>
    </motion.section>
  );
}
