import ProductListingPage from "@/components/ProductListingPage";
import { getProductsForListing } from "@/lib/data/catalog";

export default async function ClassicBridalPage() {
  const products = await getProductsForListing("classic", "bridal");
  const pageData = { products };

  return <ProductListingPage pageData={pageData} />;
}
