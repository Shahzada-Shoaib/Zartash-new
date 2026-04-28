import CollectionPageLayout from "@/components/CollectionPageLayout";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getCollectionBanners } from "@/lib/data/catalog";

export default async function ClassicPage() {
  const fallbackBanners = [
    { title: "Bridal", imageSrc: "/DSC067912.png", href: "/classic/bridal" },
    { title: "Formal", imageSrc: "/DSC070271.png", href: "/classic/formal" },
  ];
  const banners = await getCollectionBanners("classic", fallbackBanners);

  return (
    <>
      <Header />
      <CollectionPageLayout banners={banners} />
      <Footer />
    </>
  );
}
