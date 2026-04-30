import Collections from "@/components/Collections";
import FooterCoutureBanner from "@/components/FooterCoutureBanner";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroVideo from "@/components/HeroVideo";
import SignatureBanner from "@/components/SignatureBanner";

const collectionBanners = [
  { title: "Signature", imageSrc: "/home-page/signature.avif", href: "/signature" },
  { title: "Classic", imageSrc: "/home-page/classic.webp", href: "/classic" },
  { title: "Heritage", imageSrc: "/home-page/DSC08139.webp", href: "/heritage" },
  { title: "Florence", imageSrc: "/home-page/DSCF2566.webp", href: "/florence" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans">
      <Header translucent />
      <main>
        <section className="relative z-0 -mt-[5.5rem]">
          <HeroVideo />
        </section>
        <Collections />
        {collectionBanners.map((banner) => (
          <SignatureBanner
            key={banner.title}
            title={banner.title}
            imageSrc={banner.imageSrc}
            href={banner.href}
          />
        ))}
        <FooterCoutureBanner />
      </main>
      <Footer />
    </div>
  );
}
