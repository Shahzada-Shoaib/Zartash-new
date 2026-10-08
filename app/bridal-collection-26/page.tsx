import Footer from "@/components/Footer";
import ProductListingPage from "@/components/ProductListingPage";
import { getProductsForListing } from "@/lib/data/catalog";

export const dynamic = "force-static";
export const revalidate = 300;

export default async function BridalFallWinter2026Page() {
  const products = await getProductsForListing("bridal-fall-winter-2026", "all");

  return (
    <>
      <ProductListingPage
        pageData={{ products }}
        collectionSlug="bridal-fall-winter-2026"
        subcategorySlug="all"
      />
      <Footer />
    </>
  );
}
