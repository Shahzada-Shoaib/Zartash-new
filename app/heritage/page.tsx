import CollectionPageLayout from "@/components/CollectionPageLayout";
import Footer from "@/components/Footer";
import { getCollectionBanners } from "@/lib/data/catalog";

export const dynamic = "force-static";
export const revalidate = 300;

export default async function HeritagePage() {
  const fallbackBanners = [
    { title: "Bridal", imageSrc: "/heri-bri.avif", href: "/heritage/bridal" },
    { title: "Formal", imageSrc: "/heri-for.avif", href: "/heritage/formal" },
  ];
  const banners = await getCollectionBanners("heritage", fallbackBanners);

  return (
    <>
      <CollectionPageLayout banners={banners} />
      <Footer />
    </>
  );
}
