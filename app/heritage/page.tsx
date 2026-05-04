import CollectionPageLayout from "@/components/CollectionPageLayout";
import Footer from "@/components/Footer";
import { getCollectionBanners } from "@/lib/data/catalog";

export default async function HeritagePage() {
  const fallbackBanners = [
    { title: "Bridal", imageSrc: "/DSC067912.png", href: "/heritage/bridal" },
    { title: "Formal", imageSrc: "/DSC070271.png", href: "/heritage/formal" },
  ];
  const banners = await getCollectionBanners("heritage", fallbackBanners);

  return (
    <>
      <CollectionPageLayout banners={banners} />
      <Footer />
    </>
  );
}
