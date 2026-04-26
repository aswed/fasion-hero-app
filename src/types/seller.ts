export type GrowthPlan = "none" | "base" | "ads" | "insights";

export interface SellerStorefront {
  headline: string;
  announcement: string;
  featuredProductIds: string[];
  featuredCollection: string;
  highlights: string[];
  policies: string[];
  promoLabel?: string;
  promoMessage?: string;
  highlightNewArrivals?: boolean;
}

export interface SellerStorefrontOverride {
  announcement?: string;
  featuredProductIds?: string[];
  featuredCollection?: string;
  promoLabel?: string;
  promoMessage?: string;
  highlightNewArrivals?: boolean;
}

export interface Seller {
  id: string;
  name: string;
  slug: string;
  description: string;
  logo: string;
  joinedYear: number;
  rating: number;
  followersCount: number;
  isVerified: boolean;
  growthPlan: GrowthPlan;
  location: string;
  coverImage: string;
  storefront: SellerStorefront;
}
