import AnnouncementBar from "@/components/AnnouncementBar";
import Collections from "@/components/Collections";
import FooterCoutureBanner from "@/components/FooterCoutureBanner";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroVideo from "@/components/HeroVideo";
import SignatureBanner from "@/components/SignatureBanner";

const collectionBanners = [
  { title: "Signature", imageSrc: "/home-page/signature.JPG" },
  { title: "Classic", imageSrc: "/home-page/RON03975.JPG" },
  { title: "Heritage", imageSrc: "/home-page/bridal heritage.JPG" },
  { title: "Florence", imageSrc: "/home-page/RON03975.JPG" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans">
      <AnnouncementBar />
      <section className="relative">
        <div className="absolute inset-x-0 top-0 z-30">
          <Header />
        </div>
        <HeroVideo />
      </section>
      <Collections />
      {collectionBanners.map((banner) => (
        <SignatureBanner
          key={banner.title}
          title={banner.title}
          imageSrc={banner.imageSrc}
        />
      ))}
      <FooterCoutureBanner />
      <Footer />
    </div>
  );
}
