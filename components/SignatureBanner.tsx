"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import HeroActionButton from "@/components/HeroActionButton";
import { getMotionValue } from "@/components/motion";

type SignatureBannerProps = {
  title: string;
  imageSrc: string;
  href?: string;
};

export default function SignatureBanner({
  title,
  imageSrc,
  href,
}: SignatureBannerProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      aria-label={`${title} collection banner`}
      className="relative h-[100svh] w-full overflow-hidden sm:h-[clamp(420px,62vw,1201px)]"
      initial={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: getMotionValue(shouldReduceMotion, 0.5, 0) }}
    >
      <Image
        src={imageSrc}
        alt={`${title} collection`}
        fill
        className="object-cover"
        sizes="100vw"
        priority={false}
      />

      <div className="absolute inset-0 bg-black/50" />

      <motion.div
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-4"
        initial={getMotionValue(shouldReduceMotion, { opacity: 0, y: 20 }, { opacity: 1, y: 0 })}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: getMotionValue(shouldReduceMotion, 0.45, 0), delay: 0.08 }}
      >
        <div className="pointer-events-none flex h-[36px] w-[min(90vw,468px)] items-center justify-center">
          <motion.p
            className="text-white"
            style={{
              fontFamily: "__bembo_669b76",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: "32px",
              lineHeight: "28.8px",
              letterSpacing: "0",
              textAlign: "center",
              verticalAlign: "middle",
              textTransform: "uppercase",
            }}
            initial={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: getMotionValue(shouldReduceMotion, 0.45, 0), delay: 0.12 }}
          >
            {title}
          </motion.p>
        </div>
        <motion.div
          initial={getMotionValue(shouldReduceMotion, { opacity: 0, y: 10 }, { opacity: 1, y: 0 })}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: getMotionValue(shouldReduceMotion, 0.35, 0), delay: 0.16 }}
        >
          <HeroActionButton text="Explore" href={href} />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
