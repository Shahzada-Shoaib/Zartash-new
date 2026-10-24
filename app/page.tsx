import Collections from "@/components/Collections";
import FooterCoutureBanner from "@/components/FooterCoutureBanner";
import Footer from "@/components/Footer";
import HeroVideo from "@/components/HeroVideo";
import SignatureBanner from "@/components/SignatureBanner";

export const dynamic = "force-static";

const collectionBanners = [
  {
    title: "Bridal Collection 26",
    imageSrc: "/home-page/bridal-collection.webp",
    href: "/bridal-collection-26",
    mobileObjectPositionClass: "object-[50%_30%]",
  },
  {
    title: "Signature",
    imageSrc: "/home-page/signature.avif",
    href: "/signature",
    mobileObjectPositionClass: "object-[12%_30%]",
  },
  {
    title: "Classic",
    imageSrc: "/home-page/classic.webp",
    href: "/classic",
    mobileObjectPositionClass: "object-[52%_30%]",
  },
  {
    title: "Heritage",
    imageSrc: "/home-page/DSC08139.webp",
    href: "/heritage",
    mobileObjectPositionClass: "object-[18%_30%]",
  },
  {
    title: "Florence",
    imageSrc: "/home-page/DSCF2566.webp",
    href: "/florence",
    mobileObjectPositionClass: "object-[82%_30%]",
  },
  {
    title: "Ready to wear",
    imageSrc: "/rtw-banner2.jpg",
    href: "/rtw",
    mobileObjectPositionClass: "object-[42%_30%]",
  },
  
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans">
      <h1 className="sr-only">ZARTASH Couture — bridal and couture in Lahore</h1>
      <main>
        <section className="relative z-0 -mt-[5.5rem]">
          <HeroVideo />
        </section>
        <Collections />
        {collectionBanners.map((banner, index) => (
          <SignatureBanner
            key={banner.title}
            title={banner.title}
            imageSrc={banner.imageSrc}
            href={banner.href}
            priority={index === 0}
            quality={index === 0 ? 62 : 55}
            mobileObjectPositionClass={banner.mobileObjectPositionClass}
          />
        ))}
        <FooterCoutureBanner />
      </main>
      <Footer />
    </div>
  );
}
