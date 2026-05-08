import CollectionPageLayout from "@/components/CollectionPageLayout";
import Footer from "@/components/Footer";
import { getCollectionBanners } from "@/lib/data/catalog";

export const dynamic = "force-static";
export const revalidate = 300;

export default async function FlorencePage() {
  const fallbackBanners = [
    { title: "Bridal", imageSrc: "/flo-bri.avif", href: "/florence/bridal" },
    { title: "Formal", imageSrc: "/sig-formal.webp", href: "/florence/formal" },
  ];
  const banners = await getCollectionBanners("florence", fallbackBanners);

  return (
    <>
      <CollectionPageLayout banners={banners} />
      <Footer />
    </>
  );
}
