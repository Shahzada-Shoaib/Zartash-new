"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import FullPageLoader from "@/components/FullPageLoader";
import { shouldUseMarketingSiteChrome } from "@/lib/site-chrome";

/** Minimum time bird stays visible on in-app route changes (covers fast RSC + no Suspense flash). */
const NAV_OVERLAY_MS = 320;

type PageLoadGateProps = {
  children: ReactNode;
};

export default function PageLoadGate({ children }: PageLoadGateProps) {
  const pathname = usePathname();
  const useChrome = shouldUseMarketingSiteChrome(pathname);
  const [pageLoadSettled, setPageLoadSettled] = useState(false);
  const [navOverlay, setNavOverlay] = useState(false);
  const pathSeenRef = useRef<string | null>(null);

  useEffect(() => {
    if (!useChrome) return undefined;

    const markSettled = () => {
      queueMicrotask(() => setPageLoadSettled(true));
    };

    if (document.readyState === "complete") {
      markSettled();
      return undefined;
    }

    window.addEventListener("load", markSettled, { once: true });
    return () => window.removeEventListener("load", markSettled);
  }, [useChrome]);

  useEffect(() => {
    if (!useChrome || !pageLoadSettled) return undefined;

    if (pathSeenRef.current === null) {
      pathSeenRef.current = pathname;
      return undefined;
    }

    if (pathSeenRef.current === pathname) return undefined;

    pathSeenRef.current = pathname;

    queueMicrotask(() => setNavOverlay(true));
    const id = window.setTimeout(() => {
      setNavOverlay(false);
    }, NAV_OVERLAY_MS);

    return () => {
      window.clearTimeout(id);
    };
  }, [pathname, useChrome, pageLoadSettled]);

  const showLoader = useChrome && (!pageLoadSettled || navOverlay);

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
