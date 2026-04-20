"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import HeroActionButton from "@/components/HeroActionButton";
import { fadeUpVariant, getMotionValue } from "@/components/motion";

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section
      aria-label="Hero video"
      className="relative h-[clamp(360px,64vw,1231px)] w-full overflow-hidden bg-black"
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
          <HeroActionButton text="Explore" />
        </motion.div>
      </motion.div>

      <div className="absolute bottom-4 left-4 z-10 flex items-center gap-3">
        <button
          type="button"
          aria-label={isPlaying ? "Pause video" : "Play video"}
          onClick={togglePlay}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition hover:bg-black/75"
        >
          {isPlaying ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-current"
            >
              <path d="M7 5h4v14H7V5Zm6 0h4v14h-4V5Z" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-current"
            >
              <path d="M8 5v14l11-7L8 5Z" />
            </svg>
          )}
        </button>

        <button
          type="button"
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          onClick={toggleMute}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition hover:bg-black/75"
        >
          {isMuted ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-current"
            >
              <path d="M14 5.23v2.06a5.002 5.002 0 0 1 0 9.42v2.06A7.002 7.002 0 0 0 14 5.23ZM3 10v4h4l5 5V5L7 10H3Zm13.59 2L19 14.41 20.41 13 18 10.59 20.41 8.17 19 6.76 16.59 9.17 14.17 6.76 12.76 8.17l2.41 2.42-2.41 2.41 1.41 1.41L16.59 12Z" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-current"
            >
              <path d="M3 10v4h4l5 5V5L7 10H3Zm13.5 2a4.5 4.5 0 0 0-2.5-4.03v8.06A4.5 4.5 0 0 0 16.5 12Zm-2.5-9.77v2.06a9 9 0 0 1 0 15.42v2.06a11 11 0 0 0 0-19.54Z" />
            </svg>
          )}
        </button>
      </div>
    </section>
  );
}
