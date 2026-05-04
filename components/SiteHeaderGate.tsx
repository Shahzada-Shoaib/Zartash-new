"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import { shouldUseMarketingSiteChrome } from "@/lib/site-chrome";

export default function SiteHeaderGate() {
  const pathname = usePathname();
  if (!shouldUseMarketingSiteChrome(pathname)) return null;
  return <Header translucent={pathname === "/"} />;
}
