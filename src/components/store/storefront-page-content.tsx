"use client";

import { ProductCard } from "@/components/product-card";
import { collections } from "@/data/collections";
import type { Product, Seller } from "@/types";
import { useSellerPromoTools } from "./seller-promo-tools-provider";
import { StorefrontDetails } from "./storefront-details";
import { StorefrontHero } from "./storefront-hero";

interface StorefrontPageContentProps {
  seller: Seller;
  sellerProducts: Product[];
}

export function StorefrontPageContent({
  seller,
  sellerProducts,
}: StorefrontPageContentProps) {
  const { getStorefront } = useSellerPromoTools();
  const storefront = getStorefront(seller);
  const mergedSeller = {
    ...seller,
    storefront,
  };

  const featuredProducts = storefront.featuredProductIds.length > 0
    ? sellerProducts.filter((product) => storefront.featuredProductIds.includes(product.id))
    : sellerProducts.slice(0, 3);

  const curatedProducts = featuredProducts.length > 0 ? featuredProducts : sellerProducts.slice(0, 3);
  const newestProducts = sellerProducts
    .filter((product) => product.badge === "new" || product.badge === "new-color")
    .slice(0, 4);
  const browseProducts = sellerProducts.slice(0, 8);
  const featuredCollection = collections.find((collection) => collection.slug === storefront.featuredCollection);
  const categoryCounts = sellerProducts.reduce<Record<string, number>>((acc, product) => {
    acc[product.productCategory] = (acc[product.productCategory] ?? 0) + 1;
    return acc;
  }, {});
  const topCategories = Object.entries(categoryCounts)
    .sort(([, leftCount], [, rightCount]) => rightCount - leftCount)
    .slice(0, 3);

  return (
    <>
      <StorefrontHero seller={mergedSeller} productCount={sellerProducts.length} />

      <StorefrontDetails seller={mergedSeller} />

      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-10">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(260px,0.7fr)]">
          <div className="rounded-[32px] bg-white p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-warm-gray mb-3">
              Featured Edit
            </p>
            <h2 className="text-2xl md:text-3xl font-light text-charcoal mb-3">
              Start with the pieces this store wants you to see first
            </h2>
            <p className="text-[15px] leading-7 text-charcoal/75 max-w-2xl mb-8">
              A dedicated storefront lets the seller guide buyers toward key launches, strongest
              SKUs, and a more branded shopping story than a standard marketplace listing.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-8">
              {curatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          <aside className="rounded-[32px] border border-black/8 bg-white p-6 md:p-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-warm-gray mb-4">
              Store Snapshot
            </p>
            <div className="space-y-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-warm-gray mb-1">Featured collection</p>
                <p className="text-lg text-charcoal">
                  {featuredCollection?.name ?? "Marketplace edit"}
                </p>
              </div>

              <div className="border-t border-black/8 pt-5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-warm-gray mb-3">Top categories</p>
                <div className="space-y-3">
                  {topCategories.map(([category, count]) => (
                    <div key={category} className="flex items-center justify-between text-sm text-charcoal">
                      <span className="capitalize">{category}</span>
                      <span className="text-warm-gray">{count}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-black/8 pt-5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-warm-gray mb-3">Store promise</p>
                <p className="text-sm leading-6 text-charcoal/72">
                  {storefront.promoMessage ?? "Branded destination, clearer trust signals, and curated discovery inside the marketplace."}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {storefront.highlightNewArrivals !== false && newestProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 pb-10">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-warm-gray mb-2">
                New From {seller.name}
              </p>
              <h2 className="text-2xl md:text-3xl font-light text-charcoal">
                Fresh arrivals from this storefront
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-5 gap-y-8">
            {newestProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-16">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-warm-gray mb-2">
              Full Assortment
            </p>
            <h2 className="text-2xl md:text-3xl font-light text-charcoal">
              Browse everything from {seller.name}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-5 gap-y-8">
          {browseProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
