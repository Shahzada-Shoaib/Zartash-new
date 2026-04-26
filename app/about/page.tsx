import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "About us | Zartash",
  description: "Learn about Zartash Couture.",
};

const overlayTypography = {
  color: "#FFFFFF",
  fontWeight: 500,
  fontStyle: "normal",
  fontSize: "24px",
  lineHeight: "47px",
  letterSpacing: "1.2px",
  textAlign: "center",
  verticalAlign: "middle",
  textTransform: "uppercase",
  leadingTrim: "none",
} as CSSProperties;

const aboutCopy =
  "Zartash, a symbol of bespoke craftsmanship, Reflecting the highest standards of couture and commitment to art and excellence. Choice of those who truly appreciate the essence of luxury and seek unparalleled experience steeped in grandeur.";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="bg-black">
        <section className="relative min-h-[calc(120dvh-5.5rem)] w-full">
          <div className="relative min-h-[calc(120dvh-5.5rem)] w-full">
            <Image
              src="/DSC08174.webp"
              alt="Zartash Couture"
              fill
              priority
              sizes="100vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-black/50" aria-hidden />
            <div className="absolute inset-0 flex items-center justify-center px-6 py-16 sm:px-10">
              <p className="font-serif max-w-[52rem] text-pretty" style={overlayTypography}>
                {aboutCopy}
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
