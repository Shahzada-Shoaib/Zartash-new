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
  { label: "RTW", href: "/rtw" },
  { label: "Bridal Fall/Winter 2026", href: "/bridal-fall-winter-2026" },
] as const;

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
        className="inline-flex items-center gap-2 px-4 py-2 text-zinc-100"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setOpen((wasOpen) => !wasOpen);
        }}
        whileTap={getMotionValue(shouldReduceMotion, { scale: 0.97 }, { scale: 1 })}
      >
        {open ? (
          <span className="relative h-3 w-3.5 shrink-0 sm:h-3.5 sm:w-4" aria-hidden="true">
            <span className="absolute left-0 top-1/2 h-0.5 w-3.5 -translate-y-1/2 rotate-45 bg-zinc-100 sm:w-4" />
            <span className="absolute left-0 top-1/2 h-0.5 w-3.5 -translate-y-1/2 -rotate-45 bg-zinc-100 sm:w-4" />
          </span>
        ) : (
          <span className="inline-flex flex-col gap-0.5 sm:gap-1" aria-hidden="true">
            <span className="h-0.5 w-3.5 bg-zinc-100 sm:w-4" />
            <span className="h-0.5 w-3.5 bg-zinc-100 sm:w-4" />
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
              className="absolute inset-0 z-10 flex flex-col bg-black text-white md:inset-y-0 md:left-auto md:right-0 md:w-full md:max-w-[300px] md:border-l md:border-white/10"
              onClick={(e) => e.stopPropagation()}
              initial={getMotionValue(shouldReduceMotion, { x: "100%" }, { x: 0 })}
              animate={{ x: 0 }}
              exit={getMotionValue(shouldReduceMotion, { x: "100%" }, { x: 0 })}
              transition={{ duration: getMotionValue(shouldReduceMotion, 0.28, 0), ease: "easeOut" }}
            >
              <header className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4">
                <p
                  className="text-[15px] uppercase tracking-[0.35em] text-zinc-300"
                  style={{ fontFamily: "__helvetica_973935", fontWeight: 400 }}
                >
                  Collections
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  className="inline-flex h-11 w-11 items-center justify-center rounded text-zinc-200 transition hover:bg-white/10 hover:text-white"
                  aria-label="Close menu"
                  onClick={close}
                >
                  <span className="relative h-6 w-6" aria-hidden="true">
                    <span className="absolute left-0 top-1/2 h-0.5 w-6 -translate-y-1/2 rotate-45 bg-current" />
                    <span className="absolute left-0 top-1/2 h-0.5 w-6 -translate-y-1/2 -rotate-45 bg-current" />
                  </span>
                </button>
              </header>

              <motion.nav
                className="flex flex-1 flex-col justify-start gap-3 px-5 pt-6"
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
                      prefetch={false}
                      className="block py-1 text-left text-[13px] uppercase tracking-[0.35em] text-zinc-300 transition hover:text-white"
                      style={{ fontFamily: "__helvetica_973935", fontWeight: 400 }}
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
