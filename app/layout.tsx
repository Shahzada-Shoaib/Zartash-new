import type { Metadata } from "next";
import { Geist } from "next/font/google";
import PageLoadGate from "@/components/PageLoadGate";
import RouteMotionShell from "@/components/RouteMotionShell";
import SiteHeaderGate from "@/components/SiteHeaderGate";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.zartashcouture.com"),
  title: {
    default: "ZARTASH Couture",
    template: "%s | ZARTASH Couture",
  },
  description:
    "ZARTASH Couture — bridal and formal couture in Lahore. Explore Signature, Classic, Heritage, and Florence collections.",
  openGraph: {
    title: "ZARTASH Couture",
    description:
      "Bridal and formal couture in Lahore. Explore our collections and book an appointment.",
    locale: "en_PK",
    type: "website",
    url: "https://www.zartashcouture.com",
    siteName: "ZARTASH Couture",
  },
  icons: {
    icon: [{ url: "/bird.svg", type: "image/svg+xml", sizes: "32x32" }],
    shortcut: ["/bird.svg"],
  },
  verification: {
    google: [
      "Q4TR3zMEKwSrYKAoG1FrFiy1ywszc2unaeAvt0Yy6aw",
      "Wha8AcRtzG9k5G7VmdfLRVnyXSew0z-_Qe-Isn6FZJ8",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="" />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <PageLoadGate>
          <SiteHeaderGate />
          <RouteMotionShell>{children}</RouteMotionShell>
        </PageLoadGate>
      </body>
    </html>
  );
}
