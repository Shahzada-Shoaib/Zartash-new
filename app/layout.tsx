import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
