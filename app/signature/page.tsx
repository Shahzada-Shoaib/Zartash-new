import CollectionPageLayout from "@/components/CollectionPageLayout";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function SignaturePage() {
  const banners = [
    { title: "Bridal", imageSrc: "/home-page/signature.JPG", href: "/signature/bridal" },
    { title: "Formal", imageSrc: "/home-page/RON03975.JPG", href: "/signature/formal" },
  ] as const;

  return (
    <>
      <Header />
      <CollectionPageLayout banners={banners} />
      <Footer />
    </>
  );
}
