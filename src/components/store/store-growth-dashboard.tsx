"use client";

import { ArrowDown, Eye } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Seller, SellerAnalyticsPoint, SellerGrowthReport } from "@/types";
import { getProductsBySeller } from "@/data/products";
import { SKU_DECISION_VIEW_OFFER, isSkuDecisionViewEligibleSeller } from "@/data/sku-decision-view";
import { trackSkuDecisionEvent } from "@/lib/sku-decision-events";
import { StoreBadge, getSellerBadgeKinds } from "./store-badge";
import { StorePromoTools } from "./store-promo-tools";
import { SkuDecisionViewFakeDoor } from "./sku-decision-view-fake-door";

interface StoreGrowthDashboardProps {
  seller: Seller;
  report: SellerGrowthReport;
}

function formatMetricValue(value: number, kind: "count" | "money" | "percent") {
  if (kind === "money") {
    return `${new Intl.NumberFormat("en-US").format(value)} zl`;
  }
  if (kind === "percent") {
    return `${value}%`;
  }
  return new Intl.NumberFormat("en-US").format(value);
}

function formatDelta(current: number, previous: number, kind: "count" | "money" | "percent") {
  if (previous === 0) {
    return "+0%";
  }

  const delta = ((current - previous) / previous) * 100;
  const prefix = delta >= 0 ? "+" : "";
  const suffix = kind === "percent" ? " pts vs prev. week" : "% vs prev. week";
  return `${prefix}${delta.toFixed(1)}${suffix}`;
}

function buildLinePath(points: SellerAnalyticsPoint[], accessor: (point: SellerAnalyticsPoint) => number) {
  const width = 560;
  const height = 220;
  const padding = 18;
  const values = points.map(accessor);
  const maxValue = Math.max(...values);
  const minValue = Math.min(...values);
  const range = Math.max(1, maxValue - minValue);

  return points.map((point, index) => {
    const x = padding + (index * (width - padding * 2)) / Math.max(1, points.length - 1);
    const y = height - padding - ((accessor(point) - minValue) / range) * (height - padding * 2);
    return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
}

export function StoreGrowthDashboard({ seller, report }: StoreGrowthDashboardProps) {
  const sellerBadges = getSellerBadgeKinds(seller);
  const shouldShowSkuDecisionView = isSkuDecisionViewEligibleSeller(seller);
  const [isSkuDecisionExampleVisible, setSkuDecisionExampleVisible] = useState(false);
  const skuDecisionSectionId = "sku-decision-view";
  const sellerProducts = useMemo(() => getProductsBySeller(seller.slug), [seller.slug]);
  const topProducts = useMemo(() => {
    const productMap = new Map(sellerProducts.map((product) => [product.id, product]));
    return report.topProducts.map((item) => ({
      ...item,
      product: productMap.get(item.productId),
    })).filter((item) => item.product);
  }, [report.topProducts, sellerProducts]);

  const cards = [
    {
      label: "Store visits",
      value: report.summary.visits,
      previous: report.previousSummary.visits,
      kind: "count" as const,
    },
    {
      label: "Product views",
      value: report.summary.productViews,
      previous: report.previousSummary.productViews,
      kind: "count" as const,
    },
    {
      label: "Add-to-cart rate",
      value: report.summary.addToCartRate,
      previous: report.previousSummary.addToCartRate,
      kind: "percent" as const,
    },
    {
      label: "Orders",
      value: report.summary.orders,
      previous: report.previousSummary.orders,
      kind: "count" as const,
    },
    {
      label: "Revenue",
      value: report.summary.revenue,
      previous: report.previousSummary.revenue,
      kind: "money" as const,
    },
    {
      label: "New followers",
      value: report.summary.newFollowers,
      previous: report.previousSummary.newFollowers,
      kind: "count" as const,
    },
  ];

  const visitsPath = buildLinePath(report.points, (point) => point.visits);
  const revenuePath = buildLinePath(report.points, (point) => point.revenue);

  function handleSkuDecisionHeroClick() {
    trackSkuDecisionEvent("example_view_click", {
      sellerId: seller.id,
      sellerSlug: seller.slug,
      offerVersion: SKU_DECISION_VIEW_OFFER.version,
    });
    setSkuDecisionExampleVisible(true);
    window.requestAnimationFrame(() => {
      document.getElementById(skuDecisionSectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14">
      <nav className="text-[11px] text-warm-gray mb-8 tracking-wide">
        <Link href="/" className="hover:text-charcoal transition-colors">Home</Link>
        <span className="mx-1.5">/</span>
        <Link href="/account" className="hover:text-charcoal transition-colors">Account</Link>
        <span className="mx-1.5">/</span>
        <span className="text-charcoal">Growth</span>
      </nav>

      <section className="rounded-[36px] overflow-hidden bg-charcoal text-white">
        <div className="px-6 py-8 md:px-10 md:py-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-white/62 mb-3">
            Growth Base
          </p>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <h1 className="text-3xl md:text-5xl font-light tracking-[-0.04em]">
                  {seller.name} growth dashboard
                </h1>
                {sellerBadges.map((badge) => (
                  <StoreBadge key={badge} kind={badge} inverted />
                ))}
              </div>
              <p className="text-base md:text-lg text-white/78 leading-8">
                A compact seller view that surfaces the core marketplace signals: traffic,
                consideration, conversion, revenue, and follower growth over the last 7 days.
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:w-[360px]">
              {shouldShowSkuDecisionView ? (
                <div className="rounded-[28px] border border-white/14 bg-white/8 p-4 text-white">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="mb-1 text-[10px] uppercase tracking-[0.18em] text-white/58">
                        New platform service
                      </p>
                      <p className="text-[17px] font-light">{SKU_DECISION_VIEW_OFFER.name}</p>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/18 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white/74">
                      {SKU_DECISION_VIEW_OFFER.priceMonthlyPln} PLN/mo
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-white/72">
                    Check which SKUs still earn after returns before the next reorder.
                  </p>
                  <button
                    type="button"
                    onClick={handleSkuDecisionHeroClick}
                    className="mt-4 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white underline underline-offset-4 transition-opacity hover:opacity-72"
                  >
                    <Eye className="size-4" aria-hidden="true" />
                    See example
                    <ArrowDown className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              ) : null}

              <div className="flex flex-wrap gap-3">
                <Link href={`/shops/${seller.slug}`} className="btn-cta-outline border-white text-white hover:bg-white hover:text-charcoal">
                  VIEW STOREFRONT
                </Link>
                <Link href="/collections/all" className="btn-cta bg-white text-charcoal hover:opacity-90">
                  EXPLORE MARKETPLACE
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-8">
        {cards.map((card) => (
          <div key={card.label} className="rounded-[28px] bg-white px-5 py-5 shadow-[0_18px_50px_rgba(0,0,0,0.05)]">
            <p className="text-[11px] uppercase tracking-[0.18em] text-warm-gray mb-2">
              {card.label}
            </p>
            <p className="text-3xl font-light text-charcoal">
              {formatMetricValue(card.value, card.kind)}
            </p>
            <p className={`mt-2 text-[12px] ${card.value >= card.previous ? "text-emerald-700" : "text-amber-700"}`}>
              {formatDelta(card.value, card.previous, card.kind)}
            </p>
          </div>
        ))}
      </section>

      {shouldShowSkuDecisionView ? (
        <SkuDecisionViewFakeDoor
          seller={seller}
          isExampleVisible={isSkuDecisionExampleVisible}
          onExampleVisibleChange={setSkuDecisionExampleVisible}
          sectionId={skuDecisionSectionId}
        />
      ) : null}

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.9fr)] mt-8">
        <div className="rounded-[32px] bg-white p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-warm-gray mb-2">7-day trend</p>
              <h2 className="text-2xl md:text-3xl font-light text-charcoal">Store visits and revenue</h2>
            </div>
            <p className="text-[12px] text-warm-gray">Updated from mock Growth Base data</p>
          </div>

          <div className="rounded-[28px] bg-cream-light p-4 md:p-5">
            <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="Store visits and revenue trend">
              <path d={visitsPath} fill="none" stroke="#212121" strokeWidth="3" strokeLinecap="round" />
              <path d={revenuePath} fill="none" stroke="#b7791f" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 6" />
              {report.points.map((point, index) => {
                const x = 18 + (index * (560 - 36)) / Math.max(1, report.points.length - 1);
                return (
                  <text
                    key={point.label}
                    x={x}
                    y={212}
                    textAnchor="middle"
                    className="fill-[#6b6b6b] text-[10px]"
                  >
                    {point.label}
                  </text>
                );
              })}
            </svg>
            <div className="flex flex-wrap items-center gap-5 mt-4 text-[12px] text-warm-gray">
              <span className="inline-flex items-center gap-2">
                <span className="h-0.5 w-6 bg-charcoal" />
                Visits
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-0.5 w-6 border-t-2 border-dashed border-amber-700" />
                Revenue
              </span>
            </div>
          </div>
        </div>

        <aside className="rounded-[32px] border border-black/8 bg-white p-6 md:p-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-warm-gray mb-2">Recommendations</p>
          <h2 className="text-2xl font-light text-charcoal mb-5">What to keep doing</h2>
          <div className="space-y-4">
            {report.recommendations.map((item) => (
              <div key={item} className="rounded-2xl bg-cream-light px-4 py-4">
                <p className="text-sm leading-6 text-charcoal/76">{item}</p>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] mt-8">
        <div className="rounded-[32px] bg-white p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
          <p className="text-[11px] uppercase tracking-[0.2em] text-warm-gray mb-2">Top products</p>
          <h2 className="text-2xl font-light text-charcoal mb-5">Best performers by views and orders</h2>

          <div className="space-y-4">
            {topProducts.map(({ product, ...item }) => (
              <div key={item.productId} className="rounded-2xl border border-black/8 px-4 py-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[15px] font-medium text-charcoal">{product?.name}</p>
                    <p className="text-[12px] text-warm-gray mt-1">
                      {product?.productCategory} · {product?.price} zl
                    </p>
                  </div>
                  <Link href={`/products/${product?.slug}`} className="text-[11px] uppercase tracking-[0.14em] text-charcoal underline underline-offset-4">
                    View
                  </Link>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-warm-gray mb-1">Views</p>
                    <p className="text-sm text-charcoal">{item.views}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-warm-gray mb-1">Orders</p>
                    <p className="text-sm text-charcoal">{item.orders}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-warm-gray mb-1">Revenue</p>
                    <p className="text-sm text-charcoal">{item.revenue} zl</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-warm-gray mb-1">CVR</p>
                    <p className="text-sm text-charcoal">{item.conversionRate}%</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[32px] border border-black/8 bg-cream-light p-6 md:p-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-warm-gray mb-2">Daily breakdown</p>
          <h2 className="text-2xl font-light text-charcoal mb-5">Last 7 days at a glance</h2>

          <div className="space-y-3">
            {report.points.map((point) => (
              <div key={point.label} className="grid grid-cols-[56px_1fr] gap-4 rounded-2xl bg-white px-4 py-4">
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-charcoal">{point.label}</p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm text-charcoal md:grid-cols-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-warm-gray mb-1">Visits</p>
                    <p>{point.visits}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-warm-gray mb-1">Views</p>
                    <p>{point.productViews}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-warm-gray mb-1">Orders</p>
                    <p>{point.orders}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-warm-gray mb-1">Revenue</p>
                    <p>{point.revenue} zl</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StorePromoTools seller={seller} products={sellerProducts} />
    </div>
  );
}
