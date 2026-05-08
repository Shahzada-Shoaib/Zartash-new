import CollectionPageLayout from "@/components/CollectionPageLayout";
import Footer from "@/components/Footer";
import { getCollectionBanners } from "@/lib/data/catalog";

export const dynamic = "force-static";
export const revalidate = 300;

export default async function SignaturePage() {
  const fallbackBanners = [
    { title: "Bridal", imageSrc: "/sig-bri.avif", href: "/signature/bridal" },
    { title: "Formal", imageSrc: "/IMG_2753 1_11zon.jpg", href: "/signature/formal" },
  ];
  const banners = await getCollectionBanners("signature", fallbackBanners);

  return (
    <>
      <CollectionPageLayout banners={banners} />
      <Footer />
    </>
  );
}
