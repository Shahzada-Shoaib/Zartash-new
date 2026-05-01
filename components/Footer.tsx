"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUpVariant, getMotionValue, staggerContainerVariant } from "@/components/motion";

const bodyTypography: CSSProperties = {
  fontFamily:
    "__helvetica_973935, Helvetica Light, Helvetica, Arial, sans-serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize: "12px",
  lineHeight: "14.4px",
  letterSpacing: "0px",
  verticalAlign: "middle",
  // Some browsers support this CSS property; harmless if not.
  leadingTrim: "none",
} as CSSProperties;

const collectionLinks = [
  { label: "Signature", href: "/signature" },
  { label: "Heritage", href: "/heritage" },
  { label: "Classic", href: "/classic" },
  { label: "Florence", href: "/florence" },
  { label: "Request an appointment", href: "/about" },
];

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
];

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.footer
      className="bg-black text-zinc-100"
      initial={getMotionValue(shouldReduceMotion, { opacity: 0, y: 24 }, { opacity: 1, y: 0 })}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: getMotionValue(shouldReduceMotion, 0.45, 0) }}
    >
      <motion.div
        className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12"
        variants={staggerContainerVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div
          className="grid gap-8 border-b border-white/10 pb-8 lg:grid-cols-2 lg:items-start lg:gap-10 xl:gap-14"
          variants={fadeUpVariant}
        >
          <div className="grid grid-cols-2 gap-5 sm:gap-6">
            <FooterColumn title="Collections" links={collectionLinks} />
            <FooterColumn title="Follow Us" links={socialLinks} />
          </div>

          <section className="flex w-full flex-col items-start text-left lg:max-w-md lg:justify-self-end">
            <div className="mt-3 flex w-full flex-col items-start gap-3">
              <a
                href="tel:+9203155112223"
                className="inline-flex items-center gap-2 text-zinc-200 transition hover:text-white"
                style={bodyTypography}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M19.95 21c-9.37 0-16.95-7.58-16.95-16.95C3 3.47 3.47 3 4.05 3h3.7c.5 0 .93.35 1.03.84l.6 2.88c.08.37-.03.76-.3 1.03L7.2 9.63a13.53 13.53 0 0 0 7.17 7.17l1.88-1.88c.27-.27.66-.38 1.03-.3l2.88.6c.49.1.84.53.84 1.03v3.7c0 .58-.47 1.05-1.05 1.05Z" />
                </svg>
                <span
                  style={{
                    fontFamily: "Bembo",
                    fontWeight: 500,
                    fontStyle: "normal",
                    fontSize: "16px",
                    lineHeight: "18.4px",
                    letterSpacing: "0px",
                    verticalAlign: "middle",
                    leadingTrim: "none",
                  } as CSSProperties}
                >
                  +92 315 5112223
                </span>
              </a>

              <a
                href="https://maps.google.com/?q=ZARTASH+Couture+Lahore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-zinc-200 transition hover:text-white"
                style={bodyTypography}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.1 7 13 7 13s7-7.9 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />
                </svg>
                <span>View location on map</span>
              </a>
            </div>
          </section>
        </motion.div>

        <motion.div className="grid grid-cols-[1fr_auto_1fr] items-center pt-4 -mb-4" variants={fadeUpVariant}>
          <p
            className="text-left text-zinc-400"
            style={{
              fontFamily: "__helvetica_973935",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: "10px",
              lineHeight: "12px",
              letterSpacing: "0px",
              verticalAlign: "middle",
              leadingTrim: "none",
            } as CSSProperties}
          >
            © 2026 Zartash | All Rights Reserved
          </p>

          <motion.div
            className="pointer-events-none relative h-[38px] w-[46px] justify-self-center"
            animate={{ y: [0, -2, 0] }}
            transition={{
              duration: getMotionValue(shouldReduceMotion, 3.8, 0),
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
              ease: "easeInOut",
            }}
          >
            <Image
              src="/bird.svg"
              alt="Zartash bird"
              fill
              className="object-contain"
              sizes="46px"
            />
          </motion.div>

          <div aria-hidden="true" />
        </motion.div>
      </motion.div>
    </motion.footer>
  );
}

type FooterColumnProps = {
  title: string;
  links: Array<{
    label: string;
    href: string;
  }>;
};

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <motion.section className="space-y-4" variants={fadeUpVariant}>
      <h2
        className="text-[11px] uppercase tracking-[0.28em] text-white"
        style={{
          fontFamily: "__bembo_669b76",
          fontWeight: 500,
          fontStyle: "normal",
          lineHeight: "14px",
        }}
      >
        {title}
      </h2>
      <ul className="space-y-2.5 text-zinc-300" style={bodyTypography}>
        {links.map((link) => {
          const external = link.href.startsWith("http");
          return (
            <li key={link.label}>
              <motion.a
                href={link.href}
                className="transition hover:text-white"
                style={bodyTypography}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {link.label}
              </motion.a>
            </li>
          );
        })}
      </ul>
    </motion.section>
  );
}
