import ProductListingPage from "@/components/ProductListingPage";
import { getProductsForListing } from "@/lib/data/catalog";

export default async function HeritageFormalPage() {
  const products = await getProductsForListing("heritage", "formal");
  const pageData = { products };

  return <ProductListingPage pageData={pageData} />;
}
