import CollectionPageLayout from "@/components/CollectionPageLayout";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function FlorencePage() {
  const banners = [
    { title: "Bridal", imageSrc: "/home-page/RON03975.JPG", href: "/florence/bridal" },
    { title: "Formal", imageSrc: "/home-page/bridal heritage.JPG", href: "/florence/formal" },
  ] as const;

  return (
    <>
      <Header />
      <CollectionPageLayout banners={banners} />
      <Footer />
    </>
  );
}
