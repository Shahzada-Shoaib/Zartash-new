import Image from "next/image";
import Link from "next/link";

type CollectionBanner = {
  title: string;
  imageSrc: string;
  href: string;
};

type CollectionPageLayoutProps = {
  banners: readonly CollectionBanner[];
};

export default function CollectionPageLayout({ banners }: CollectionPageLayoutProps) {
  return (
    <main className="bg-zinc-50">
      {banners.map(({ title, imageSrc, href }, index) => (
        <Link
          key={href}
          href={href}
          prefetch={false}
          className="relative isolate block aspect-[4/3] w-full overflow-hidden bg-black focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          <Image
            src={imageSrc}
            alt=""
            fill
            sizes="100vw"
            preload={index === 0}
            loading={index === 1 ? "eager" : undefined}
            className="object-contain"
          />
          <div className="absolute inset-0 bg-black/35" />
          <div
            className={`absolute inset-0 flex items-center px-[clamp(20px,5.07vw,97px)] ${
              index === 0 ? "justify-end" : "justify-start"
            }`}
          >
            <h2
              className="text-center text-[clamp(1.75rem,4.8vw,5rem)] leading-none font-medium tracking-[clamp(0.025rem,0.063vw,0.075rem)] text-white uppercase"
              style={{ fontFamily: "Bembo, var(--font-display)" }}
            >
              {title}
            </h2>
          </div>
        </Link>
      ))}
      <section className="px-4 py-10">
        <p
          className="mx-auto max-w-[1000px] text-center text-[clamp(1rem,1.25vw,1.5rem)] leading-[clamp(1.25rem,1.52vw,1.8125rem)] font-medium tracking-[clamp(0.03rem,0.063vw,0.075rem)] text-black"
          style={{ fontFamily: "Bembo, var(--font-display)" }}
        >
          Zartash Bridal and formal couture for occasions that call for presence
        </p>
      </section>
    </main>
  );
}
