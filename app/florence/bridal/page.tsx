import ProductListingPage from "@/components/ProductListingPage";
import { getProductsForListing } from "@/lib/data/catalog";

export default async function FlorenceBridalPage() {
  const products = await getProductsForListing("florence", "bridal");
  const pageData = { products };

  return <ProductListingPage pageData={pageData} />;
}
