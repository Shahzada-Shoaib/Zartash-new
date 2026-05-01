"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import HeroActionButton from "@/components/HeroActionButton";

const HERO_VIDEO_POSTER = "/home-page/video-thumbnail.webp";

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const enableVideo = () => {
      if (!cancelled) setShouldLoadVideo(true);
    };

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const fallbackMs = 2500;
    const timeoutId = window.setTimeout(enableVideo, fallbackMs);

    window.addEventListener("load", enableVideo, { once: true });

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      window.removeEventListener("load", enableVideo);
    };
  }, []);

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
        src={HERO_VIDEO_POSTER}
        alt="Zartash couture hero"
        fill
        preload
        quality={70}
        aria-hidden={videoReady}
        className={`object-cover transition-opacity duration-500 ${videoReady ? "opacity-0" : "opacity-100"}`}
        sizes="100vw"
      />
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        src={shouldLoadVideo ? "/hero-video.mp4" : undefined}
        poster={HERO_VIDEO_POSTER}
        preload={shouldLoadVideo ? "metadata" : "none"}
        fetchPriority="low"
        autoPlay
        muted
        loop
        playsInline
        onCanPlay={() => setVideoReady(true)}
      />

      <div className="absolute bottom-6 left-1/2 z-20 flex w-full max-w-full -translate-x-1/2 flex-col items-center gap-4 px-4 sm:px-6">
        <div className="hero-overlay-fade-up flex w-full min-w-0 flex-col items-center justify-center gap-4">
          <HeroActionButton text="About us" href="/about" />
        </div>
      </div>
    </section>
  );
}
