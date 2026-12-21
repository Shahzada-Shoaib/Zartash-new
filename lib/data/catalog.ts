import { unstable_cache } from "next/cache";
import {
  STOREFRONT_CATALOG_TAG,
  getCollectionTag,
  getListingTag,
} from "@/lib/cache/storefront";
import { query, queryOne, toIsoString, withTransaction } from "@/lib/db";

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

type CollectionRow = {
  id: string;
  name: string;
  slug: string;
  subcategories: CollectionOption["subcategories"] | string;
};

type AdminProductRow = {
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
  created_at: Date | string;
  subcategory_slug: string;
  subcategory_name: string;
  collection_slug: string;
  collection_name: string;
  gallery: AdminProductGalleryImage[] | string | null;
};

function parseJsonArray<T>(value: T[] | string | null | undefined): T[] {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return JSON.parse(value) as T[];
}

export async function getCollectionsWithSubcategories() {
  const rows = await query<CollectionRow>(
    `select
        c.id,
        c.name,
        c.slug,
        coalesce(
          json_agg(
            json_build_object(
              'id', s.id,
              'name', s.name,
              'slug', s.slug,
              'banner_image_url', s.banner_image_url,
              'banner_image_public_id', s.banner_image_public_id
            )
            order by s.name
          ) filter (where s.id is not null),
          '[]'::json
        ) as subcategories
      from collections c
      left join subcategories s on s.collection_id = c.id
      where c.is_active = true
      group by c.id
      order by c.name asc`,
  );

  return rows.map((collection) => ({
    id: collection.id,
    name: collection.name,
    slug: collection.slug,
    subcategories: parseJsonArray(collection.subcategories).sort((a, b) => a.name.localeCompare(b.name)),
  })) as CollectionOption[];
}

export async function createCollection(input: { name: string; slug: string }) {
  await query("insert into collections (name, slug) values ($1, $2)", [input.name, input.slug]);
}

export async function createSubcategory(input: { collectionId: string; name: string; slug: string }) {
  await query(
    "insert into subcategories (collection_id, name, slug) values ($1, $2, $3)",
    [input.collectionId, input.name, input.slug],
  );
}

export async function updateSubcategoryBanner(input: {
  subcategoryId: string;
  bannerImageUrl: string;
  bannerImagePublicId: string;
}) {
  await query(
    `update subcategories
     set banner_image_url = $1, banner_image_public_id = $2
     where id = $3`,
    [input.bannerImageUrl, input.bannerImagePublicId, input.subcategoryId],
  );
}

export async function deleteEmptySubcategory(subcategoryId: string) {
  const countRow = await queryOne<{ count: string }>(
    "select count(*)::text as count from products where subcategory_id = $1",
    [subcategoryId],
  );
  if (Number(countRow?.count ?? 0) > 0) {
    throw new Error("Delete or move this subcategory's products before deleting it.");
  }

  const subcategory = await queryOne<{ banner_image_public_id: string | null }>(
    "select banner_image_public_id from subcategories where id = $1",
    [subcategoryId],
  );
  if (!subcategory) {
    throw new Error("Subcategory not found.");
  }

  await query("delete from subcategories where id = $1", [subcategoryId]);
  return subcategory.banner_image_public_id;
}

function optimizeCloudinaryUrl(src: string, _width: number) {
  return src;
}

export async function getCollectionBanners(
  collectionSlug: string,
  fallbackBanners: { title: string; imageSrc: string; href: string }[],
) {
  const cached = unstable_cache(
    async (slug: string, fallback: { title: string; imageSrc: string; href: string }[]) => {
      const data = await query<{ name: string; slug: string; banner_image_url: string | null }>(
        `select s.name, s.slug, s.banner_image_url
         from subcategories s
         inner join collections c on c.id = s.collection_id
         where c.slug = $1
         order by s.name asc`,
        [slug],
      );

      if (data.length === 0) {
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
  return withTransaction(async (client) => {
    const inserted = await client.query<{ id: string }>(
      `insert into products (
          subcategory_id, name, slug, description, details_eyebrow, details_tagline,
          status, main_image_url, hover_image_url, main_image_public_id, hover_image_public_id
        ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
        returning id`,
      [
        product.subcategory_id,
        product.name,
        product.slug,
        product.description,
        product.details_eyebrow,
        product.details_tagline,
        product.status,
        product.main_image_url,
        product.hover_image_url,
        product.main_image_public_id,
        product.hover_image_public_id,
      ],
    );

    const productId = inserted.rows[0]?.id;
    if (!productId) {
      throw new Error("Failed to create product.");
    }

    for (const image of galleryImages) {
      await client.query(
        `insert into product_images (product_id, image_url, public_id, sort_order)
         values ($1, $2, $3, $4)`,
        [productId, image.image_url, image.public_id, image.sort_order],
      );
    }

    return productId;
  });
}

export async function getProductsForAdmin() {
  const rows = await query<AdminProductRow>(
    `select
        p.id,
        p.subcategory_id,
        p.name,
        p.slug,
        p.description,
        p.details_eyebrow,
        p.details_tagline,
        p.status,
        p.main_image_url,
        p.hover_image_url,
        p.main_image_public_id,
        p.hover_image_public_id,
        p.created_at,
        s.slug as subcategory_slug,
        s.name as subcategory_name,
        c.slug as collection_slug,
        c.name as collection_name,
        coalesce(
          json_agg(
            json_build_object(
              'id', i.id,
              'image_url', i.image_url,
              'public_id', i.public_id,
              'sort_order', i.sort_order
            )
            order by i.sort_order
          ) filter (where i.id is not null),
          '[]'::json
        ) as gallery
      from products p
      inner join subcategories s on s.id = p.subcategory_id
      inner join collections c on c.id = s.collection_id
      left join product_images i on i.product_id = p.id
      group by p.id, s.slug, s.name, c.slug, c.name
      order by p.created_at desc`,
  );

  return rows.map((item) => ({
    id: item.id,
    subcategory_id: item.subcategory_id,
    name: item.name,
    slug: item.slug,
    description: item.description,
    details_eyebrow: item.details_eyebrow ?? null,
    details_tagline: item.details_tagline ?? null,
    status: item.status,
    main_image_url: item.main_image_url,
    hover_image_url: item.hover_image_url,
    main_image_public_id: item.main_image_public_id,
    hover_image_public_id: item.hover_image_public_id,
    created_at: toIsoString(item.created_at),
    subcategory_slug: item.subcategory_slug,
    subcategory_name: item.subcategory_name,
    collection_slug: item.collection_slug,
    collection_name: item.collection_name,
    gallery: parseJsonArray<AdminProductGalleryImage>(item.gallery).sort((a, b) => a.sort_order - b.sort_order),
  })) as AdminProductRecord[];
}

export async function updateProductWithImages(
  product: ProductUpdateInput,
  galleryImages: ProductGalleryInsertInput[],
) {
  await withTransaction(async (client) => {
    await client.query(
      `update products set
          subcategory_id = $1,
          name = $2,
          slug = $3,
          description = $4,
          details_eyebrow = $5,
          details_tagline = $6,
          status = $7,
          main_image_url = $8,
          hover_image_url = $9,
          main_image_public_id = $10,
          hover_image_public_id = $11
        where id = $12`,
      [
        product.subcategory_id,
        product.name,
        product.slug,
        product.description,
        product.details_eyebrow,
        product.details_tagline,
        product.status,
        product.main_image_url,
        product.hover_image_url,
        product.main_image_public_id,
        product.hover_image_public_id,
        product.id,
      ],
    );

    await client.query("delete from product_images where product_id = $1", [product.id]);

    for (const [index, image] of galleryImages.entries()) {
      await client.query(
        `insert into product_images (product_id, image_url, public_id, sort_order)
         values ($1, $2, $3, $4)`,
        [product.id, image.image_url, image.public_id, index],
      );
    }
  });
}

export async function getProductByIdForAdmin(productId: string) {
  const data = await queryOne<{
    id: string;
    main_image_public_id: string | null;
    hover_image_public_id: string | null;
    subcategory_slug: string;
    collection_slug: string;
    gallery_public_ids: string[] | string | null;
  }>(
    `select
        p.id,
        p.main_image_public_id,
        p.hover_image_public_id,
        s.slug as subcategory_slug,
        c.slug as collection_slug,
        coalesce(
          json_agg(i.public_id order by i.sort_order) filter (where i.id is not null),
          '[]'::json
        ) as gallery_public_ids
      from products p
      inner join subcategories s on s.id = p.subcategory_id
      inner join collections c on c.id = s.collection_id
      left join product_images i on i.product_id = p.id
      where p.id = $1
      group by p.id, s.slug, c.slug`,
    [productId],
  );

  if (!data) {
    throw new Error("Product not found.");
  }

  return {
    id: data.id,
    mainImagePublicId: data.main_image_public_id,
    hoverImagePublicId: data.hover_image_public_id,
    collectionSlug: data.collection_slug,
    subcategorySlug: data.subcategory_slug,
    galleryPublicIds: parseJsonArray<string>(data.gallery_public_ids),
  };
}

export async function archiveProduct(productId: string) {
  await query("update products set status = 'archived' where id = $1", [productId]);
}

export async function deleteProduct(productId: string) {
  await query("delete from products where id = $1", [productId]);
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
      const listingRows = await query<{
        slug: string;
        name: string;
        description: string | null;
        details_eyebrow: string | null;
        details_tagline: string | null;
        main_image_url: string;
        hover_image_url: string | null;
      }>(
        `select
            p.slug,
            p.name,
            p.description,
            p.details_eyebrow,
            p.details_tagline,
            p.main_image_url,
            p.hover_image_url
          from products p
          inner join subcategories s on s.id = p.subcategory_id
          inner join collections c on c.id = s.collection_id
          where p.status = 'active'
            and s.slug = $1
            and c.slug = $2
          order by p.created_at desc`,
        [subcategory, collection],
      );

      return listingRows.map((row) => ({
        id: row.slug,
        name: row.name,
        imageSrc: optimizeCloudinaryUrl(row.main_image_url, 800),
        hoverImageSrc: row.hover_image_url ? optimizeCloudinaryUrl(row.hover_image_url, 800) : undefined,
        description: row.description ?? null,
        detailsEyebrow: row.details_eyebrow ?? null,
        detailsTagline: row.details_tagline ?? null,
      }));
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
      const row = await queryOne<{
        slug: string;
        name: string;
        description: string | null;
        details_eyebrow: string | null;
        details_tagline: string | null;
        main_image_url: string;
        hover_image_url: string | null;
        gallery: { image_url: string; sort_order: number }[] | string | null;
      }>(
        `select
            p.slug,
            p.name,
            p.description,
            p.details_eyebrow,
            p.details_tagline,
            p.main_image_url,
            p.hover_image_url,
            coalesce(
              json_agg(
                json_build_object('image_url', i.image_url, 'sort_order', i.sort_order)
                order by i.sort_order
              ) filter (where i.id is not null),
              '[]'::json
            ) as gallery
          from products p
          inner join subcategories s on s.id = p.subcategory_id
          inner join collections c on c.id = s.collection_id
          left join product_images i on i.product_id = p.id
          where p.status = 'active'
            and p.slug = $1
            and s.slug = $2
            and c.slug = $3
          group by p.id`,
        [slug, subcategory, collection],
      );

      if (!row) return null;

      const gallerySrcs = parseJsonArray<{ image_url: string; sort_order: number }>(row.gallery)
        .slice()
        .sort((a, b) => a.sort_order - b.sort_order)
        .map((image) => optimizeCloudinaryUrl(image.image_url, 1800));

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
