import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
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
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','472146924196549');fbq('track','PageView');`}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=472146924196549&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <PageLoadGate>
          <SiteHeaderGate />
          <RouteMotionShell>{children}</RouteMotionShell>
        </PageLoadGate>
      </body>
    </html>
  );
}
