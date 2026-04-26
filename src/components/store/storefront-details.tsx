import Link from "next/link";
import type { Seller } from "@/types";
import { StoreBadge, getSellerBadgeKinds } from "./store-badge";

interface StorefrontDetailsProps {
  seller: Seller;
}

export function StorefrontDetails({ seller }: StorefrontDetailsProps) {
  const featuredCollectionHref =
    seller.storefront.featuredCollection === "all"
      ? "/collections/all"
      : `/collections/${seller.storefront.featuredCollection}`;
  const sellerBadges = getSellerBadgeKinds(seller);

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.9fr)]">
        <div className="rounded-[32px] bg-white p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-warm-gray mb-3">
            About the Seller
          </p>
          {sellerBadges.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {sellerBadges.map((badge) => (
                <StoreBadge key={badge} kind={badge} />
              ))}
            </div>
          )}
          <h2 className="text-2xl md:text-3xl font-light text-charcoal mb-4">
            A storefront with its own point of view
          </h2>
          <p className="text-[15px] leading-7 text-charcoal/78 max-w-2xl">
            {seller.description} This storefront gives {seller.name} a more branded destination
            inside the marketplace, so buyers can discover the story behind the assortment and keep
            shopping directly from the store.
          </p>

          <div className="grid gap-3 md:grid-cols-3 mt-8">
            {seller.storefront.highlights.map((highlight) => (
              <div key={highlight} className="rounded-2xl bg-cream-light px-4 py-4">
                <p className="text-sm text-charcoal leading-6">{highlight}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="rounded-[32px] border border-black/8 bg-cream-light p-6 md:p-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-warm-gray mb-4">
            Storefront Tools
          </p>
          <div className="space-y-5">
            <div>
              <h3 className="text-lg font-medium text-charcoal mb-1">Featured collection</h3>
              <p className="text-sm leading-6 text-charcoal/72">
                Spotlight the part of the assortment you want shoppers to land on first.
              </p>
              {seller.storefront.promoMessage && (
                <p className="text-sm leading-6 text-charcoal/72 mt-3">
                  {seller.storefront.promoMessage}
                </p>
              )}
              <Link href={featuredCollectionHref} className="inline-flex mt-3 text-[12px] font-medium uppercase tracking-[0.16em] text-charcoal underline underline-offset-4">
                View collection
              </Link>
            </div>

            <div className="border-t border-black/8 pt-5">
              <h3 className="text-lg font-medium text-charcoal mb-2">Store policies</h3>
              <div className="space-y-2">
                {seller.storefront.policies.map((policy) => (
                  <p key={policy} className="text-sm leading-6 text-charcoal/72">
                    {policy}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
