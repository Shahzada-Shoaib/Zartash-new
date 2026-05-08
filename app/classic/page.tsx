import CollectionPageLayout from "@/components/CollectionPageLayout";
import Footer from "@/components/Footer";
import { getCollectionBanners } from "@/lib/data/catalog";

export const dynamic = "force-static";
export const revalidate = 300;

export default async function ClassicPage() {
  const fallbackBanners = [
    { title: "Bridal", imageSrc: "/clas-bri.avif", href: "/classic/bridal" },
    { title: "Formal", imageSrc: "/IMG_2753 1_11zon.jpg", href: "/classic/formal" },
  ];
  const banners = await getCollectionBanners("classic", fallbackBanners);

  return (
    <>
      <CollectionPageLayout banners={banners} />
      <Footer />
    </>
  );
}
