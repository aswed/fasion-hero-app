import type { Seller } from "@/types";
import { getAllSellers } from "./sellers";

export const SKU_DECISION_VIEW_OFFER = {
  name: "SKU Decision View",
  priceMonthlyPln: 199,
  cohortSize: 50,
  promise:
    "See which products really earn after returns, support load, and rotation before you reorder stock or buy a campaign.",
  exampleInsight:
    "Lora Dress M: 34 sold, 11 returns, 6 fit questions. Profit after returns is lower than similar SKUs. Check the signal before reordering.",
  version: "fake-door-2026-05",
} as const;

const MEDIUM_LARGE_FOLLOWER_THRESHOLD = 4000;

export function isMediumOrLargeSeller(seller: Seller): boolean {
  return seller.followersCount >= MEDIUM_LARGE_FOLLOWER_THRESHOLD;
}

export function getSkuDecisionViewEligibleSellers(sellers: Seller[] = getAllSellers()): Seller[] {
  return sellers
    .filter((seller) => seller.growthPlan === "base" && isMediumOrLargeSeller(seller))
    .sort((first, second) => first.id.localeCompare(second.id))
    .slice(0, SKU_DECISION_VIEW_OFFER.cohortSize);
}

export function isSkuDecisionViewEligibleSeller(seller: Seller): boolean {
  return getSkuDecisionViewEligibleSellers().some((eligibleSeller) => eligibleSeller.id === seller.id);
}
