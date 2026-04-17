import CollectionPageLayout from "@/components/CollectionPageLayout";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function ClassicPage() {
  const banners = [
    { title: "Bridal", imageSrc: "/home-page/RON03975.JPG", href: "/classic/bridal" },
    { title: "Formal", imageSrc: "/home-page/signature.JPG", href: "/classic/formal" },
  ] as const;

  return (
    <>
      <Header />
      <CollectionPageLayout banners={banners} />
      <Footer />
    </>
  );
}
