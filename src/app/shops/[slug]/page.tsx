import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StorefrontPageContent } from "@/components/store/storefront-page-content";
import { getProductsBySeller } from "@/data/products";
import { getAllSellers, getSeller } from "@/data/sellers";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllSellers().map((seller) => ({ slug: seller.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const seller = getSeller(slug);

  if (!seller) {
    return { title: "Store Not Found | FashionHero" };
  }

  return {
    title: `${seller.name} Store | FashionHero`,
    description: seller.storefront.headline,
  };
}

export default async function SellerStorefrontPage({ params }: PageProps) {
  const { slug } = await params;
  const seller = getSeller(slug);

  if (!seller) {
    notFound();
  }

  const sellerProducts = getProductsBySeller(slug);

  if (sellerProducts.length === 0) {
    notFound();
  }

  return <StorefrontPageContent seller={seller} sellerProducts={sellerProducts} />;
}
