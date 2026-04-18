import Image from "next/image";
import Link from "next/link";

type CollectionBanner = {
  title: string;
  imageSrc: string;
  href: string;
};

type CollectionPageLayoutProps = {
  /** Supports `as const` banner lists from route files. */
  banners: readonly CollectionBanner[];
};

const descriptionText =
  "Zartash Bridal & Formal Collection timeless elegance, refined craftsmanship, and effortless luxury in every detail";

const descriptionStyle = {
  fontFamily: "Bembo",
  fontWeight: 500,
  fontStyle: "normal",
  fontSize: "clamp(1rem, 1.25vw, 1.5rem)",
  lineHeight: "clamp(1.25rem, 1.52vw, 1.8125rem)",
  letterSpacing: "clamp(0.03rem, 0.063vw, 0.075rem)",
  textAlign: "center" as const,
  verticalAlign: "middle" as const,
  textTransform: "uppercase" as const,
};

export default function CollectionPageLayout({ banners }: CollectionPageLayoutProps) {
  return (
    <main className="bg-zinc-50">
      {banners.map((banner, index) => (
        <Link
          key={`${banner.title}-${index}`}
          href={banner.href}
          aria-label={`${banner.title} banner`}
          className="relative block h-[clamp(280px,23.4vw,448px)] w-full overflow-hidden"
        >
          <Image
            src={banner.imageSrc}
            alt={banner.title}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/35" />
          <div
            className={`absolute inset-0 z-10 flex items-end pb-[clamp(20px,2.1vw,40px)] ${
              index === 0
                ? "justify-end pr-[clamp(20px,5.07vw,97px)]"
                : "justify-start pl-[clamp(20px,5.07vw,97px)]"
            }`}
          >
            <h1
              className="text-center text-white uppercase"
              style={{
                fontFamily: "Bembo",
                fontWeight: 500,
                fontStyle: "normal",
                fontSize: "clamp(2.5rem, 6.69vw, 8rem)",
                lineHeight: "clamp(1.5rem, 1.52vw, 1.8125rem)",
                letterSpacing: "clamp(0.025rem, 0.063vw, 0.075rem)",
                textAlign: "center",
                verticalAlign: "middle",
                textTransform: "uppercase",
              }}
            >
              <span className="transition hover:text-zinc-200">{banner.title}</span>
            </h1>
          </div>
        </Link>
      ))}
      <section className="px-4 py-[clamp(28px,2.72vw,52px)]">
        <p className="mx-auto max-w-[1000px] text-black" style={descriptionStyle}>
          {descriptionText}
        </p>
      </section>
    </main>
  );
}
