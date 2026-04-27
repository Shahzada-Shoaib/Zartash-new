"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import HeroActionButton from "@/components/HeroActionButton";
import { fadeUpVariant, getMotionValue } from "@/components/motion";

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Hero video"
      className="relative h-[100svh] w-full overflow-hidden bg-black sm:h-[clamp(360px,64vw,1231px)]"
    >
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        src="/Zartash%20New%20Banner.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        className="absolute bottom-6 left-1/2 z-20 flex w-full max-w-full -translate-x-1/2 flex-col items-center gap-4 px-4 opacity-100 sm:px-6"
      >
        <motion.div
          className="pointer-events-none flex w-full min-w-0 items-center justify-center"
          initial={getMotionValue(shouldReduceMotion, { opacity: 0, y: 20 }, { opacity: 1, y: 0 })}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: getMotionValue(shouldReduceMotion, 0.45, 0) }}
        >
          <motion.p
            className="whitespace-nowrap text-center uppercase text-white"
            style={{
              fontFamily: "Bembo Std",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: "clamp(0.75rem, 3vw + 0.42rem, 2.5rem)",
              lineHeight: 0.9,
              letterSpacing: "0",
            }}
            initial={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: getMotionValue(shouldReduceMotion, 0.5, 0), delay: 0.1 }}
          >
            NEW | BRiDAL DRESSES
          </motion.p>
        </motion.div>
        <motion.div
          initial={getMotionValue(shouldReduceMotion, { opacity: 0, y: 12 }, { opacity: 1, y: 0 })}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: getMotionValue(shouldReduceMotion, 0.35, 0), delay: 0.15 }}
        >
          <HeroActionButton text="About us" href="/about" />
        </motion.div>
      </motion.div>

    </section>
  );
}
