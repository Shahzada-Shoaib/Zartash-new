"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import HeroActionButton from "@/components/HeroActionButton";
import { fadeUpVariant, getMotionValue } from "@/components/motion";

export default function HeroVideo() {
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let idleId: number | undefined;

    const loadVideo = () => setShouldLoadVideo(true);

    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(loadVideo, { timeout: 1500 });
    } else {
      timeoutId = setTimeout(loadVideo, 800);
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (idleId && typeof window !== "undefined" && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
    };
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!shouldLoadVideo) return;
    videoRef.current?.play().catch(() => {});
  }, [shouldLoadVideo]);

  return (
    <section
      aria-label="Hero video"
      className="relative h-[100svh] w-full overflow-hidden bg-zinc-50 sm:h-[clamp(360px,64vw,1231px)]"
    >
      <Image
        src="/home-page/signature.avif"
        alt="Zartash signature collection"
        fill
        preload
        quality={70}
        className={`object-cover transition-opacity duration-500 ${videoReady ? "opacity-0" : "opacity-100"}`}
        sizes="100vw"
      />
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        src={shouldLoadVideo ? "/hero-video.mp4" : undefined}
        poster="/home-page/signature.avif"
        preload={shouldLoadVideo ? "metadata" : "none"}
        autoPlay
        muted
        loop
        playsInline
        onCanPlay={() => setVideoReady(true)}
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
          {/* <motion.p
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
          </motion.p> */}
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
