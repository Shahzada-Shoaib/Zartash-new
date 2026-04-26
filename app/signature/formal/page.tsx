import ProductListingPage from "@/components/ProductListingPage";
import { getProductsForListing } from "@/lib/data/catalog";

export default async function SignatureFormalPage() {
  const products = await getProductsForListing("signature", "formal");
  const pageData = { products };

  return <ProductListingPage pageData={pageData} />;
}
