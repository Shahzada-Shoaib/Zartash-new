import CollectionPageLayout from "@/components/CollectionPageLayout";
import Footer from "@/components/Footer";
import { getCollectionBanners } from "@/lib/data/catalog";

export const dynamic = "force-static";
export const revalidate = 300;

export default async function ClassicPage() {
  const fallbackBanners = [
    { title: "Bridal", imageSrc: "/clas-bri.avif", href: "/classic/bridal" },
    { title: "Formal", imageSrc: "/class-for.avif", href: "/classic/formal" },
  ];
  const banners = (await getCollectionBanners("classic", fallbackBanners)).map((banner) =>
    banner.href === "/classic/formal"
      ? { ...banner, imageSrc: "/class-for.avif" }
      : banner,
  );

  return (
    <>
      <CollectionPageLayout banners={banners} />
      <Footer />
    </>
  );
}
