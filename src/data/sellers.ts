import type { Seller } from "@/types";

type SellerSeed = Omit<Seller, "location" | "coverImage" | "storefront">;

const coverImages = [
  "/images/hero/hero-1.jpg",
  "/images/hero/hero-2.jpg",
  "/images/hero/hero-3.jpg",
  "/images/hero/collection-hero-1.jpg",
  "/images/hero/collection-hero-2.jpg",
];

const sellerLocations: Record<string, string> = {
  s1: "Warsaw, Poland",
  s2: "Krakow, Poland",
  s3: "Wroclaw, Poland",
  s4: "Poznan, Poland",
  s5: "Gdansk, Poland",
  s6: "Lodz, Poland",
  s7: "Warsaw, Poland",
  s8: "Torun, Poland",
  s9: "Gdynia, Poland",
  s10: "Katowice, Poland",
  s11: "Warsaw, Poland",
  s12: "Lublin, Poland",
};

const storefrontOverrides: Partial<Record<string, Seller["storefront"]>> = {
  s1: {
    headline: "Streetwear essentials built for daily rotation.",
    announcement: "Fresh city-ready drop just landed. Free shipping over 299 zl this week.",
    featuredProductIds: ["1", "35", "36"],
    featuredCollection: "new-arrivals",
    highlights: ["Small-batch capsule drops", "Bold seasonal color stories", "Fast dispatch from Warsaw"],
    policies: ["Ships within 24 hours", "30-day returns", "Size exchange support"],
    promoLabel: "Weekend Drop",
    promoMessage: "Promote your latest capsule, limited launch, or editorial edit right on the storefront.",
    highlightNewArrivals: true,
  },
  s2: {
    headline: "Feminine silhouettes, refined fabrics, easy elegance.",
    announcement: "Bella Donna spring edit is live with soft tailoring and occasionwear staples.",
    featuredProductIds: ["41", "42", "44"],
    featuredCollection: "womens",
    highlights: ["Elegant dresses and layering pieces", "Premium finishing details", "Curated weekly styling sets"],
    policies: ["Ships within 48 hours", "Free returns over 399 zl", "Gift-ready packaging"],
    promoLabel: "Spring Edit",
    promoMessage: "Guide buyers to the category or message you want to push hardest this week.",
    highlightNewArrivals: true,
  },
  s6: {
    headline: "Sustainable wardrobe staples made to stay in rotation.",
    announcement: "Earth Week picks are live now, with lightweight layers and everyday essentials.",
    featuredProductIds: ["101", "102", "103"],
    featuredCollection: "apparel",
    highlights: ["Organic and recycled materials", "Transparent production notes", "Low-impact packaging"],
    policies: ["Ships in recycled packaging", "30-day returns", "Care guides included"],
    promoLabel: "Earth Week",
    promoMessage: "Keep a short promo message visible while your campaign is active.",
    highlightNewArrivals: true,
  },
};

function defaultStorefront(seller: SellerSeed): Seller["storefront"] {
  return {
    headline: `${seller.name} brings a focused point of view to the FashionHero marketplace.`,
    announcement: `Explore the latest edit from ${seller.name} and discover standout pieces picked by the store team.`,
    featuredProductIds: [],
    featuredCollection: "all",
    highlights: ["Curated product selection", "Direct seller support", "New arrivals added regularly"],
    policies: ["Ships within 2 business days", "14-day returns", "Order updates by email"],
    promoLabel: "Store Pick",
    promoMessage: "Feature a focused campaign message to steer discovery on the storefront.",
    highlightNewArrivals: false,
  };
}

const sellerSeeds: SellerSeed[] = [
  {
    id: "s1",
    name: "UrbanEdge",
    slug: "urban-edge",
    description: "Streetwear essentials for the modern city. Bold designs, premium quality.",
    logo: "/images/sellers/urban-edge.svg",
    joinedYear: 2021,
    rating: 4.6,
    followersCount: 4820,
    isVerified: true,
    growthPlan: "base",
  },
  {
    id: "s2",
    name: "Bella Donna",
    slug: "bella-donna",
    description: "Elegant women's fashion crafted with attention to every detail.",
    logo: "/images/sellers/bella-donna.svg",
    joinedYear: 2021,
    rating: 4.7,
    followersCount: 5380,
    isVerified: true,
    growthPlan: "base",
  },
  {
    id: "s3",
    name: "SportPeak",
    slug: "sport-peak",
    description: "Performance athletic wear engineered for serious training.",
    logo: "/images/sellers/sport-peak.svg",
    joinedYear: 2022,
    rating: 4.5,
    followersCount: 3190,
    isVerified: true,
    growthPlan: "none",
  },
  {
    id: "s4",
    name: "Modna Szafa",
    slug: "modna-szafa",
    description: "Polska moda na co dzien. Solidne podstawy garderoby w przystepnych cenach.",
    logo: "/images/sellers/modna-szafa.svg",
    joinedYear: 2022,
    rating: 4.8,
    followersCount: 4510,
    isVerified: true,
    growthPlan: "base",
  },
  {
    id: "s5",
    name: "Sneaker Lab",
    slug: "sneaker-lab",
    description: "Curated sneaker collection. Every pair hand-picked for style and comfort.",
    logo: "/images/sellers/sneaker-lab.svg",
    joinedYear: 2023,
    rating: 4.4,
    followersCount: 2740,
    isVerified: true,
    growthPlan: "none",
  },
  {
    id: "s6",
    name: "EcoThreads",
    slug: "eco-threads",
    description: "Sustainable fashion that doesn't compromise on style. Organic materials, fair production.",
    logo: "/images/sellers/eco-threads.svg",
    joinedYear: 2023,
    rating: 4.9,
    followersCount: 6120,
    isVerified: true,
    growthPlan: "base",
  },
  {
    id: "s7",
    name: "Classic Fit",
    slug: "classic-fit",
    description: "Smart casual menswear. Clean lines, quality fabrics, everyday elegance.",
    logo: "/images/sellers/classic-fit.svg",
    joinedYear: 2023,
    rating: 4.3,
    followersCount: 1880,
    isVerified: true,
    growthPlan: "none",
  },
  {
    id: "s8",
    name: "Marta Handmade",
    slug: "marta-handmade",
    description: "Recznie robione buty i akcesoria. Kazda para jest wyjatkowa.",
    logo: "/images/sellers/marta-handmade.svg",
    joinedYear: 2025,
    rating: 4.2,
    followersCount: 730,
    isVerified: true,
    growthPlan: "none",
  },
  {
    id: "s9",
    name: "VintageFind",
    slug: "vintage-find",
    description: "Pre-loved fashion treasures. Unique pieces with stories to tell.",
    logo: "/images/sellers/vintage-find.svg",
    joinedYear: 2025,
    rating: 4.0,
    followersCount: 680,
    isVerified: false,
    growthPlan: "none",
  },
  {
    id: "s10",
    name: "DropStyle",
    slug: "drop-style",
    description: "Trendy fashion at unbeatable prices. New drops every week.",
    logo: "/images/sellers/drop-style.svg",
    joinedYear: 2025,
    rating: 3.9,
    followersCount: 910,
    isVerified: false,
    growthPlan: "none",
  },
  {
    id: "s11",
    name: "Kasia Creates",
    slug: "kasia-creates",
    description: "Handcrafted accessories and jewelry. Designed in Warsaw, made with love.",
    logo: "/images/sellers/kasia-creates.svg",
    joinedYear: 2026,
    rating: 4.1,
    followersCount: 240,
    isVerified: true,
    growthPlan: "none",
  },
  {
    id: "s12",
    name: "FirstStep",
    slug: "first-step",
    description: "New on FashionHero. Casual basics for everyday wear.",
    logo: "/images/sellers/first-step.svg",
    joinedYear: 2026,
    rating: 0,
    followersCount: 38,
    isVerified: false,
    growthPlan: "none",
  },
];

export const sellers: Seller[] = sellerSeeds.map((seller, index) => ({
  ...seller,
  location: sellerLocations[seller.id] ?? "Poland",
  coverImage: coverImages[index % coverImages.length],
  storefront: storefrontOverrides[seller.id] ?? defaultStorefront(seller),
}));

export function getSeller(slug: string): Seller | undefined {
  return sellers.find((s) => s.slug === slug);
}

export function getSellerById(id: string): Seller | undefined {
  return sellers.find((s) => s.id === id);
}

export function getAllSellers(): Seller[] {
  return sellers;
}
