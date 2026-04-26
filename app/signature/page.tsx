import CollectionPageLayout from "@/components/CollectionPageLayout";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getCollectionBanners } from "@/lib/data/catalog";

export default async function SignaturePage() {
  const fallbackBanners = [
    { title: "Bridal", imageSrc: "/home-page/signature.JPG", href: "/signature/bridal" },
    { title: "Formal", imageSrc: "/home-page/RON03975.JPG", href: "/signature/formal" },
  ];
  const banners = await getCollectionBanners("signature", fallbackBanners);

  return (
    <>
      <Header />
      <CollectionPageLayout banners={banners} />
      <Footer />
    </>
  );
}
