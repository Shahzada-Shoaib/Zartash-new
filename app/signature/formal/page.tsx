import Footer from "@/components/Footer";
import ProductListingPage from "@/components/ProductListingPage";
import { getProductsForListing } from "@/lib/data/catalog";

export const dynamic = "force-static";
export const revalidate = 300;

export default async function SignatureFormalPage() {
  const products = await getProductsForListing("signature", "formal");
  const pageData = { products };

  return (
    <>
      <ProductListingPage pageData={pageData} collectionSlug="signature" subcategorySlug="formal" />
      <Footer />
    </>
  );
}
