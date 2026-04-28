import CollectionPageLayout from "@/components/CollectionPageLayout";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getCollectionBanners } from "@/lib/data/catalog";

export default async function SignaturePage() {
  const fallbackBanners = [
    { title: "Bridal", imageSrc: "/DSC067912.png", href: "/signature/bridal" },
    { title: "Formal", imageSrc: "/DSC070271.png", href: "/signature/formal" },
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
