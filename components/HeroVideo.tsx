"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import HeroActionButton from "@/components/HeroActionButton";
import FullPageLoader from "@/components/FullPageLoader";

const HERO_VIDEO_POSTER = "/home-page/video-thumbnail.webp";

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean | null>(null);
  const [videoSrc, setVideoSrc] = useState<string>();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    queueMicrotask(() => setReducedMotion(mq.matches));
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion !== false) return undefined;
    queueMicrotask(() => setShouldLoadVideo(true));
    return undefined;
  }, [reducedMotion]);

  useEffect(() => {
    const src = window.innerWidth < 640
      ? "/hero-video-mob.mp4"
      : "/hero-video1.mp4";

    queueMicrotask(() => setVideoSrc(src));
  }, []);

  useEffect(() => {
    if (!shouldLoadVideo || !videoSrc) return;
    videoRef.current?.play().catch(() => {});
  }, [shouldLoadVideo, videoSrc]);

  const hideThumbnail = reducedMotion === false && videoReady;
  const showVideoLoader = reducedMotion !== true && !videoReady;

  return (
    <section
      aria-label="Hero video"
      className="relative h-screen w-full overflow-hidden bg-zinc-50 sm:h-[clamp(360px,64vw,1231px)]"
    >
      {!hideThumbnail && !showVideoLoader ? (
        <Image
          src={HERO_VIDEO_POSTER}
          alt="Zartash couture hero"
          fill
          priority
          quality={70}
          className="z-10 object-cover object-[50%_30%] sm:object-center"
          sizes="100vw"
        />
      ) : null}
      <video
        ref={videoRef}
        className="relative z-0 h-full w-full object-cover object-[50%_30%] sm:object-center"
        src={shouldLoadVideo ? videoSrc : undefined}
        preload={shouldLoadVideo ? "metadata" : "none"}
        autoPlay
        muted
        loop
        playsInline
        onCanPlay={() => {
          setVideoReady(true);
          videoRef.current?.play().catch(() => {});
        }}
        onError={() => {
          setVideoReady(true);
        }}
      >
        Your browser does not support the video tag.
      </video>
      {showVideoLoader ? <FullPageLoader /> : null}

      <div className="absolute bottom-6 left-1/2 z-20 flex w-full max-w-full -translate-x-1/2 flex-col items-center gap-4 px-4 sm:px-6">
        <div className="flex w-full min-w-0 flex-col items-center justify-center gap-4">
          <HeroActionButton text="About us" href="/about" />
        </div>
      </div>
    </section>
  );
}
