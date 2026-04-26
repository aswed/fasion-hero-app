import type { Seller, SellerStorefront, SellerStorefrontOverride } from "@/types";

export function mergeSellerStorefront(
  seller: Seller,
  override?: SellerStorefrontOverride
): SellerStorefront {
  if (!override) {
    return seller.storefront;
  }

  return {
    ...seller.storefront,
    ...override,
    featuredProductIds: override.featuredProductIds ?? seller.storefront.featuredProductIds,
  };
}
