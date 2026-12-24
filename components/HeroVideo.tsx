"use client";

import { useEffect, useRef } from "react";
import HeroActionButton from "@/components/HeroActionButton";

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlaybackPreference = () => {
      if (mq.matches) {
        videoRef.current?.pause();
        return;
      }

      videoRef.current?.play().catch(() => {});
    };

    syncPlaybackPreference();
    mq.addEventListener("change", syncPlaybackPreference);
    return () => mq.removeEventListener("change", syncPlaybackPreference);
  }, []);

  return (
    <section
      aria-label="Hero video"
      className="relative h-screen w-full overflow-hidden bg-black sm:h-[clamp(360px,64vw,1231px)]"
    >
      <video
        ref={videoRef}
        className="relative z-0 h-full w-full object-cover object-[50%_30%] sm:object-center"
        preload="auto"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source
          src="/hero-video-mob.mp4"
          type="video/mp4"
          media="(max-width: 639px)"
        />
        <source
          src="/hero-video.mp4"
          type="video/mp4"
          media="(min-width: 640px)"
        />
        Your browser does not support the video tag.
      </video>

      <div className="absolute bottom-6 left-1/2 z-20 flex w-full max-w-full -translate-x-1/2 flex-col items-center gap-4 px-4 sm:px-6">
        <div className="flex w-full min-w-0 flex-col items-center justify-center gap-4">
          <HeroActionButton text="About us" href="/about" />
        </div>
      </div>
    </section>
  );
}
