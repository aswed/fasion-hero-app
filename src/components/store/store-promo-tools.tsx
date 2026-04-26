"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { collections } from "@/data/collections";
import type { Product, Seller } from "@/types";
import { useSellerPromoTools } from "./seller-promo-tools-provider";

interface StorePromoToolsProps {
  seller: Seller;
  products: Product[];
}

export function StorePromoTools({ seller, products }: StorePromoToolsProps) {
  const { getStorefront, updateStorefront, resetStorefront } = useSellerPromoTools();
  const storefront = getStorefront(seller);
  const [announcement, setAnnouncement] = useState(storefront.announcement);
  const [promoLabel, setPromoLabel] = useState(storefront.promoLabel ?? "");
  const [promoMessage, setPromoMessage] = useState(storefront.promoMessage ?? "");
  const [featuredCollection, setFeaturedCollection] = useState(storefront.featuredCollection);
  const [featuredProductIds, setFeaturedProductIds] = useState<string[]>(storefront.featuredProductIds);
  const [highlightNewArrivals, setHighlightNewArrivals] = useState(storefront.highlightNewArrivals !== false);
  const [saved, setSaved] = useState(false);

  const collectionOptions = useMemo(() => {
    const sellerCollectionSlugs = new Set(products.flatMap((product) => product.collections));
    return collections.filter((collection) => sellerCollectionSlugs.has(collection.slug) || collection.slug === "all");
  }, [products]);

  function toggleFeaturedProduct(productId: string) {
    setFeaturedProductIds((current) => {
      if (current.includes(productId)) {
        return current.filter((id) => id !== productId);
      }
      if (current.length >= 3) {
        return current;
      }
      return [...current, productId];
    });
  }

  function handleSave() {
    updateStorefront(seller.slug, {
      announcement: announcement.trim() || seller.storefront.announcement,
      promoLabel: promoLabel.trim() || seller.storefront.promoLabel,
      promoMessage: promoMessage.trim() || seller.storefront.promoMessage,
      featuredCollection,
      featuredProductIds,
      highlightNewArrivals,
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  }

  function handleReset() {
    resetStorefront(seller.slug);
    setAnnouncement(seller.storefront.announcement);
    setPromoLabel(seller.storefront.promoLabel ?? "");
    setPromoMessage(seller.storefront.promoMessage ?? "");
    setFeaturedCollection(seller.storefront.featuredCollection);
    setFeaturedProductIds(seller.storefront.featuredProductIds);
    setHighlightNewArrivals(seller.storefront.highlightNewArrivals !== false);
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] mt-8">
      <div className="rounded-[32px] bg-white p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-warm-gray mb-2">Promo tools</p>
            <h2 className="text-2xl md:text-3xl font-light text-charcoal">Shape what buyers see first</h2>
          </div>
          <p className="text-[12px] text-warm-gray">Changes are saved locally for this demo</p>
        </div>

        <div className="space-y-6">
          <div>
            <label htmlFor="announcement" className="block text-[11px] font-medium uppercase tracking-[0.16em] text-warm-gray mb-2">
              Store announcement
            </label>
            <textarea
              id="announcement"
              value={announcement}
              onChange={(event) => setAnnouncement(event.target.value)}
              rows={3}
              className="w-full rounded-2xl border border-black/10 bg-cream-light px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="promo-label" className="block text-[11px] font-medium uppercase tracking-[0.16em] text-warm-gray mb-2">
                Campaign label
              </label>
              <input
                id="promo-label"
                value={promoLabel}
                onChange={(event) => setPromoLabel(event.target.value)}
                className="w-full rounded-full border border-black/10 bg-cream-light px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
              />
            </div>

            <div>
              <label htmlFor="featured-collection" className="block text-[11px] font-medium uppercase tracking-[0.16em] text-warm-gray mb-2">
                Featured collection
              </label>
              <select
                id="featured-collection"
                value={featuredCollection}
                onChange={(event) => setFeaturedCollection(event.target.value)}
                className="w-full rounded-full border border-black/10 bg-cream-light px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
              >
                {collectionOptions.map((collection) => (
                  <option key={collection.slug} value={collection.slug}>
                    {collection.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="promo-message" className="block text-[11px] font-medium uppercase tracking-[0.16em] text-warm-gray mb-2">
              Short promo message
            </label>
            <textarea
              id="promo-message"
              value={promoMessage}
              onChange={(event) => setPromoMessage(event.target.value)}
              rows={2}
              className="w-full rounded-2xl border border-black/10 bg-cream-light px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-4 mb-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-warm-gray">
                Featured products
              </p>
              <p className="text-[11px] text-warm-gray">{featuredProductIds.length}/3 selected</p>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {products.slice(0, 8).map((product) => {
                const checked = featuredProductIds.includes(product.id);
                const disableUnchecked = !checked && featuredProductIds.length >= 3;
                return (
                  <label
                    key={product.id}
                    className={`rounded-2xl border px-4 py-4 transition-colors ${
                      checked
                        ? "border-charcoal bg-charcoal text-white"
                        : "border-black/8 bg-white text-charcoal"
                    } ${disableUnchecked ? "opacity-45" : "cursor-pointer"}`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        disabled={disableUnchecked}
                        onChange={() => toggleFeaturedProduct(product.id)}
                        className="mt-1"
                      />
                      <div>
                        <p className="text-sm font-medium">{product.name}</p>
                        <p className={`text-[12px] mt-1 ${checked ? "text-white/70" : "text-warm-gray"}`}>
                          {product.price} zl
                        </p>
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          <label className="flex items-center justify-between rounded-2xl border border-black/8 bg-cream-light px-4 py-4 cursor-pointer">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-warm-gray mb-1">
                New drop spotlight
              </p>
              <p className="text-sm text-charcoal/74">
                Show or hide the dedicated new arrivals block on the storefront.
              </p>
            </div>
            <input
              type="checkbox"
              checked={highlightNewArrivals}
              onChange={(event) => setHighlightNewArrivals(event.target.checked)}
              className="h-4 w-4"
            />
          </label>
        </div>
      </div>

      <aside className="rounded-[32px] border border-black/8 bg-cream-light p-6 md:p-8">
        <p className="text-[11px] uppercase tracking-[0.2em] text-warm-gray mb-2">Live setup</p>
        <h2 className="text-2xl font-light text-charcoal mb-5">What this unlocks</h2>

        <div className="space-y-4">
          <div className="rounded-2xl bg-white px-4 py-4">
            <p className="text-[10px] uppercase tracking-[0.16em] text-warm-gray mb-2">Storefront label</p>
            <p className="text-sm text-charcoal">{promoLabel || "No campaign label set"}</p>
          </div>
          <div className="rounded-2xl bg-white px-4 py-4">
            <p className="text-[10px] uppercase tracking-[0.16em] text-warm-gray mb-2">Featured collection</p>
            <p className="text-sm text-charcoal">
              {collectionOptions.find((collection) => collection.slug === featuredCollection)?.name ?? "Marketplace edit"}
            </p>
          </div>
          <div className="rounded-2xl bg-white px-4 py-4">
            <p className="text-[10px] uppercase tracking-[0.16em] text-warm-gray mb-2">Selected SKUs</p>
            <div className="space-y-2">
              {products
                .filter((product) => featuredProductIds.includes(product.id))
                .map((product) => (
                  <p key={product.id} className="text-sm text-charcoal">{product.name}</p>
                ))}
              {featuredProductIds.length === 0 && (
                <p className="text-sm text-charcoal/68">No featured products selected yet.</p>
              )}
            </div>
          </div>
          <div className="rounded-2xl bg-white px-4 py-4">
            <p className="text-[10px] uppercase tracking-[0.16em] text-warm-gray mb-2">New drop spotlight</p>
            <p className="text-sm text-charcoal">{highlightNewArrivals ? "Visible on storefront" : "Hidden from storefront"}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 mt-6">
          <button onClick={handleSave} className="btn-cta w-full justify-center">
            SAVE PROMO TOOLS
          </button>
          <button onClick={handleReset} className="btn-cta-outline w-full justify-center">
            RESET TO DEFAULTS
          </button>
          <Link href={`/shops/${seller.slug}`} className="text-[11px] font-medium uppercase tracking-[0.14em] text-charcoal underline underline-offset-4 text-center">
            Preview storefront
          </Link>
          {saved && (
            <p className="text-[12px] text-emerald-700 text-center">
              Promo tools saved. Your storefront preview is updated.
            </p>
          )}
        </div>
      </aside>
    </section>
  );
}
