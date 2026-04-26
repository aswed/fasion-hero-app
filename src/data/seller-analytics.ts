import type {
  Seller,
  SellerAnalyticsPoint,
  SellerAnalyticsSummary,
  SellerGrowthReport,
  SellerTopProductPerformance,
} from "@/types";
import { getProductsBySeller } from "./products";
import { getAllSellers, getSeller } from "./sellers";

const growthBaseSellers = getAllSellers().filter((seller) => seller.growthPlan === "base");
const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function hashSeed(value: string): number {
  return Array.from(value).reduce((total, char, index) => total + char.charCodeAt(0) * (index + 1), 0);
}

function round(value: number, digits = 1): number {
  const multiplier = 10 ** digits;
  return Math.round(value * multiplier) / multiplier;
}

function buildPoints(seller: Seller): SellerAnalyticsPoint[] {
  const seed = hashSeed(seller.id + seller.slug);
  const baseVisits = 180 + (seed % 95);
  const baseRate = 5.4 + (seed % 11) * 0.18;
  const baseFollowerGain = 2 + (seed % 4);

  return dayLabels.map((label, index) => {
    const wave = ((seed + index * 17) % 29) - 10;
    const weekdayLift = index >= 4 ? 24 : 0;
    const visits = baseVisits + index * 16 + wave + weekdayLift;
    const productViews = Math.round(visits * (2.15 + ((seed + index) % 5) * 0.08));
    const addToCartRate = round(baseRate + ((index % 3) - 1) * 0.35 + ((seed + index) % 4) * 0.08);
    const orders = Math.max(4, Math.round((productViews * addToCartRate) / 145));
    const averageOrderValue = 172 + (seed % 40);
    const revenue = orders * averageOrderValue;
    const newFollowers = Math.max(1, baseFollowerGain + ((seed + index * 9) % 4) - 1 + (index >= 5 ? 1 : 0));

    return {
      label,
      visits,
      productViews,
      addToCartRate,
      orders,
      revenue,
      newFollowers,
    };
  });
}

function summarize(points: SellerAnalyticsPoint[]): SellerAnalyticsSummary {
  const totals = points.reduce(
    (summary, point) => ({
      visits: summary.visits + point.visits,
      productViews: summary.productViews + point.productViews,
      addToCartRate: summary.addToCartRate + point.addToCartRate,
      orders: summary.orders + point.orders,
      revenue: summary.revenue + point.revenue,
      newFollowers: summary.newFollowers + point.newFollowers,
    }),
    {
      visits: 0,
      productViews: 0,
      addToCartRate: 0,
      orders: 0,
      revenue: 0,
      newFollowers: 0,
    }
  );

  return {
    ...totals,
    addToCartRate: round(totals.addToCartRate / points.length),
  };
}

function buildPreviousSummary(summary: SellerAnalyticsSummary, seller: Seller): SellerAnalyticsSummary {
  const seed = hashSeed(seller.slug);
  const visitFactor = 0.88 + (seed % 4) * 0.02;
  const viewFactor = 0.9 + (seed % 3) * 0.02;
  const orderFactor = 0.86 + (seed % 4) * 0.025;
  const revenueFactor = 0.84 + (seed % 5) * 0.025;

  return {
    visits: Math.round(summary.visits * visitFactor),
    productViews: Math.round(summary.productViews * viewFactor),
    addToCartRate: round(summary.addToCartRate - 0.6),
    orders: Math.round(summary.orders * orderFactor),
    revenue: Math.round(summary.revenue * revenueFactor),
    newFollowers: Math.max(1, Math.round(summary.newFollowers * 0.82)),
  };
}

function buildTopProducts(seller: Seller): SellerTopProductPerformance[] {
  const products = getProductsBySeller(seller.slug).slice(0, 3);
  const seed = hashSeed(seller.id);

  return products.map((product, index) => {
    const views = 380 + ((seed + index * 41) % 180);
    const orders = 16 + ((seed + index * 17) % 18);
    const revenue = orders * product.price;

    return {
      productId: product.id,
      views,
      orders,
      revenue,
      conversionRate: round((orders / views) * 100, 1),
    };
  });
}

function buildRecommendations(seller: Seller, summary: SellerAnalyticsSummary): string[] {
  return [
    `${seller.name} gets the strongest traffic lift on Friday through Sunday, so keep featured products fresh before the weekend.`,
    `Your add-to-cart rate is ${summary.addToCartRate}%, which is healthy enough to spotlight top performers higher on the storefront.`,
    `New follower growth is steady, so store announcements and follow prompts are already creating repeat intent.`,
  ];
}

export function getGrowthSellerForUser(email?: string): Seller | undefined {
  if (growthBaseSellers.length === 0) return undefined;
  if (!email) return growthBaseSellers[0];

  const seed = hashSeed(email.toLowerCase());
  return growthBaseSellers[seed % growthBaseSellers.length];
}

export function getSellerGrowthReport(sellerSlug: string): SellerGrowthReport | undefined {
  const seller = getSeller(sellerSlug);
  if (!seller) return undefined;

  const points = buildPoints(seller);
  const summary = summarize(points);

  return {
    sellerId: seller.id,
    period: "7d",
    summary,
    previousSummary: buildPreviousSummary(summary, seller),
    points,
    topProducts: buildTopProducts(seller),
    recommendations: buildRecommendations(seller, summary),
  };
}
