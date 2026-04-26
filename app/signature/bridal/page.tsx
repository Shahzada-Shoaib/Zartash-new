import ProductListingPage from "@/components/ProductListingPage";
import { getProductsForListing } from "@/lib/data/catalog";

export default async function SignatureBridalPage() {
  const products = await getProductsForListing("signature", "bridal");
  const pageData = { products };

  return <ProductListingPage pageData={pageData} />;
}
