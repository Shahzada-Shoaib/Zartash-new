import Image from "next/image";
import type { CSSProperties } from "react";

const bodyTypography: CSSProperties = {
  fontFamily:
    "__helvetica_973935, Helvetica Light, Helvetica, Arial, sans-serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize: "12px",
  lineHeight: "14.4px",
  letterSpacing: "0px",
  verticalAlign: "middle",
  // Some browsers support this CSS property; harmless if not.
  leadingTrim: "none",
} as CSSProperties;

const collectionLinks = [
  { label: "Signature", href: "#" },
  { label: "Heritage", href: "#" },
  { label: "Classic", href: "#" },
  { label: "Florence", href: "#" },
  { label: "Request an appointment", href: "#" },
];

const socialLinks = [
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-black text-zinc-200">
      <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12">
        <div className="grid gap-8 border-b border-white/10 pb-8 lg:grid-cols-2 lg:items-start lg:gap-10 xl:gap-14">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6">
            <FooterColumn title="Collections" links={collectionLinks} />
            <FooterColumn title="Follow Us" links={socialLinks} />
          </div>

          <section className="flex w-full flex-col items-start text-left lg:max-w-md lg:justify-self-end">
            <div className="w-full max-w-full">
              <h2
                className="text-[11px] uppercase tracking-[0.28em] text-white"
                style={{
                  fontFamily: "__bembo_669b76",
                  fontWeight: 500,
                  fontStyle: "normal",
                  lineHeight: "14px",
                }}
              >
                <span className="inline-flex flex-nowrap items-center justify-start gap-x-2 px-0 py-2">
                  <span className="leading-[14px]">Subscribe to the Newsletter</span>
                  <span
                    className="inline-flex shrink-0 -translate-y-[0.14em] items-center justify-center font-sans text-[30px] leading-none text-white"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </span>
              </h2>
            </div>
            <div className="mt-3 flex w-full flex-col items-start gap-3">
              <a
                href="tel:+9203155112223"
                className="inline-flex items-center gap-2 text-zinc-300 transition hover:text-white"
                style={bodyTypography}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M19.95 21c-9.37 0-16.95-7.58-16.95-16.95C3 3.47 3.47 3 4.05 3h3.7c.5 0 .93.35 1.03.84l.6 2.88c.08.37-.03.76-.3 1.03L7.2 9.63a13.53 13.53 0 0 0 7.17 7.17l1.88-1.88c.27-.27.66-.38 1.03-.3l2.88.6c.49.1.84.53.84 1.03v3.7c0 .58-.47 1.05-1.05 1.05Z" />
                </svg>
                <span
                  style={{
                    fontFamily: "Bembo",
                    fontWeight: 500,
                    fontStyle: "normal",
                    fontSize: "16px",
                    lineHeight: "18.4px",
                    letterSpacing: "0px",
                    verticalAlign: "middle",
                    leadingTrim: "none",
                  } as React.CSSProperties}
                >
                  +92 315 5112223
                </span>
              </a>

              <div className="relative h-[117px] w-full max-w-[207px] overflow-hidden">
                <iframe
                  title="Zartash Couture on Google Maps"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.5438144247487!2d74.35060229999999!3d31.509220699999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391905659b4e8555%3A0x45ac9969d6c07765!2sZARTASH%20Couture!5e0!3m2!1sen!2s!4v1776369737936!5m2!1sen!2s"
                  className="h-full w-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </section>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center pt-4 -mb-4">
          <p
            className="text-left text-zinc-500"
            style={{
              fontFamily: "__helvetica_973935",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: "10px",
              lineHeight: "12px",
              letterSpacing: "0px",
              verticalAlign: "middle",
              leadingTrim: "none",
            } as React.CSSProperties}
          >
            © 2026 Zartash | All Rights Reserved
          </p>

          <div className="pointer-events-none relative h-[38px] w-[46px] justify-self-center">
            <Image
              src="/bird.svg"
              alt="Zartash bird"
              fill
              className="object-contain"
              sizes="46px"
            />
          </div>

          <div aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
}

type FooterColumnProps = {
  title: string;
  links: Array<{
    label: string;
    href: string;
  }>;
};

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <section className="space-y-4">
      <h2
        className="text-[11px] uppercase tracking-[0.28em] text-white"
        style={{
          fontFamily: "__bembo_669b76",
          fontWeight: 500,
          fontStyle: "normal",
          lineHeight: "14px",
        }}
      >
        {title}
      </h2>
      <ul className="space-y-2.5 text-zinc-400" style={bodyTypography}>
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="transition hover:text-white"
              style={bodyTypography}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
