import ProductListingPage from "@/components/ProductListingPage";

export default function ClassicBridalPage() {
  const pageData = {
    products: [
      { id: "classic-bridal-1", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "classic-bridal-2", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "classic-bridal-3", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "classic-bridal-4", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "classic-bridal-5", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "classic-bridal-6", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "classic-bridal-7", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "classic-bridal-8", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "classic-bridal-9", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "classic-bridal-10", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "classic-bridal-11", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "classic-bridal-12", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "classic-bridal-13", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "classic-bridal-14", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "classic-bridal-15", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "classic-bridal-16", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
    ],
  } as const;

  return <ProductListingPage pageData={pageData} />;
}
