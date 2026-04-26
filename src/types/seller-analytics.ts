export interface SellerAnalyticsPoint {
  label: string;
  visits: number;
  productViews: number;
  addToCartRate: number;
  orders: number;
  revenue: number;
  newFollowers: number;
}

export interface SellerAnalyticsSummary {
  visits: number;
  productViews: number;
  addToCartRate: number;
  orders: number;
  revenue: number;
  newFollowers: number;
}

export interface SellerTopProductPerformance {
  productId: string;
  views: number;
  orders: number;
  revenue: number;
  conversionRate: number;
}

export interface SellerGrowthReport {
  sellerId: string;
  period: "7d";
  summary: SellerAnalyticsSummary;
  previousSummary: SellerAnalyticsSummary;
  points: SellerAnalyticsPoint[];
  topProducts: SellerTopProductPerformance[];
  recommendations: string[];
}
