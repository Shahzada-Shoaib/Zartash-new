import CollectionPageLayout from "@/components/CollectionPageLayout";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getCollectionBanners } from "@/lib/data/catalog";

export default async function HeritagePage() {
  const fallbackBanners = [
    { title: "Bridal", imageSrc: "/home-page/bridal heritage.JPG", href: "/heritage/bridal" },
    { title: "Formal", imageSrc: "/home-page/RON03975.JPG", href: "/heritage/formal" },
  ];
  const banners = await getCollectionBanners("heritage", fallbackBanners);

  return (
    <>
      <Header />
      <CollectionPageLayout banners={banners} />
      <Footer />
    </>
  );
}
