import ProductListingPage from "@/components/ProductListingPage";
import { getProductsForListing } from "@/lib/data/catalog";

export default async function ClassicFormalPage() {
  const products = await getProductsForListing("classic", "formal");
  const pageData = { products };

  return <ProductListingPage pageData={pageData} />;
}
