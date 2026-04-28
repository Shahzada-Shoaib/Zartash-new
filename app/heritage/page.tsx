import CollectionPageLayout from "@/components/CollectionPageLayout";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getCollectionBanners } from "@/lib/data/catalog";

export default async function HeritagePage() {
  const fallbackBanners = [
    { title: "Bridal", imageSrc: "/DSC067912.png", href: "/heritage/bridal" },
    { title: "Formal", imageSrc: "/DSC070271.png", href: "/heritage/formal" },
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
