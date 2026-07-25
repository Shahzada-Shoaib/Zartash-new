import Footer from "@/components/Footer";
import ProductListingPage from "@/components/ProductListingPage";
import { getProductsForListing } from "@/lib/data/catalog";

export const dynamic = "force-static";
export const revalidate = 300;

export default async function RtwPage() {
  const products = await getProductsForListing("rtw", "all");

  return (
    <>
      <ProductListingPage
        pageData={{ products }}
        collectionSlug="rtw"
        subcategorySlug="all"
      />
      <Footer />
    </>
  );
}
