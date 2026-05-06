import Footer from "@/components/Footer";
import ProductListingPage from "@/components/ProductListingPage";
import { getProductsForListing } from "@/lib/data/catalog";

export const dynamic = "force-static";
export const revalidate = 300;

export default async function FlorenceFormalPage() {
  const products = await getProductsForListing("florence", "formal");
  const pageData = { products };

  return (
    <>
      <ProductListingPage pageData={pageData} collectionSlug="florence" subcategorySlug="formal" />
      <Footer />
    </>
  );
}
