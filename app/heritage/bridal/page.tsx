import ProductListingPage from "@/components/ProductListingPage";

export default function HeritageBridalPage() {
  const pageData = {
    products: [
      { id: "heritage-bridal-1", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "heritage-bridal-2", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "heritage-bridal-3", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "heritage-bridal-4", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "heritage-bridal-5", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "heritage-bridal-6", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "heritage-bridal-7", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "heritage-bridal-8", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "heritage-bridal-9", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "heritage-bridal-10", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "heritage-bridal-11", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "heritage-bridal-12", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "heritage-bridal-13", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "heritage-bridal-14", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "heritage-bridal-15", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "heritage-bridal-16", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
    ],
  } as const;

  return <ProductListingPage pageData={pageData} />;
}
