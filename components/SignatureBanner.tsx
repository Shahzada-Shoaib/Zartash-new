import Image from "next/image";
import HeroActionButton from "@/components/HeroActionButton";

type SignatureBannerProps = {
  title: string;
  imageSrc: string;
  href?: string;
  priority?: boolean;
  quality?: number;
  mobileObjectPositionClass?: string;
};

export default function SignatureBanner({
  title,
  imageSrc,
  href,
  priority = false,
  quality = 70,
  mobileObjectPositionClass = "object-[50%_30%]",
}: SignatureBannerProps) {
  return (
    <section
      aria-label={`${title} collection banner`}
      className="relative h-[60svh] w-full overflow-hidden sm:h-[clamp(420px,62vw,1201px)]"
    >
      <Image
        src={imageSrc}
        alt={`${title} collection`}
        fill
        className={`object-cover ${mobileObjectPositionClass} sm:object-center`}
        sizes="(max-width: 640px) 100vw, (max-width: 1200px) 100vw, 1440px"
        loading={priority ? "eager" : "lazy"}
        priority={priority}
        quality={quality}
        fetchPriority={priority ? "high" : "low"}
      />

      <div className="absolute inset-0 bg-black/50" />

      <div
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-4"
      >
        <div className="pointer-events-none flex h-[36px] w-[min(90vw,468px)] items-center justify-center">
          <p
            className="text-white"
            style={{
              fontFamily: "__bembo_669b76",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: "32px",
              lineHeight: "28.8px",
              letterSpacing: "0",
              textAlign: "center",
              verticalAlign: "middle",
              textTransform: "uppercase",
            }}
          >
            {title}
          </p>
        </div>
        <div>
          <HeroActionButton text="Explore" href={href} />
        </div>
      </div>
    </section>
  );
}
