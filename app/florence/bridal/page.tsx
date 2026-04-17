import ProductListingPage from "@/components/ProductListingPage";

export default function FlorenceBridalPage() {
  const pageData = {
    products: [
      { id: "florence-bridal-1", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "florence-bridal-2", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "florence-bridal-3", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "florence-bridal-4", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "florence-bridal-5", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "florence-bridal-6", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "florence-bridal-7", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "florence-bridal-8", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "florence-bridal-9", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "florence-bridal-10", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "florence-bridal-11", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "florence-bridal-12", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "florence-bridal-13", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "florence-bridal-14", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "florence-bridal-15", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "florence-bridal-16", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
    ],
  } as const;

  return <ProductListingPage pageData={pageData} />;
}
