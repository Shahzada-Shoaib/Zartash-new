import Footer from "@/components/Footer";
import ProductListingPage from "@/components/ProductListingPage";
import { getProductsForListing } from "@/lib/data/catalog";

export const dynamic = "force-static";
export const revalidate = 300;

export default async function HeritageFormalPage() {
  const products = await getProductsForListing("heritage", "formal");
  const pageData = { products };

  return (
    <>
      <ProductListingPage pageData={pageData} collectionSlug="heritage" subcategorySlug="formal" />
      <Footer />
    </>
  );
}
