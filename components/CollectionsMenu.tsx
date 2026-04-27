"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { getMotionValue } from "@/components/motion";

const COLLECTIONS = [
  { label: "Signature", href: "/signature" },
  { label: "Classic", href: "/classic" },
  { label: "Heritage", href: "/heritage" },
  { label: "Florence", href: "/florence" },
] as const;

const linkTypography = {
  fontWeight: 500,
  fontStyle: "normal" as const,
  fontSize: "clamp(1.75rem, 4.2vw, 3.25rem)",
  lineHeight: 1.15,
  letterSpacing: "0.04em",
  textTransform: "uppercase" as const,
};

export default function CollectionsMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <>
      <motion.button
        type="button"
        className="inline-flex items-center gap-2 px-4 py-2 text-zinc-100 transition hover:text-white"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setOpen((wasOpen) => !wasOpen);
        }}
        whileHover={getMotionValue(shouldReduceMotion, { y: -1 }, { y: 0 })}
        whileTap={getMotionValue(shouldReduceMotion, { scale: 0.97 }, { scale: 1 })}
      >
        {open ? (
          <span className="relative h-3.5 w-4 shrink-0" aria-hidden="true">
            <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 rotate-45 bg-zinc-100" />
            <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 -rotate-45 bg-zinc-100" />
          </span>
        ) : (
          <span className="inline-flex flex-col gap-1" aria-hidden="true">
            <span className="h-0.5 w-4 bg-zinc-100" />
            <span className="h-0.5 w-4 bg-zinc-100" />
          </span>
        )}
        <span
          className="text-[14px] leading-[1] uppercase text-center align-middle"
          style={{ fontFamily: "__helvetica_973935", fontWeight: 400 }}
        >
          {open ? "CLOSE" : "MENU"}
        </span>
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[200]"
            role="presentation"
            initial={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
            animate={{ opacity: 1 }}
            exit={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
            transition={{ duration: getMotionValue(shouldReduceMotion, 0.25, 0) }}
          >
            <motion.button
              type="button"
              className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-[2px]"
              aria-label="Close menu"
              onClick={close}
              initial={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
              animate={{ opacity: 1 }}
              exit={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
              transition={{ duration: getMotionValue(shouldReduceMotion, 0.2, 0) }}
            />

            <motion.aside
              id={panelId}
              role="dialog"
              aria-modal="true"
              aria-label="Collections"
              className="absolute inset-0 z-10 flex flex-col bg-black text-white md:inset-y-0 md:left-auto md:right-0 md:w-full md:max-w-md md:border-l md:border-white/10"
              onClick={(e) => e.stopPropagation()}
              initial={getMotionValue(shouldReduceMotion, { x: "100%" }, { x: 0 })}
              animate={{ x: 0 }}
              exit={getMotionValue(shouldReduceMotion, { x: "100%" }, { x: 0 })}
              transition={{ duration: getMotionValue(shouldReduceMotion, 0.28, 0), ease: "easeOut" }}
            >
              <header className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4">
                <p
                  className="text-[11px] uppercase tracking-[0.35em] text-zinc-400"
                  style={{ fontFamily: "__helvetica_973935", fontWeight: 400 }}
                >
                  Collections
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  className="rounded border border-white/20 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-zinc-200 transition hover:bg-white/10"
                  aria-label="Close menu"
                  onClick={close}
                >
                  Close
                </button>
              </header>

              <motion.nav
                className="flex flex-1 flex-col justify-center gap-2 px-6"
                aria-label="Collection pages"
                initial={getMotionValue(shouldReduceMotion, {}, { opacity: 1 })}
                animate={{ transition: { staggerChildren: getMotionValue(shouldReduceMotion, 0.06, 0) } }}
              >
                {COLLECTIONS.map((item) => (
                  <motion.div
                    key={item.href}
                    initial={getMotionValue(shouldReduceMotion, { opacity: 0, y: 8 }, { opacity: 1, y: 0 })}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: getMotionValue(shouldReduceMotion, 0.24, 0) }}
                  >
                    <Link
                      href={item.href}
                      className="font-serif block w-full border-b border-white/10 py-3 text-center text-white transition hover:bg-white/5"
                      style={linkTypography}
                      onClick={close}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </motion.nav>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
