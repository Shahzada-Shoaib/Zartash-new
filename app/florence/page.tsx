import CollectionPageLayout from "@/components/CollectionPageLayout";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getCollectionBanners } from "@/lib/data/catalog";

export default async function FlorencePage() {
  const fallbackBanners = [
    { title: "Bridal", imageSrc: "/home-page/RON03975.JPG", href: "/florence/bridal" },
    { title: "Formal", imageSrc: "/home-page/bridal heritage.JPG", href: "/florence/formal" },
  ];
  const banners = await getCollectionBanners("florence", fallbackBanners);

  return (
    <>
      <Header />
      <CollectionPageLayout banners={banners} />
      <Footer />
    </>
  );
}
