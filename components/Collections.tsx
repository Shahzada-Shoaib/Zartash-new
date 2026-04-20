"use client";

import { motion, useReducedMotion } from "framer-motion";
import { getMotionValue } from "@/components/motion";

export default function Collections() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      className="px-4 py-[34px]"
      initial={getMotionValue(shouldReduceMotion, { opacity: 0, y: 20 }, { opacity: 1, y: 0 })}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: getMotionValue(shouldReduceMotion, 0.4, 0) }}
    >
      <motion.h2
        className="text-center align-middle uppercase"
        style={{
          fontFamily: "Bembo",
          fontWeight: 500,
          fontStyle: "normal",
          fontSize: "24px",
          lineHeight: "29px",
          letterSpacing: "1.2px",
          textTransform: "uppercase",
        }}
        initial={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: getMotionValue(shouldReduceMotion, 0.5, 0), delay: 0.1 }}
      >
        OUR COLLECTIONS
      </motion.h2>
    </motion.section>
  );
}
