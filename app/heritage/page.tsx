import CollectionPageLayout from "@/components/CollectionPageLayout";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function HeritagePage() {
  const banners = [
    { title: "Bridal", imageSrc: "/home-page/bridal heritage.JPG", href: "/heritage/bridal" },
    { title: "Formal", imageSrc: "/home-page/RON03975.JPG", href: "/heritage/formal" },
  ] as const;

  return (
    <>
      <Header />
      <CollectionPageLayout banners={banners} />
      <Footer />
    </>
  );
}
