"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import FullPageLoader from "@/components/FullPageLoader";
import { shouldUseMarketingSiteChrome } from "@/lib/site-chrome";

const MIN_VISIBLE_LOADER_MS = 180;
const LOAD_FALLBACK_MS = 1200;

type PageLoadGateProps = {
  children: ReactNode;
};

export default function PageLoadGate({ children }: PageLoadGateProps) {
  const pathname = usePathname();
  const useChrome = shouldUseMarketingSiteChrome(pathname);
  const [isNavigating, setIsNavigating] = useState(false);
  const shownAtRef = useRef<number | null>(null);

  useEffect(() => {
    if (!useChrome) {
      setIsNavigating(false);
      shownAtRef.current = null;
      return undefined;
    }

    const closeLoader = () => {
      const shownAt = shownAtRef.current;
      if (shownAt == null) {
        setIsNavigating(false);
        return;
      }
      const elapsed = Date.now() - shownAt;
      const waitFor = Math.max(0, MIN_VISIBLE_LOADER_MS - elapsed);
      window.setTimeout(() => {
        setIsNavigating(false);
        shownAtRef.current = null;
      }, waitFor);
    };

    // Only show loader when the browser is actually still loading.
    if (document.readyState === "complete") {
      setIsNavigating(false);
      shownAtRef.current = null;
      return undefined;
    }

    setIsNavigating(true);
    shownAtRef.current = Date.now();

    const onLoad = () => closeLoader();
    window.addEventListener("load", onLoad, { once: true });
    const fallbackId = window.setTimeout(() => {
      closeLoader();
    }, LOAD_FALLBACK_MS);

    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(fallbackId);
    };
  }, [pathname, useChrome]);

  const showLoader = useChrome && isNavigating;

  return (
    <div
      className="relative flex min-h-full flex-1 flex-col"
      aria-busy={showLoader || undefined}
    >
      {children}
      {showLoader ? <FullPageLoader /> : null}
    </div>
  );
}
