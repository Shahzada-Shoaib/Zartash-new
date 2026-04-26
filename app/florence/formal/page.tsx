import ProductListingPage from "@/components/ProductListingPage";
import { getProductsForListing } from "@/lib/data/catalog";

export default async function FlorenceFormalPage() {
  const products = await getProductsForListing("florence", "formal");
  const pageData = { products };

  return <ProductListingPage pageData={pageData} />;
}
