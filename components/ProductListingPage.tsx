"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { fadeUpVariant, getMotionValue, staggerContainerVariant } from "@/components/motion";
import type { ProductListingItem } from "@/lib/data/catalog";

export type Product = ProductListingItem;

export type ProductListingPageData = {
  /** Supports `as const` product lists from route files. */
  products: readonly Product[];
};

type ProductListingPageProps = {
  pageData: ProductListingPageData;
};

function formatProductName(id: string) {
  return id
    .split("-")
    .filter((part) => part && Number.isNaN(Number(part)))
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function displayName(product: Product) {
  return product.name?.trim() || formatProductName(product.id);
}

export default function ProductListingPage({ pageData }: ProductListingPageProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const modalImages = useMemo(() => {
    if (!selectedProduct) return [];
    const ordered: string[] = [];
    const seen = new Set<string>();
    const push = (url: string | undefined) => {
      if (!url || seen.has(url)) return;
      seen.add(url);
      ordered.push(url);
    };
    push(selectedProduct.imageSrc);
    push(selectedProduct.hoverImageSrc);
    for (const url of selectedProduct.gallerySrcs ?? []) {
      push(url);
    }
    return ordered;
  }, [selectedProduct]);

  const safeActiveIndex =
    modalImages.length > 0 ? Math.min(activeImageIndex, modalImages.length - 1) : 0;
  const currentImage = modalImages[safeActiveIndex] ?? selectedProduct?.imageSrc ?? "";

  const scrollToImage = useCallback((index: number) => {
    const carousel = mobileCarouselRef.current;
    if (!carousel) return;
    carousel.scrollTo({ left: index * carousel.clientWidth, behavior: "smooth" });
  }, []);

  const closeModal = () => {
    setSelectedProduct(null);
    setActiveImageIndex(0);
  };

  useEffect(() => {
    if (!selectedProduct) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProduct]);

  useEffect(() => {
    if (!selectedProduct) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [selectedProduct]);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-zinc-50 px-4 py-10 sm:px-6 lg:px-10">
        <section className="mx-auto w-full max-w-[1400px]">


          <motion.div
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            variants={staggerContainerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
          >
            {pageData.products.map((product) => (
              <motion.article key={product.id} className="group" variants={fadeUpVariant}>
                <button
                  type="button"
                  aria-label={`Open details for ${displayName(product)}`}
                  className="relative w-full text-left"
                  onClick={() => {
                    setSelectedProduct(product);
                    setActiveImageIndex(0);
                  }}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md bg-zinc-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:-translate-y-0.5 group-focus-within:-translate-y-0.5">
                    <Image
                      src={product.imageSrc}
                      alt={`${displayName(product)} image`}
                      fill
                      className="object-cover transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-[1.03] group-focus-within:scale-[1.03]"
                      sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 29vw, (min-width: 640px) 45vw, 92vw"
                    />
                    <Image
                      src={product.hoverImageSrc ?? product.imageSrc}
                      alt={`${displayName(product)} detail image`}
                      fill
                      className="object-cover opacity-0 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:opacity-100 group-focus-within:opacity-100"
                      sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 29vw, (min-width: 640px) 45vw, 92vw"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(112deg,rgba(255,255,255,0)_35%,rgba(255,255,255,0.22)_50%,rgba(255,255,255,0)_65%)] opacity-0 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:opacity-100 group-focus-within:opacity-100" />
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-black/0 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:ring-black/10 group-focus-within:ring-black/10" />
                    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center opacity-0 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:opacity-100 group-focus-within:opacity-100">
                      <div className="relative flex h-[75%] w-[75%] max-h-[75%] max-w-[75%] items-center justify-center bg-black/50">
                        <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-white/80 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-x-100 group-focus-within:scale-x-100" />
                        <span className="absolute inset-y-0 right-0 w-px origin-top scale-y-0 bg-white/80 transition-transform delay-100 duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-y-100 group-focus-within:scale-y-100" />
                        <span className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-white/80 transition-transform delay-200 duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-x-100 group-focus-within:scale-x-100" />
                        <span className="absolute inset-y-0 left-0 w-px origin-bottom scale-y-0 bg-white/80 transition-transform delay-300 duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-y-100 group-focus-within:scale-y-100" />
                        <Image
                          src="/logo.webp"
                          alt="Zartash logo"
                          width={520}
                          height={148}
                          className="h-auto w-[min(82%,28rem)]"
                        />
                      </div>
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </motion.div>
          {pageData.products.length === 0 ? (
            <p className="mt-12 text-center text-sm uppercase tracking-[0.18em] text-zinc-500">
              Coming soon
            </p>
          ) : null}
        </section>
      </main>
      <AnimatePresence>
        {selectedProduct ? (
        <motion.div
          className="fixed inset-0 z-[220] p-4 sm:p-6"
          role="presentation"
          initial={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
          animate={{ opacity: 1 }}
          exit={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
          transition={{ duration: getMotionValue(shouldReduceMotion, 0.22, 0) }}
        >
          <motion.button
            type="button"
            className="absolute inset-0 bg-black/55 backdrop-blur-md"
            aria-label="Close product modal"
            onClick={closeModal}
            initial={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
            animate={{ opacity: 1 }}
            exit={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
            transition={{ duration: getMotionValue(shouldReduceMotion, 0.2, 0) }}
          />
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-label={`${displayName(selectedProduct)} details`}
            className="relative mx-auto flex h-full max-h-[min(92vh,860px)] w-full max-w-5xl flex-col overflow-y-auto rounded-3xl border border-white/20 bg-zinc-950/45 shadow-[0_25px_80px_rgba(0,0,0,0.55)] ring-1 ring-white/10 backdrop-blur-2xl supports-[backdrop-filter]:bg-zinc-950/35 md:flex-row md:overflow-hidden"
            initial={getMotionValue(shouldReduceMotion, { opacity: 0, y: 18, scale: 0.99 }, { opacity: 1, y: 0, scale: 1 })}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={getMotionValue(shouldReduceMotion, { opacity: 0, y: 10, scale: 0.99 }, { opacity: 1, y: 0, scale: 1 })}
            transition={{ duration: getMotionValue(shouldReduceMotion, 0.28, 0) }}
          >
            <div className="relative min-h-[190px] flex-1 bg-black/35 md:min-h-0">
              <button
                type="button"
                onClick={closeModal}
                className="absolute right-3 top-3 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-zinc-100 backdrop-blur-sm transition hover:bg-black/60 md:hidden"
                aria-label="Close product details"
              >
                <span className="text-[1.65rem] leading-none">×</span>
              </button>
              <div
                ref={mobileCarouselRef}
                className="h-full snap-x snap-mandatory overflow-x-auto scroll-smooth md:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                onScroll={(event) => {
                  const target = event.currentTarget;
                  if (!target.clientWidth) return;
                  const nextIndex = Math.round(target.scrollLeft / target.clientWidth);
                  const boundedIndex = Math.max(0, Math.min(nextIndex, modalImages.length - 1));
                  if (boundedIndex !== safeActiveIndex) setActiveImageIndex(boundedIndex);
                }}
              >
                <div className="flex h-full">
                  {modalImages.map((src, index) => (
                    <div key={`${selectedProduct.id}-mobile-${src}-${index}`} className="relative min-w-full snap-start">
                      <Image
                        src={src}
                        alt={`${displayName(selectedProduct)} preview ${index + 1}`}
                        fill
                        sizes="100vw"
                        className="object-contain bg-black"
                        priority={index === 0}
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative hidden h-full md:block">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentImage}
                    className="absolute inset-0"
                    initial={getMotionValue(shouldReduceMotion, { opacity: 0, scale: 1.02 }, { opacity: 1, scale: 1 })}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={getMotionValue(shouldReduceMotion, { opacity: 0, scale: 1.01 }, { opacity: 1, scale: 1 })}
                    transition={{ duration: getMotionValue(shouldReduceMotion, 0.24, 0) }}
                  >
                    <Image
                      src={currentImage}
                      alt={`${displayName(selectedProduct)} preview`}
                      fill
                      sizes="(min-width: 768px) 58vw, 100vw"
                      className="object-contain bg-black"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
              {modalImages.length > 1 ? (
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-1 backdrop-blur-sm md:hidden">
                  {modalImages.map((src, index) => {
                    const isActive = index === safeActiveIndex;
                    return (
                      <button
                        key={`${src}-dot-${index}`}
                        type="button"
                        aria-label={`View image ${index + 1}`}
                        className={`h-1.5 rounded-full transition-all ${isActive ? "w-5 bg-white" : "w-1.5 bg-white/50"}`}
                        onClick={() => {
                          setActiveImageIndex(index);
                          scrollToImage(index);
                        }}
                      />
                    );
                  })}
                </div>
              ) : null}
            </div>

            <div className="flex w-full flex-col border-t border-white/10 p-4 text-zinc-100 md:w-[42%] md:border-l md:border-t-0 md:p-8">
              <button
                type="button"
                onClick={closeModal}
                className="hidden self-end text-zinc-300 transition hover:text-white md:block"
                aria-label="Close product details"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center text-2xl leading-none">×</span>
              </button>

              <p
                className="mt-1 text-[10px] uppercase tracking-[0.35em] text-zinc-300"
                style={{ fontFamily: "__helvetica_973935", fontWeight: 400 }}
              >
                {selectedProduct.detailsEyebrow?.trim() || "Zartash Couture"}
              </p>
              <h2 className="mt-2 font-serif text-3xl uppercase tracking-wide text-white">
                {displayName(selectedProduct)}
              </h2>
              <p className="mt-1 text-sm uppercase tracking-[0.18em] text-zinc-300">
                {selectedProduct.detailsTagline?.trim() || "Made to measure"}
              </p>
              <p className="mt-3 text-sm leading-6 text-zinc-200/90">
                {selectedProduct.description?.trim() ||
                  "Signature tailoring, hand-finished details, and couture-level fabric work crafted for timeless elegance."}
              </p>

              <div className="mt-4 hidden gap-2.5 md:flex">
                {modalImages.map((src, index) => {
                  const isActive = index === safeActiveIndex;
                  return (
                    <button
                      key={`${src}-thumb-${index}`}
                      type="button"
                      aria-label={`Preview image ${index + 1}`}
                      onClick={() => {
                        setActiveImageIndex(index);
                        scrollToImage(index);
                      }}
                      className={`relative h-16 w-12 overflow-hidden rounded-sm border transition ${
                        isActive ? "border-white shadow-[0_0_0_1px_rgba(255,255,255,0.5)]" : "border-white/25"
                      }`}
                    >
                      <Image src={src} alt={`${displayName(selectedProduct)} thumbnail`} fill className="object-cover" />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="mt-5 inline-flex cursor-default items-center justify-center border border-white/60 bg-white/10 px-6 py-3 font-sans text-xs uppercase tracking-[0.3em] text-white md:mt-auto"
              >
                Book now
              </button>
            </div>
          </motion.section>
        </motion.div>
      ) : null}
      </AnimatePresence>
      <Footer />
    </>
  );
}
