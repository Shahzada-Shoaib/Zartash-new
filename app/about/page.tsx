import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "About us | Zartash",
  description: "Learn about Zartash Couture.",
};

const aboutCopy =
  "Zartash, a symbol of bespoke craftsmanship, Reflecting the highest standards of couture and commitment to art and excellence. Choice of those who truly appreciate the essence of luxury and seek unparalleled experience steeped in grandeur.";

export default function AboutPage() {
  return (
    <>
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
            <div className="absolute inset-0 flex items-center justify-center px-4 py-16 sm:px-8 md:px-10">
              <p className="max-w-[min(52rem,92vw)] text-pretty text-center font-serif text-xs font-medium uppercase leading-loose tracking-[0.06em] text-white sm:text-sm md:text-base lg:text-[1.0625rem]">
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
