import ProductListingPage from "@/components/ProductListingPage";
import { getProductsForListing } from "@/lib/data/catalog";

export default async function HeritageBridalPage() {
  const products = await getProductsForListing("heritage", "bridal");
  const pageData = { products };

  return <ProductListingPage pageData={pageData} />;
}
