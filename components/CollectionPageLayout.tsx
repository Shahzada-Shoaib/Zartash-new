"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  easeOutCubic,
  fadeUpVariant,
  getMotionValue,
  staggerContainerVariant,
} from "@/components/motion";

type CollectionBanner = {
  title: string;
  imageSrc: string;
  href: string;
};

type CollectionPageLayoutProps = {
  /** Supports `as const` banner lists from route files. */
  banners: readonly CollectionBanner[];
};

const descriptionText =
  "Zartash Bridal and formal couture for occasions that call for presence";

const descriptionStyle = {
  fontFamily: "Bembo",
  fontWeight: 500,
  fontStyle: "normal",
  fontSize: "clamp(1rem, 1.25vw, 1.5rem)",
  lineHeight: "clamp(1.25rem, 1.52vw, 1.8125rem)",
  letterSpacing: "clamp(0.03rem, 0.063vw, 0.075rem)",
  textAlign: "center" as const,
  verticalAlign: "middle" as const,
  // textTransform: "uppercase" as const,
};

export default function CollectionPageLayout({ banners }: CollectionPageLayoutProps) {
  const shouldReduceMotion = useReducedMotion();
  const [imageLoadedByHref, setImageLoadedByHref] = useState<Record<string, boolean>>({});
  const [imageAspectRatioByHref, setImageAspectRatioByHref] = useState<Record<string, number>>(
    {},
  );

  const markBannerImageLoaded = useCallback((href: string, aspectRatio?: number) => {
    setImageLoadedByHref((prev) => {
      if (prev[href]) return prev;
      return { ...prev, [href]: true };
    });

    if (aspectRatio && Number.isFinite(aspectRatio)) {
      setImageAspectRatioByHref((prev) => ({ ...prev, [href]: aspectRatio }));
    }
  }, []);

  return (
    <main className="bg-zinc-50">
      <motion.div
        variants={staggerContainerVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
      {banners.map((banner, index) => {
        const imagePositionClass =
          banner.href === "/heritage/formal"
            ? "object-[42%_center] sm:object-center"
            : banner.href === "/florence/bridal"
              ? "object-[12%_center] sm:object-center"
              : "object-center";

        const showTitle = shouldReduceMotion || imageLoadedByHref[banner.href] === true;

        return (
        <motion.div key={`${banner.title}-${index}`} variants={fadeUpVariant}>
        <motion.div
          whileHover={getMotionValue(shouldReduceMotion, { y: -3 }, { y: 0 })}
          transition={{ duration: getMotionValue(shouldReduceMotion, 0.25, 0) }}
        >
        <Link
          key={`${banner.title}-${index}`}
          href={banner.href}
          aria-label={`${banner.title} banner`}
          className="relative block w-full overflow-hidden bg-black"
          style={{ aspectRatio: imageAspectRatioByHref[banner.href] ?? "1914 / 448" }}
        >
          <Image
            src={banner.imageSrc}
            alt={banner.title}
            fill
            preload={index === 0}
            className={`object-contain ${imagePositionClass}`}
            sizes="100vw"
            onLoad={(event) =>
              markBannerImageLoaded(
                banner.href,
                event.currentTarget.naturalWidth / event.currentTarget.naturalHeight,
              )
            }
            onError={() => markBannerImageLoaded(banner.href)}
          />
          <div className="absolute inset-0 bg-black/35" />
          <motion.div
            className={`absolute inset-0 z-10 flex items-center ${
              index === 0
                ? "justify-end pr-[clamp(20px,5.07vw,97px)]"
                : "justify-start pl-[clamp(20px,5.07vw,97px)]"
            }`}
            initial={getMotionValue(shouldReduceMotion, { opacity: 0, y: 24 }, { opacity: 1, y: 0 })}
            animate={
              showTitle
                ? { opacity: 1, y: 0 }
                : getMotionValue(shouldReduceMotion, { opacity: 0, y: 24 }, { opacity: 0, y: 0 })
            }
            transition={{
              duration: getMotionValue(shouldReduceMotion, 0.48, 0),
              ease: easeOutCubic,
              delay: getMotionValue(shouldReduceMotion, 0.06, 0),
            }}
          >
            <h1
              className="text-center text-white uppercase"
              style={{
                fontFamily: "Bembo",
                fontWeight: 500,
                fontStyle: "normal",
                fontSize: "clamp(1.75rem, 4.8vw, 5rem)",
                lineHeight: "clamp(1rem, 1vw, 1.8125rem)",
                letterSpacing: "clamp(0.025rem, 0.063vw, 0.075rem)",
                textAlign: "center",
                verticalAlign: "middle",

              }}
            >
              <span className="transition hover:text-zinc-200">{banner.title}</span>
            </h1>
          </motion.div>
        </Link>
        </motion.div>
        </motion.div>
        );
      })}
      </motion.div>
      <section className="px-4 py-10">
        <motion.p
          className="mx-auto max-w-[1000px] text-black"
          style={descriptionStyle}
          initial={getMotionValue(shouldReduceMotion, { opacity: 0, y: 16 }, { opacity: 1, y: 0 })}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: getMotionValue(shouldReduceMotion, 0.35, 0) }}
        >
          {descriptionText}
        </motion.p>
      </section>
    </main>
  );
}
