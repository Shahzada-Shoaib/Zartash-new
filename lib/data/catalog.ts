import { unstable_cache } from "next/cache";
import {
  STOREFRONT_CATALOG_TAG,
  getCollectionTag,
  getListingTag,
} from "@/lib/cache/storefront";
import { createPublicClient } from "@/lib/supabase/public-server";
import { createClient as createAdminClient } from "@/lib/supabase/server";

const createClient = createAdminClient;

export type CollectionOption = {
  id: string;
  name: string;
  slug: string;
  subcategories: {
    id: string;
    name: string;
    slug: string;
    banner_image_url: string | null;
    banner_image_public_id: string | null;
  }[];
};

export type ProductInsertInput = {
  subcategory_id: string;
  name: string;
  slug: string;
  description: string | null;
  details_eyebrow: string | null;
  details_tagline: string | null;
  status: "draft" | "active" | "archived";
  main_image_url: string;
  hover_image_url: string | null;
  main_image_public_id: string | null;
  hover_image_public_id: string | null;
};

export type ProductGalleryInsertInput = {
  image_url: string;
  public_id: string;
  sort_order: number;
};

export type ProductStatus = "draft" | "active" | "archived";

export type AdminProductGalleryImage = {
  id: string;
  image_url: string;
  public_id: string;
  sort_order: number;
};

export type AdminProductRecord = {
  id: string;
  subcategory_id: string;
  name: string;
  slug: string;
  description: string | null;
  details_eyebrow: string | null;
  details_tagline: string | null;
  status: ProductStatus;
  main_image_url: string;
  hover_image_url: string | null;
  main_image_public_id: string | null;
  hover_image_public_id: string | null;
  created_at: string;
  subcategory_slug: string;
  subcategory_name: string;
  collection_slug: string;
  collection_name: string;
  gallery: AdminProductGalleryImage[];
};

export type ProductUpdateInput = {
  id: string;
  subcategory_id: string;
  name: string;
  slug: string;
  description: string | null;
  details_eyebrow: string | null;
  details_tagline: string | null;
  status: ProductStatus;
  main_image_url: string;
  hover_image_url: string | null;
  main_image_public_id: string | null;
  hover_image_public_id: string | null;
};

export async function getCollectionsWithSubcategories() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("collections")
    .select("id,name,slug,subcategories(id,name,slug,banner_image_url,banner_image_public_id)")
    .eq("is_active", true)
    .order("name", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).map((collection) => ({
    id: collection.id,
    name: collection.name,
    slug: collection.slug,
    subcategories: (collection.subcategories ?? []).sort((a, b) => a.name.localeCompare(b.name)),
  })) as CollectionOption[];
}

export async function createCollection(input: { name: string; slug: string }) {
  const supabase = await createClient();
  const { error } = await supabase.from("collections").insert({
    name: input.name,
    slug: input.slug,
  });
  if (error) {
    throw new Error(error.message);
  }
}

export async function createSubcategory(input: { collectionId: string; name: string; slug: string }) {
  const supabase = await createClient();
  const { error } = await supabase.from("subcategories").insert({
    collection_id: input.collectionId,
    name: input.name,
    slug: input.slug,
  });
  if (error) {
    throw new Error(error.message);
  }
}

export async function updateSubcategoryBanner(input: {
  subcategoryId: string;
  bannerImageUrl: string;
  bannerImagePublicId: string;
}) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("subcategories")
    .update({
      banner_image_url: input.bannerImageUrl,
      banner_image_public_id: input.bannerImagePublicId,
    })
    .eq("id", input.subcategoryId);
  if (error) {
    throw new Error(error.message);
  }
}

export async function deleteEmptySubcategory(subcategoryId: string) {
  const supabase = await createClient();
  const { count, error: countError } = await supabase
    .from("products")
    .select("id", { count: "exact", head: true })
    .eq("subcategory_id", subcategoryId);

  if (countError) {
    throw new Error(countError.message);
  }
  if ((count ?? 0) > 0) {
    throw new Error("Delete or move this subcategory's products before deleting it.");
  }

  const { data: subcategory, error: readError } = await supabase
    .from("subcategories")
    .select("banner_image_public_id")
    .eq("id", subcategoryId)
    .single();
  if (readError) {
    throw new Error(readError.message);
  }

  const { error: deleteError } = await supabase
    .from("subcategories")
    .delete()
    .eq("id", subcategoryId);
  if (deleteError) {
    throw new Error(deleteError.message);
  }

  return subcategory.banner_image_public_id as string | null;
}

function optimizeCloudinaryUrl(src: string, width: number) {
  if (!src.includes("res.cloudinary.com") || src.includes("/upload/f_auto")) {
    return src;
  }
  return src.replace("/upload/", `/upload/f_auto,q_auto,w_${width},c_limit/`);
}

export async function getCollectionBanners(
  collectionSlug: string,
  fallbackBanners: { title: string; imageSrc: string; href: string }[],
) {
  const cached = unstable_cache(
    async (slug: string, fallback: { title: string; imageSrc: string; href: string }[]) => {
      const supabase = createPublicClient();
      const { data, error } = await supabase
        .from("subcategories")
        .select("name,slug,banner_image_url,collections!inner(slug)")
        .eq("collections.slug", slug)
        .order("name", { ascending: true });

      if (error || !data || data.length === 0) {
        return fallback;
      }

      const fallbackBySlug = new Map(
        fallback.map((banner) => [banner.href.split("/").pop() ?? "", banner.imageSrc]),
      );

      return data.map((subcategory) => ({
        title: subcategory.name,
        imageSrc: optimizeCloudinaryUrl(
          subcategory.banner_image_url ??
            fallbackBySlug.get(subcategory.slug) ??
            "/home-page/signature.avif",
          1600,
        ),
        href: `/${slug}/${subcategory.slug}`,
      }));
    },
    ["collection-banners", collectionSlug],
    {
      tags: [STOREFRONT_CATALOG_TAG, getCollectionTag(collectionSlug)],
      revalidate: 300,
    },
  );

  return cached(collectionSlug, fallbackBanners);
}

export async function createProductWithImages(
  product: ProductInsertInput,
  galleryImages: ProductGalleryInsertInput[],
) {
  const supabase = await createClient();
  let { data, error } = await supabase.from("products").insert(product).select("id").single();
  if (error && isMissingOptionalProductColumnsError(error)) {
    if (hasStorefrontModalOverrides(product)) {
      throw new Error(
        "Storefront modal fields are not available in your database yet. Run the latest Supabase migration first.",
      );
    }
    const {
      subcategory_id,
      name,
      slug,
      description,
      status,
      main_image_url,
      hover_image_url,
      main_image_public_id,
      hover_image_public_id,
    } = product;
    ({ data, error } = await supabase
      .from("products")
      .insert({
        subcategory_id,
        name,
        slug,
        description,
        status,
        main_image_url,
        hover_image_url,
        main_image_public_id,
        hover_image_public_id,
      })
      .select("id")
      .single());
  }
  if (error || !data) {
    throw new Error(error?.message ?? "Failed to create product.");
  }

  if (galleryImages.length > 0) {
    const { error: galleryError } = await supabase.from("product_images").insert(
      galleryImages.map((image) => ({
        ...image,
        product_id: data.id,
      })),
    );

    if (galleryError) {
      throw new Error(galleryError.message);
    }
  }

  return data.id;
}

function unwrapJoinedRow<T>(value: T | T[] | null | undefined): T | undefined {
  if (value == null) return undefined;
  return Array.isArray(value) ? value[0] : value;
}

/** Until DB migration adds modal columns, PostgREST errors — retry without them. */
function isMissingOptionalProductColumnsError(error: { message?: string } | null) {
  const msg = error?.message ?? "";
  const isMissingColumnMessage =
    /does not exist/i.test(msg) || /could not find .* in the schema cache/i.test(msg);
  if (!isMissingColumnMessage) return false;
  return (
    msg.includes("details_eyebrow") ||
    msg.includes("details_tagline")
  );
}

function hasStorefrontModalOverrides(input: {
  details_eyebrow?: string | null;
  details_tagline?: string | null;
}) {
  return Boolean(
    input.details_eyebrow?.trim() ||
      input.details_tagline?.trim(),
  );
}

export async function getProductsForAdmin() {
  const supabase = await createClient();
  const selectExtended =
    "id,subcategory_id,name,slug,description,details_eyebrow,details_tagline,status,main_image_url,hover_image_url,main_image_public_id,hover_image_public_id,created_at,subcategories!inner(name,slug,collections!inner(name,slug)),product_images(id,image_url,public_id,sort_order)";
  const selectBase =
    "id,subcategory_id,name,slug,description,status,main_image_url,hover_image_url,main_image_public_id,hover_image_public_id,created_at,subcategories!inner(name,slug,collections!inner(name,slug)),product_images(id,image_url,public_id,sort_order)";

  const firstAdmin = await supabase.from("products").select(selectExtended).order("created_at", { ascending: false });
  let adminRows = firstAdmin.data;
  let adminError = firstAdmin.error;
  if (adminError && isMissingOptionalProductColumnsError(adminError)) {
    const secondAdmin = await supabase.from("products").select(selectBase).order("created_at", { ascending: false });
    adminRows = secondAdmin.data as typeof firstAdmin.data;
    adminError = secondAdmin.error;
  }

  if (adminError) {
    throw new Error(adminError.message);
  }

  return (adminRows ?? []).map((item) => {
    const subcategory = unwrapJoinedRow(item.subcategories);
    const collection = unwrapJoinedRow(subcategory?.collections);
    if (!subcategory || !collection) {
      throw new Error("Product is missing subcategory or collection data.");
    }

    return {
      id: item.id,
      subcategory_id: item.subcategory_id,
      name: item.name,
      slug: item.slug,
      description: item.description,
      details_eyebrow: (item as { details_eyebrow?: string | null }).details_eyebrow ?? null,
      details_tagline: (item as { details_tagline?: string | null }).details_tagline ?? null,
      status: item.status as ProductStatus,
      main_image_url: item.main_image_url,
      hover_image_url: item.hover_image_url,
      main_image_public_id: item.main_image_public_id,
      hover_image_public_id: item.hover_image_public_id,
      created_at: item.created_at,
      subcategory_slug: subcategory.slug,
      subcategory_name: subcategory.name,
      collection_slug: collection.slug,
      collection_name: collection.name,
      gallery: (item.product_images ?? [])
        .map((image) => ({
          id: image.id,
          image_url: image.image_url,
          public_id: image.public_id,
          sort_order: image.sort_order,
        }))
        .sort((a, b) => a.sort_order - b.sort_order),
    };
  }) as AdminProductRecord[];
}

export async function updateProductWithImages(
  product: ProductUpdateInput,
  galleryImages: ProductGalleryInsertInput[],
) {
  const supabase = await createClient();
  const baseUpdate = {
    subcategory_id: product.subcategory_id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    status: product.status,
    main_image_url: product.main_image_url,
    hover_image_url: product.hover_image_url,
    main_image_public_id: product.main_image_public_id,
    hover_image_public_id: product.hover_image_public_id,
  };
  const fullUpdate = {
    ...baseUpdate,
    details_eyebrow: product.details_eyebrow,
    details_tagline: product.details_tagline,
  };

  let { error: productError } = await supabase.from("products").update(fullUpdate).eq("id", product.id);
  if (productError && isMissingOptionalProductColumnsError(productError)) {
    if (hasStorefrontModalOverrides(product)) {
      throw new Error(
        "Storefront modal fields are not available in your database yet. Run the latest Supabase migration first.",
      );
    }
    ({ error: productError } = await supabase.from("products").update(baseUpdate).eq("id", product.id));
  }

  if (productError) {
    throw new Error(productError.message);
  }

  const { error: deleteGalleryError } = await supabase
    .from("product_images")
    .delete()
    .eq("product_id", product.id);

  if (deleteGalleryError) {
    throw new Error(deleteGalleryError.message);
  }

  if (galleryImages.length > 0) {
    const { error: insertGalleryError } = await supabase.from("product_images").insert(
      galleryImages.map((image, index) => ({
        product_id: product.id,
        image_url: image.image_url,
        public_id: image.public_id,
        sort_order: index,
      })),
    );

    if (insertGalleryError) {
      throw new Error(insertGalleryError.message);
    }
  }
}

export async function getProductByIdForAdmin(productId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(
      "id,main_image_public_id,hover_image_public_id,product_images(id,public_id),subcategories!inner(slug,collections!inner(slug))",
    )
    .eq("id", productId)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  const subcategory = unwrapJoinedRow(data.subcategories);
  const collection = unwrapJoinedRow(subcategory?.collections);
  if (!subcategory || !collection) {
    throw new Error("Product is missing subcategory or collection data.");
  }

  return {
    id: data.id,
    mainImagePublicId: data.main_image_public_id,
    hoverImagePublicId: data.hover_image_public_id,
    collectionSlug: collection.slug,
    subcategorySlug: subcategory.slug,
    galleryPublicIds: (data.product_images ?? []).map((image) => image.public_id),
  };
}

export async function archiveProduct(productId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("products").update({ status: "archived" }).eq("id", productId);
  if (error) {
    throw new Error(error.message);
  }
}

export async function deleteProduct(productId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("products").delete().eq("id", productId);
  if (error) {
    throw new Error(error.message);
  }
}

export type ProductListingItem = {
  id: string;
  name: string;
  imageSrc: string;
  hoverImageSrc?: string;
  description: string | null;
  detailsEyebrow: string | null;
  detailsTagline: string | null;
};

export type ProductModalDetails = {
  id: string;
  name: string;
  imageSrc: string;
  hoverImageSrc?: string;
  gallerySrcs: string[];
  description: string | null;
  detailsEyebrow: string | null;
  detailsTagline: string | null;
};

export async function getProductsForListing(
  collectionSlug: string,
  subcategorySlug: string,
): Promise<ProductListingItem[]> {
  const cached = unstable_cache(
    async (collection: string, subcategory: string): Promise<ProductListingItem[]> => {
      const supabase = createPublicClient();
      const selectExtended =
        "slug,name,description,details_eyebrow,details_tagline,main_image_url,hover_image_url,subcategories!inner(slug,collections!inner(slug))";
      const selectBase =
        "slug,name,description,main_image_url,hover_image_url,subcategories!inner(slug,collections!inner(slug))";

      const firstListing = await supabase
        .from("products")
        .select(selectExtended)
        .eq("status", "active")
        .eq("subcategories.slug", subcategory)
        .eq("subcategories.collections.slug", collection)
        .order("created_at", { ascending: false });
      let listingRows = firstListing.data;
      let listingError = firstListing.error;
      if (listingError && isMissingOptionalProductColumnsError(listingError)) {
        const secondListing = await supabase
          .from("products")
          .select(selectBase)
          .eq("status", "active")
          .eq("subcategories.slug", subcategory)
          .eq("subcategories.collections.slug", collection)
          .order("created_at", { ascending: false });
        listingRows = secondListing.data as typeof firstListing.data;
        listingError = secondListing.error;
      }

      if (listingError) {
        throw new Error(listingError.message);
      }

      return (listingRows ?? []).map((item) => {
        const row = item as {
          slug: string;
          name: string;
          description: string | null;
          details_eyebrow?: string | null;
          details_tagline?: string | null;
          main_image_url: string;
          hover_image_url: string | null;
        };
        return {
          id: row.slug,
          name: row.name,
          imageSrc: optimizeCloudinaryUrl(row.main_image_url, 800),
          hoverImageSrc: row.hover_image_url ? optimizeCloudinaryUrl(row.hover_image_url, 800) : undefined,
          description: row.description ?? null,
          detailsEyebrow: row.details_eyebrow ?? null,
          detailsTagline: row.details_tagline ?? null,
        };
      });
    },
    ["products-for-listing", collectionSlug, subcategorySlug],
    {
      tags: [STOREFRONT_CATALOG_TAG, getListingTag(collectionSlug, subcategorySlug)],
      revalidate: 300,
    },
  );

  return cached(collectionSlug, subcategorySlug);
}

export async function getProductModalDetails(
  collectionSlug: string,
  subcategorySlug: string,
  productSlug: string,
): Promise<ProductModalDetails | null> {
  const cached = unstable_cache(
    async (collection: string, subcategory: string, slug: string): Promise<ProductModalDetails | null> => {
      const supabase = createPublicClient();
      const selectExtended =
        "slug,name,description,details_eyebrow,details_tagline,main_image_url,hover_image_url,product_images(image_url,sort_order),subcategories!inner(slug,collections!inner(slug))";
      const selectBase =
        "slug,name,description,main_image_url,hover_image_url,product_images(image_url,sort_order),subcategories!inner(slug,collections!inner(slug))";

      const first = await supabase
        .from("products")
        .select(selectExtended)
        .eq("status", "active")
        .eq("slug", slug)
        .eq("subcategories.slug", subcategory)
        .eq("subcategories.collections.slug", collection)
        .maybeSingle();

      let row = first.data as {
        slug: string;
        name: string;
        description: string | null;
        details_eyebrow?: string | null;
        details_tagline?: string | null;
        main_image_url: string;
        hover_image_url: string | null;
        product_images?: { image_url: string; sort_order: number }[];
      } | null;
      let listingError = first.error;

      if (listingError && isMissingOptionalProductColumnsError(listingError)) {
        const second = await supabase
          .from("products")
          .select(selectBase)
          .eq("status", "active")
          .eq("slug", slug)
          .eq("subcategories.slug", subcategory)
          .eq("subcategories.collections.slug", collection)
          .maybeSingle();
        row = second.data as typeof row;
        listingError = second.error;
      }

      if (listingError) throw new Error(listingError.message);
      if (!row) return null;

      const gallerySrcs = (row.product_images ?? [])
        .slice()
        .sort((a, b) => a.sort_order - b.sort_order)
        .map((r) => optimizeCloudinaryUrl(r.image_url, 1800));

      return {
        id: row.slug,
        name: row.name,
        imageSrc: optimizeCloudinaryUrl(row.main_image_url, 1600),
        hoverImageSrc: row.hover_image_url ? optimizeCloudinaryUrl(row.hover_image_url, 1600) : undefined,
        gallerySrcs,
        description: row.description ?? null,
        detailsEyebrow: row.details_eyebrow ?? null,
        detailsTagline: row.details_tagline ?? null,
      };
    },
    ["product-modal-details", collectionSlug, subcategorySlug, productSlug],
    {
      tags: [STOREFRONT_CATALOG_TAG, getListingTag(collectionSlug, subcategorySlug)],
      revalidate: 300,
    },
  );

  return cached(collectionSlug, subcategorySlug, productSlug);
}
