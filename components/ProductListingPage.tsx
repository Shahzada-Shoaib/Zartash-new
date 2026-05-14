"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getMotionValue } from "@/components/motion";
import type { ProductListingItem, ProductModalDetails } from "@/lib/data/catalog";

export type Product = ProductListingItem;

export type ProductListingPageData = {
  /** Supports `as const` product lists from route files. */
  products: readonly Product[];
};

type ProductListingPageProps = {
  pageData: ProductListingPageData;
  collectionSlug: string;
  subcategorySlug: string;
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

function ProductListingPageInner({
  pageData,
  collectionSlug,
  subcategorySlug,
}: ProductListingPageProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const MODAL_FADE_DURATION = 0.14;
  const MODAL_PANEL_DURATION = 0.18;
  const MODAL_IMAGE_DURATION = 0.14;

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [modalDetailsById, setModalDetailsById] = useState<Record<string, ProductModalDetails | undefined>>({});
  const [loadingModalId, setLoadingModalId] = useState<string | null>(null);
  const inFlightRef = useRef(new Set<string>());
  const preloadedImageUrlsRef = useRef(new Set<string>());
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const selectedModalDetails = selectedProduct ? modalDetailsById[selectedProduct.id] : undefined;

  const toFallbackDetails = useCallback((product: Product): ProductModalDetails => {
    return {
      id: product.id,
      name: product.name,
      imageSrc: product.imageSrc,
      hoverImageSrc: product.hoverImageSrc,
      gallerySrcs: [],
      description: product.description,
      detailsEyebrow: product.detailsEyebrow,
      detailsTagline: product.detailsTagline,
    };
  }, []);

  const preloadImage = useCallback(async (url: string | undefined) => {
    if (!url || preloadedImageUrlsRef.current.has(url)) return;

    await new Promise<void>((resolve) => {
      const img = new window.Image();
      img.src = url;
      if (img.complete) {
        preloadedImageUrlsRef.current.add(url);
        resolve();
        return;
      }
      img.onload = () => {
        preloadedImageUrlsRef.current.add(url);
        resolve();
      };
      img.onerror = () => resolve();
    });
  }, []);

  const preloadPrimaryImages = useCallback(
    async (product: Product) => {
      await Promise.all([
        preloadImage(product.imageSrc),
        preloadImage(product.hoverImageSrc),
      ]);
    },
    [preloadImage],
  );

  const fetchModalDetails = useCallback(
    async (product: Product) => {
      const productId = product.id;
      if (inFlightRef.current.has(productId) || modalDetailsById[productId] !== undefined) return;

      inFlightRef.current.add(productId);
      setLoadingModalId((current) => (current ?? productId));

      try {
        const response = await fetch(
          `/api/storefront/products/${collectionSlug}/${subcategorySlug}/${productId}`,
          { cache: "force-cache" },
        );
        if (!response.ok) {
          throw new Error("Failed to load product details.");
        }
        const payload = (await response.json()) as { ok: boolean; product: ProductModalDetails };
        setModalDetailsById((prev) => ({ ...prev, [productId]: payload.product }));
        void Promise.all(
          payload.product.gallerySrcs.map((src) => preloadImage(src)),
        );
      } catch {
        setModalDetailsById((prev) => ({ ...prev, [productId]: toFallbackDetails(product) }));
      } finally {
        inFlightRef.current.delete(productId);
        setLoadingModalId((current) => (current === productId ? null : current));
      }
    },
    [collectionSlug, modalDetailsById, preloadImage, subcategorySlug, toFallbackDetails],
  );

  const modalImages = useMemo(() => {
    if (!selectedProduct) return [];
    const ordered: string[] = [];
    const seen = new Set<string>();
    const push = (url: string | undefined) => {
      if (!url || seen.has(url)) return;
      seen.add(url);
      ordered.push(url);
    };
    // Keep first two images stable to avoid modal "jerk" on API swap.
    push(selectedProduct.imageSrc);
    push(selectedProduct.hoverImageSrc);
    for (const url of selectedModalDetails?.gallerySrcs ?? []) {
      push(url);
    }
    return ordered;
  }, [selectedProduct, selectedModalDetails]);

  const bookWhatsAppHref = useMemo(() => {
    const phone = "923205712222";
    if (!selectedProduct) return `https://wa.me/${phone}`;
    const productPageUrl = `${window.location.origin}${pathname}?product=${encodeURIComponent(selectedProduct.id)}`;
    const text = `Hello — I'd like to enquire about this piece: ${productPageUrl} (${displayName(selectedProduct)}). Please advise. Thank you.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  }, [selectedProduct, pathname]);

  const safeActiveIndex =
    modalImages.length > 0 ? Math.min(activeImageIndex, modalImages.length - 1) : 0;
  const currentImage = modalImages[safeActiveIndex] ?? selectedProduct?.imageSrc ?? "";

  const scrollToImage = useCallback((index: number) => {
    const carousel = mobileCarouselRef.current;
    if (!carousel) return;
    carousel.scrollTo({ left: index * carousel.clientWidth, behavior: "smooth" });
  }, []);

  const closeModal = useCallback(() => {
    setSelectedProduct(null);
    setActiveImageIndex(0);
    if (!searchParams.has("product")) return;
    const next = new URLSearchParams(searchParams.toString());
    next.delete("product");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [pathname, router, searchParams]);

  const productIdFromUrl = searchParams.get("product");

  useEffect(() => {
    if (!productIdFromUrl) {
      setSelectedProduct(null);
      return;
    }
    const match = pageData.products.find((p) => p.id === productIdFromUrl);
    if (match) {
      setSelectedProduct((prev) => (prev?.id === productIdFromUrl ? prev : match));
      return;
    }
    router.replace(pathname, { scroll: false });
  }, [pageData.products, pathname, productIdFromUrl, router]);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [productIdFromUrl]);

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
    void fetchModalDetails(selectedProduct);
    void preloadPrimaryImages(selectedProduct);
  }, [fetchModalDetails, preloadPrimaryImages, selectedProduct]);

  useEffect(() => {
    let cancelled = false;

    const warmCache = async () => {
      for (const product of pageData.products) {
        if (cancelled) return;
        await preloadPrimaryImages(product);
      }
    };

    const schedule = () => {
      void warmCache();
    };

    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(schedule, { timeout: 1200 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }

    const timeoutId = globalThis.setTimeout(schedule, 300);
    return () => {
      cancelled = true;
      globalThis.clearTimeout(timeoutId);
    };
  }, [pageData.products, preloadPrimaryImages]);

  useEffect(() => {
    if (!selectedProduct) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [closeModal, selectedProduct]);

  return (
    <>
      <main className="min-h-screen bg-zinc-50 px-4 py-10 sm:px-6 lg:px-10">
        <section className="mx-auto w-full max-w-[1400px]">


          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {pageData.products.map((product, index) => (
              <article key={product.id} className="group">
                <button
                  type="button"
                  aria-label={`Open details for ${displayName(product)}`}
                  className="relative w-full text-left"
                  onPointerEnter={() => {
                    void preloadPrimaryImages(product);
                    void fetchModalDetails(product);
                  }}
                  onTouchStart={() => {
                    void preloadPrimaryImages(product);
                    void fetchModalDetails(product);
                  }}
                  onFocus={() => {
                    void preloadPrimaryImages(product);
                    void fetchModalDetails(product);
                  }}
                  onClick={() => {
                    void preloadPrimaryImages(product);
                    void fetchModalDetails(product);
                    router.replace(
                      `${pathname}?product=${encodeURIComponent(product.id)}`,
                      { scroll: false },
                    );
                  }}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md bg-zinc-100">
                    <Image
                      src={product.imageSrc}
                      alt={`${displayName(product)} image`}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 29vw, (min-width: 640px) 45vw, 92vw"
                      priority={index < 8}
                    />
                    <Image
                      src={product.hoverImageSrc ?? product.imageSrc}
                      alt={`${displayName(product)} detail image`}
                      fill
                      className="object-cover opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
                      sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 29vw, (min-width: 640px) 45vw, 92vw"
                      loading="lazy"
                      fetchPriority="low"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(112deg,rgba(255,255,255,0)_35%,rgba(255,255,255,0.22)_50%,rgba(255,255,255,0)_65%)] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100" />
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-black/0 group-hover:ring-black/10 group-focus-within:ring-black/10" />
                  </div>
                </button>
              </article>
            ))}
          </div>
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
          transition={{ duration: getMotionValue(shouldReduceMotion, MODAL_FADE_DURATION, 0) }}
        >
          <motion.button
            type="button"
            className="absolute inset-0 bg-black/55 backdrop-blur-md"
            aria-label="Close product modal"
            onClick={closeModal}
            initial={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
            animate={{ opacity: 1 }}
            exit={getMotionValue(shouldReduceMotion, { opacity: 0 }, { opacity: 1 })}
            transition={{ duration: getMotionValue(shouldReduceMotion, MODAL_FADE_DURATION, 0) }}
          />
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-label={`${displayName(selectedProduct)} details`}
            className="relative mx-auto flex h-full max-h-[min(92vh,860px)] w-full max-w-5xl flex-col overflow-y-auto rounded-3xl border border-white/20 bg-zinc-950/45 shadow-[0_25px_80px_rgba(0,0,0,0.55)] ring-1 ring-white/10 backdrop-blur-2xl supports-[backdrop-filter]:bg-zinc-950/35 md:flex-row md:overflow-hidden"
            initial={getMotionValue(shouldReduceMotion, { opacity: 0, y: 18, scale: 0.99 }, { opacity: 1, y: 0, scale: 1 })}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={getMotionValue(shouldReduceMotion, { opacity: 0, y: 10, scale: 0.99 }, { opacity: 1, y: 0, scale: 1 })}
            transition={{ duration: getMotionValue(shouldReduceMotion, MODAL_PANEL_DURATION, 0) }}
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
                <AnimatePresence>
                  <motion.div
                    key={currentImage}
                    className="absolute inset-0"
                    initial={getMotionValue(shouldReduceMotion, { opacity: 0, scale: 1.02 }, { opacity: 1, scale: 1 })}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={getMotionValue(shouldReduceMotion, { opacity: 0, scale: 1.01 }, { opacity: 1, scale: 1 })}
                    transition={{ duration: getMotionValue(shouldReduceMotion, MODAL_IMAGE_DURATION, 0) }}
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
                {(selectedProduct.detailsEyebrow)?.trim() ||
                  "Zartash Couture"}
              </p>
              {/* <h2 className="mt-2 font-serif text-3xl uppercase tracking-wide text-white">
                {displayName(selectedProduct)}
              </h2> */}
              {/* <p className="mt-1 text-sm uppercase tracking-[0.18em] text-zinc-300">
                {(selectedProduct.detailsTagline)?.trim() ||
                  "Made to measure"}
              </p> */}
              <p className="mt-3 text-sm leading-6 text-zinc-200/90">
                {(selectedProduct.description)?.trim() ||
                  "Signature tailoring, hand-finished details, and couture-level fabric work crafted for timeless elegance."}
              </p>
              {loadingModalId === selectedProduct.id ? (
                <p className="mt-2 text-[10px] uppercase tracking-[0.24em] text-zinc-400">
                  Loading gallery...
                </p>
              ) : null}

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
                      <Image
                        src={src}
                        alt={`${displayName(selectedProduct)} thumbnail`}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
                {loadingModalId === selectedProduct.id ? (
                  <div className="h-16 w-12 animate-pulse rounded-sm border border-white/10 bg-white/10" />
                ) : null}
              </div>

              <a
                href={bookWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center border border-white/60 bg-white/10 px-6 py-3 font-sans text-xs uppercase tracking-[0.3em] text-white transition hover:bg-white/20 md:mt-auto"
              >
                Book now
              </a>
            </div>
          </motion.section>
        </motion.div>
      ) : null}
      </AnimatePresence>
    </>
  );
}

export default function ProductListingPage(props: ProductListingPageProps) {
  return (
    <Suspense fallback={null}>
      <ProductListingPageInner {...props} />
    </Suspense>
  );
}
