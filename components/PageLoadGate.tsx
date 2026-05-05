"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import FullPageLoader from "@/components/FullPageLoader";
import { shouldUseMarketingSiteChrome } from "@/lib/site-chrome";

const ASSET_WAIT_TIMEOUT_MS = 12000;

type PageLoadGateProps = {
  children: ReactNode;
};

export default function PageLoadGate({ children }: PageLoadGateProps) {
  const pathname = usePathname();
  const useChrome = shouldUseMarketingSiteChrome(pathname);
  const [assetsReady, setAssetsReady] = useState(false);

  useEffect(() => {
    if (!useChrome) {
      queueMicrotask(() => setAssetsReady(true));
      return undefined;
    }

    let cancelled = false;

    const waitForWindowLoad = async () => {
      if (document.readyState === "complete") return;
      await new Promise<void>((resolve) => {
        window.addEventListener("load", () => resolve(), { once: true });
      });
    };

    const waitForDomImages = async () => {
      await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));

      const images = Array.from(document.querySelectorAll("img")).filter(
        (img) => img.closest("[data-full-page-loader='true']") == null,
      );
      if (images.length === 0) return;

      await Promise.race([
        Promise.allSettled(
          images.map(
            (img) =>
              new Promise<void>((resolve) => {
                if (img.complete) {
                  resolve();
                  return;
                }
                const done = () => resolve();
                img.addEventListener("load", done, { once: true });
                img.addEventListener("error", done, { once: true });
              }),
          ),
        ),
        new Promise<void>((resolve) => {
          window.setTimeout(resolve, ASSET_WAIT_TIMEOUT_MS);
        }),
      ]);
    };

    queueMicrotask(() => setAssetsReady(false));

    (async () => {
      await waitForWindowLoad();
      await waitForDomImages();
      if (cancelled) return;
      setAssetsReady(true);
    })();

    return () => {
      cancelled = true;
    };
  }, [pathname, useChrome]);

  const showLoader = useChrome && !assetsReady;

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
