"use client";

import Image from "next/image";
import Link from "next/link";
import type { Seller } from "@/types";
import { useFollowedStores } from "@/components/followed-stores-provider";
import { FollowStoreButton } from "./follow-store-button";
import { SellerAvatar } from "./seller-avatar";
import { StoreBadge, getSellerBadgeKinds } from "./store-badge";

interface StorefrontHeroProps {
  seller: Seller;
  productCount: number;
}

export function StorefrontHero({ seller, productCount }: StorefrontHeroProps) {
  const ratingLabel = seller.rating > 0 ? seller.rating.toFixed(1) : "New";
  const sellerBadges = getSellerBadgeKinds(seller);
  const { getFollowerCount } = useFollowedStores();
  const followerCount = getFollowerCount(seller.slug, seller.followersCount);

  return (
    <section className="relative overflow-hidden bg-charcoal text-white">
      <div className="absolute inset-0">
        <Image
          src={seller.coverImage}
          alt={seller.name}
          fill
          priority
          className="object-cover opacity-35"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-r from-charcoal via-charcoal/85 to-charcoal/55" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-18">
        <nav className="flex items-center gap-1.5 text-[11px] tracking-wide text-white/65 mb-8">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/collections/all" className="hover:text-white transition-colors">
            Marketplace
          </Link>
          <span>/</span>
          <span className="text-white">{seller.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-end">
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/70 mb-3">
              FashionHero Storefront
            </p>
            {seller.storefront.promoLabel && (
              <div className="mb-3">
                <span className="inline-flex items-center rounded-full border border-amber-200/50 bg-amber-200/20 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-amber-50">
                  {seller.storefront.promoLabel}
                </span>
              </div>
            )}
            <div className="flex items-start gap-4 md:gap-5 mb-5">
              <SellerAvatar
                seller={seller}
                className="h-18 w-18 md:h-22 md:w-22 border border-white/20 shadow-lg"
                labelClassName="text-base md:text-lg"
              />
              <div className="pt-1">
                <h1 className="text-4xl md:text-6xl font-light tracking-[-0.04em] leading-none">
                  {seller.name}
                </h1>
                <div className="flex flex-wrap gap-2 mt-3">
                  {sellerBadges.map((badge) => (
                    <StoreBadge key={badge} kind={badge} inverted />
                  ))}
                  <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em]">
                    Joined {seller.joinedYear}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em]">
                    {ratingLabel} rating
                  </span>
                </div>
              </div>
            </div>

            <p className="max-w-2xl text-lg md:text-xl text-white/82 leading-relaxed">
              {seller.storefront.headline}
            </p>

            <div className="mt-6 rounded-3xl border border-white/12 bg-white/8 px-5 py-4 backdrop-blur-sm max-w-2xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/62 mb-2">
                This Week
              </p>
              <p className="text-sm md:text-base text-white/90">
                {seller.storefront.announcement}
              </p>
              {seller.storefront.promoMessage && (
                <p className="text-[12px] text-white/64 mt-3">
                  {seller.storefront.promoMessage}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <FollowStoreButton seller={seller} variant="light" />
              <p className="text-[12px] uppercase tracking-[0.16em] text-white/68">
                {new Intl.NumberFormat("en-US").format(followerCount)} followers
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 md:gap-4">
            <div className="rounded-3xl bg-white text-charcoal px-4 py-5">
              <p className="text-[10px] uppercase tracking-[0.18em] text-warm-gray mb-2">Products</p>
              <p className="text-3xl font-light">{productCount}</p>
            </div>
            <div className="rounded-3xl bg-white/12 px-4 py-5 backdrop-blur-sm">
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/62 mb-2">Followers</p>
              <p className="text-sm leading-snug">{new Intl.NumberFormat("en-US").format(followerCount)}</p>
            </div>
            <div className="rounded-3xl bg-white/12 px-4 py-5 backdrop-blur-sm">
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/62 mb-2">Location</p>
              <p className="text-sm leading-snug">{seller.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
