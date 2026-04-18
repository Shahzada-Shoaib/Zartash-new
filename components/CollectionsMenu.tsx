"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";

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

function CloseCrossIcon({ className }: { className?: string }) {
  const d = "M7 7l10 10M17 7l-10 10";
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d={d}
        stroke="currentColor"
        strokeOpacity={0.35}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <path d={d} stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

export default function CollectionsMenu() {
  const [open, setOpen] = useState(false);
  const [closeIconSpin, setCloseIconSpin] = useState(false);
  const panelId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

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
      <button
        type="button"
        className="inline-flex items-center gap-2 px-4 py-2 text-zinc-100 transition hover:text-white"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setCloseIconSpin(false);
          setOpen((wasOpen) => !wasOpen);
        }}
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
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-6"
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0 cursor-default bg-black/45 backdrop-blur-md backdrop-saturate-125"
            aria-label="Close menu"
            onClick={close}
          />

          <div
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label="Collections"
            className="relative z-10 flex max-h-[min(90vh,640px)] w-full max-w-lg flex-col rounded-2xl border border-white/15 bg-zinc-950/45 px-8 py-10 shadow-2xl shadow-black/40 ring-1 ring-white/10 backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-zinc-950/35"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="absolute right-2 top-2 p-1.5 text-zinc-300 transition-colors hover:text-white"
              aria-label="Close menu"
              onClick={(e) => {
                e.stopPropagation();
                if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                  close();
                  return;
                }
                setCloseIconSpin(true);
              }}
            >
              <span
                className={`inline-block origin-center will-change-transform ${
                  closeIconSpin ? "animate-[menuCloseIconSpin_0.26s_ease-out_forwards]" : ""
                }`}
                onAnimationEnd={(e) => {
                  if (e.animationName !== "menuCloseIconSpin" || !closeIconSpin) return;
                  setCloseIconSpin(false);
                  close();
                }}
              >
                <CloseCrossIcon className="h-16 w-16" />
              </span>
            </button>

            <p
              className="mb-8 text-center text-[11px] uppercase tracking-[0.35em] text-zinc-400"
              style={{ fontFamily: "__helvetica_973935", fontWeight: 400 }}
            >
              Collections
            </p>

            <nav className="flex flex-1 flex-col items-center justify-center gap-1 sm:gap-2" aria-label="Collection pages">
              {COLLECTIONS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="font-serif block w-full py-2 text-center text-white/95 transition hover:text-white"
                  style={linkTypography}
                  onClick={close}
                >
                  <span className="border-b border-transparent pb-0.5 transition hover:border-white/40">
                    {item.label}
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      ) : null}
    </>
  );
}
