import Image from "next/image";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export type Product = {
  id: string;
  imageSrc: string;
  hoverImageSrc?: string;
};

export type ProductListingPageData = {
  /** Supports `as const` product lists from route files. */
  products: readonly Product[];
};

type ProductListingPageProps = {
  pageData: ProductListingPageData;
};

export default function ProductListingPage({ pageData }: ProductListingPageProps) {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-zinc-50 px-4 py-10 sm:px-6 lg:px-10">
        <section className="mx-auto w-full max-w-[1400px]">


          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {pageData.products.map((product) => (
              <article key={product.id} className="group">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md bg-zinc-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:-translate-y-0.5 group-focus-within:-translate-y-0.5">
                  <Image
                    src={product.imageSrc}
                    alt={`${product.id} image`}
                    fill
                    className="object-cover transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-[1.03] group-focus-within:scale-[1.03]"
                    sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 29vw, (min-width: 640px) 45vw, 92vw"
                  />
                  <Image
                    src={product.hoverImageSrc ?? product.imageSrc}
                    alt={`${product.id} detail image`}
                    fill
                    className="object-cover opacity-0 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:opacity-100 group-focus-within:opacity-100"
                    sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 29vw, (min-width: 640px) 45vw, 92vw"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(112deg,rgba(255,255,255,0)_35%,rgba(255,255,255,0.22)_50%,rgba(255,255,255,0)_65%)] opacity-0 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:opacity-100 group-focus-within:opacity-100" />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-black/0 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:ring-black/10 group-focus-within:ring-black/10" />
                  <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center opacity-0 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:opacity-100 group-focus-within:opacity-100">
                    {/* Border frame: 75% of product image (25% smaller than full image area) */}
                    <div className="relative flex h-[75%] w-[75%] max-h-[75%] max-w-[75%] items-center justify-center bg-black/50">
                      <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-white/80 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-x-100 group-focus-within:scale-x-100" />
                      <span className="absolute inset-y-0 right-0 w-px origin-top scale-y-0 bg-white/80 transition-transform delay-100 duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-y-100 group-focus-within:scale-y-100" />
                      <span className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-white/80 transition-transform delay-200 duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-x-100 group-focus-within:scale-x-100" />
                      <span className="absolute inset-y-0 left-0 w-px origin-bottom scale-y-0 bg-white/80 transition-transform delay-300 duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-y-100 group-focus-within:scale-y-100" />
                      <Image
                        src="/zartash-logo.webp"
                        alt="Zartash logo"
                        width={520}
                        height={148}
                        className="h-auto w-[min(95%,36rem)]"
                      />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
