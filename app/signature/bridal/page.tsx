import ProductListingPage from "@/components/ProductListingPage";

export default function SignatureBridalPage() {
  const pageData = {
    products: [
      { id: "sig-bridal-1", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "sig-bridal-2", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "sig-bridal-3", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "sig-bridal-4", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "sig-bridal-5", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "sig-bridal-6", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "sig-bridal-7", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "sig-bridal-8", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "sig-bridal-9", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "sig-bridal-10", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "sig-bridal-11", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "sig-bridal-12", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "sig-bridal-13", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
      { id: "sig-bridal-14", imageSrc: "/home-page/RON03975.JPG", hoverImageSrc: "/home-page/bridal heritage.JPG" },
      { id: "sig-bridal-15", imageSrc: "/home-page/bridal heritage.JPG", hoverImageSrc: "/home-page/signature.JPG" },
      { id: "sig-bridal-16", imageSrc: "/home-page/signature.JPG", hoverImageSrc: "/home-page/RON03975.JPG" },
    ],
  } as const;

  return <ProductListingPage pageData={pageData} />;
}
