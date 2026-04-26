"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/auth-provider";
import { useFollowedStores } from "@/components/followed-stores-provider";
import { getSeller } from "@/data/sellers";
import { FollowStoreButton } from "@/components/store/follow-store-button";
import { StoreBadge, getSellerBadgeKinds } from "@/components/store/store-badge";

const mockOrders = [
  { id: "SF-10042", date: "March 15, 2026", status: "Delivered", total: 592 },
  { id: "SF-10038", date: "February 22, 2026", status: "Delivered", total: 940 },
  { id: "SF-10031", date: "January 8, 2026", status: "Delivered", total: 480 },
];

export default function AccountPage() {
  const { user, logout } = useAuth();
  const { followedStoreSlugs, getFollowerCount } = useFollowedStores();
  const router = useRouter();
  const observedStores = followedStoreSlugs
    .map((slug) => getSeller(slug))
    .filter((seller) => seller !== undefined);

  useEffect(() => {
    if (!user) {
      router.push("/account/login");
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      {/* Breadcrumb */}
      <nav className="text-[11px] text-warm-gray mb-8 tracking-wide">
        <Link href="/" className="hover:text-charcoal transition-colors">Home</Link>
        <span className="mx-1.5">/</span>
        <span className="text-charcoal">Account</span>
      </nav>

      <h1 className="text-2xl font-light text-charcoal mb-2">
        Hello, {user.firstName}
      </h1>
      <p className="text-[13px] text-warm-gray mb-10">
        Welcome back to your FashionHero account.
      </p>

      <section className="mb-10 rounded-[32px] bg-charcoal text-white px-6 py-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-white/62 mb-2">
          Growth Base
        </p>
        <h2 className="text-2xl font-light mb-2">Seller dashboard is ready</h2>
        <p className="text-[13px] text-white/75 max-w-2xl leading-6">
          Preview the basic growth metrics layer: visits, product views, orders, revenue, and
          follower growth for a storefront with an active Growth Base plan.
        </p>
        <div className="mt-4">
          <Link href="/account/growth" className="btn-cta bg-white text-charcoal hover:opacity-90">
            OPEN GROWTH DASHBOARD
          </Link>
        </div>
      </section>

      {/* Order History */}
      <section className="mb-10">
        <h2 className="text-[12px] font-medium uppercase tracking-[0.8px] text-charcoal mb-4 pb-2 border-b border-black/10">
          Order History
        </h2>
        <div className="space-y-3">
          {mockOrders.map((order) => (
            <div key={order.id} className="flex items-center justify-between py-3 border-b border-black/5">
              <div>
                <p className="text-[13px] font-medium text-charcoal">{order.id}</p>
                <p className="text-[12px] text-warm-gray">{order.date}</p>
              </div>
              <div className="text-right">
                <p className="text-[13px] font-medium text-charcoal">{order.total.toFixed(0)} zl</p>
                <p className="text-[11px] text-green-700 font-medium">{order.status}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Account Details */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-black/10">
          <h2 className="text-[12px] font-medium uppercase tracking-[0.8px] text-charcoal">
            Account Details
          </h2>
          <button className="text-[11px] text-warm-gray underline hover:text-charcoal transition-colors">
            Edit
          </button>
        </div>
        <div className="space-y-1.5 text-[13px] text-charcoal/80">
          <p>{user.firstName} {user.lastName}</p>
          <p>{user.email}</p>
        </div>
      </section>

      {/* Saved Addresses */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-black/10">
          <h2 className="text-[12px] font-medium uppercase tracking-[0.8px] text-charcoal">
            Saved Addresses
          </h2>
          <button className="text-[11px] text-warm-gray underline hover:text-charcoal transition-colors">
            Add Address
          </button>
        </div>
        <div className="text-[13px] text-charcoal/80 space-y-0.5">
          <p className="font-medium text-charcoal">{user.firstName} {user.lastName}</p>
          <p>123 Sustainable Ave</p>
          <p>San Francisco, CA 94110</p>
          <p>United States</p>
        </div>
      </section>

      <section className="mb-10">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-black/10">
          <h2 className="text-[12px] font-medium uppercase tracking-[0.8px] text-charcoal">
            Observed Stores
          </h2>
          <p className="text-[11px] text-warm-gray">
            {observedStores.length} followed
          </p>
        </div>

        {observedStores.length === 0 ? (
          <div className="rounded-3xl bg-cream-light px-5 py-5">
            <p className="text-[13px] text-charcoal/75 mb-3">
              Follow stores to keep their storefronts, launches, and curated edits close at hand.
            </p>
            <Link
              href="/collections/all"
              className="text-[11px] font-medium uppercase tracking-[0.14em] text-charcoal underline underline-offset-4"
            >
              Explore sellers
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {observedStores.map((seller) => (
              <div key={seller.id} className="rounded-3xl border border-black/8 bg-white px-5 py-5">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <Link href={`/shops/${seller.slug}`} className="text-[15px] font-medium text-charcoal hover:opacity-70 transition-opacity">
                        {seller.name}
                      </Link>
                      {getSellerBadgeKinds(seller).map((badge) => (
                        <StoreBadge key={badge} kind={badge} />
                      ))}
                    </div>
                    <p className="text-[13px] text-charcoal/72 max-w-xl">
                      {seller.storefront.headline}
                    </p>
                    <p className="text-[11px] text-warm-gray mt-2">
                      {new Intl.NumberFormat("en-US").format(getFollowerCount(seller.slug, seller.followersCount))} followers
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/shops/${seller.slug}`}
                      className="text-[11px] font-medium uppercase tracking-[0.14em] text-charcoal underline underline-offset-4"
                    >
                      Visit store
                    </Link>
                    <FollowStoreButton seller={seller} variant="ghost" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <button
        onClick={() => {
          logout();
          router.push("/");
        }}
        className="btn-cta-outline text-[12px] w-full"
      >
        SIGN OUT
      </button>
    </div>
  );
}
