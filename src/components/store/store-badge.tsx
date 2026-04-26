import { cn } from "@/lib/utils";
import type { Seller } from "@/types";

type SellerBadgeKind = "verified" | "premium";

interface StoreBadgeProps {
  kind: SellerBadgeKind;
  inverted?: boolean;
  className?: string;
}

const badgeCopy: Record<SellerBadgeKind, { label: string; title: string }> = {
  verified: {
    label: "Verified",
    title: "Verified seller: store identity and marketplace details have been confirmed.",
  },
  premium: {
    label: "Premium Seller",
    title: "Premium seller: this store has an active FashionHero Growth subscription.",
  },
};

export function getSellerBadgeKinds(seller: Seller): SellerBadgeKind[] {
  const badges: SellerBadgeKind[] = [];

  if (seller.isVerified) {
    badges.push("verified");
  }
  if (seller.growthPlan !== "none") {
    badges.push("premium");
  }

  return badges;
}

export function StoreBadge({ kind, inverted = false, className }: StoreBadgeProps) {
  const copy = badgeCopy[kind];
  const styles = inverted
    ? {
        verified: "border-white/20 bg-white/10 text-white",
        premium: "border-amber-200/50 bg-amber-200/20 text-amber-50",
      }
    : {
        verified: "border-emerald-900/10 bg-emerald-50 text-emerald-900",
        premium: "border-amber-900/10 bg-amber-100 text-amber-950",
      };

  return (
    <span
      title={copy.title}
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em]",
        styles[kind],
        className
      )}
    >
      {copy.label}
    </span>
  );
}
