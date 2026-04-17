import ProductListingPage from "@/components/ProductListingPage";

export default function HeritageFormalPage() {
  const pageData = {
    products: [
      { id: "heritage-formal-1", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "heritage-formal-2", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "heritage-formal-3", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "heritage-formal-4", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "heritage-formal-5", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "heritage-formal-6", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "heritage-formal-7", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "heritage-formal-8", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "heritage-formal-9", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "heritage-formal-10", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "heritage-formal-11", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "heritage-formal-12", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "heritage-formal-13", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "heritage-formal-14", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "heritage-formal-15", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "heritage-formal-16", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
    ],
  } as const;

  return <ProductListingPage pageData={pageData} />;
}
