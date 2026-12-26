"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import styles from "./CollectionsMenu.module.css";

const COLLECTIONS = [
  { label: "Bridal Collection 26", href: "/bridal-collection-26" },
  { label: "Signature", href: "/signature" },
  { label: "Classic", href: "/classic" },
  { label: "Heritage", href: "/heritage" },
  { label: "Florence", href: "/florence" },
  { label: "RTW", href: "/rtw" },
] as const;

export default function CollectionsMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    triggerRef.current?.focus({ preventScroll: true });
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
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
        ref={triggerRef}
        type="button"
        className="inline-flex items-center gap-2 px-4 py-2 text-zinc-100 motion-safe:transition-transform motion-safe:duration-150 motion-safe:active:scale-[0.97]"
        aria-label={open ? "Close menu" : "Menu"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setOpen((wasOpen) => !wasOpen);
        }}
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
          aria-hidden="true"
          className="inline-grid justify-items-center text-[14px] leading-[1] uppercase"
          style={{ fontFamily: "__helvetica_973935", fontWeight: 400 }}
        >
          <span className={`col-start-1 row-start-1 ${open ? "invisible" : ""}`}>Menu</span>
          <span className={`col-start-1 row-start-1 ${open ? "" : "invisible"}`}>Close</span>
        </span>
      </button>

      <div
        className={`fixed inset-0 z-[200] ${styles.overlay}`}
        data-open={open}
        inert={!open}
      >
        <button
          type="button"
          className={`absolute inset-0 cursor-default bg-black/65 ${styles.backdrop}`}
          aria-label="Close menu"
          tabIndex={-1}
          onClick={close}
        />

        <aside
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label="Collections"
          className={`absolute inset-0 z-10 flex flex-col bg-black text-white md:inset-y-0 md:left-auto md:right-0 md:w-full md:max-w-[300px] md:border-l md:border-white/10 ${styles.panel}`}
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

          <nav
            className={`flex min-h-0 flex-1 flex-col justify-start gap-3 overflow-y-auto overscroll-contain px-5 pt-6 pb-6 ${styles.links}`}
            aria-label="Collection pages"
          >
            {COLLECTIONS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className="block py-1 text-left text-[13px] uppercase tracking-[0.35em] text-zinc-300 transition hover:text-white"
                style={{ fontFamily: "__helvetica_973935", fontWeight: 400 }}
                onClick={close}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
      </div>
    </>
  );
}
