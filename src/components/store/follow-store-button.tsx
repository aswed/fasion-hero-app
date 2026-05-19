"use client";

import { useState } from "react";
import { HeartFilledIcon, HeartIcon } from "@/components/icons";
import posthog from "posthog-js";
import { useFollowedStores } from "@/components/followed-stores-provider";
import { cn } from "@/lib/utils";
import type { Seller } from "@/types";

interface FollowStoreButtonProps {
  seller: Pick<Seller, "slug" | "name">;
  className?: string;
  variant?: "dark" | "light" | "ghost";
}

export function FollowStoreButton({
  seller,
  className,
  variant = "dark",
}: FollowStoreButtonProps) {
  const { isFollowingStore, toggleFollowedStore } = useFollowedStores();
  const [animating, setAnimating] = useState(false);
  const isFollowing = isFollowingStore(seller.slug);

  function handleClick() {
    setAnimating(true);
    toggleFollowedStore(seller.slug);
    posthog.capture(isFollowing ? "store_unfollowed" : "store_followed", {
      seller_slug: seller.slug,
      seller_name: seller.name,
    });
    window.setTimeout(() => setAnimating(false), 220);
  }

  const variantClassName = variant === "light"
    ? "bg-white text-charcoal hover:bg-white/90"
    : variant === "ghost"
    ? "border border-black/12 bg-transparent text-charcoal hover:border-charcoal"
    : "bg-charcoal text-white hover:bg-charcoal-light";

  return (
    <button
      onClick={handleClick}
      aria-label={isFollowing ? `Unfollow ${seller.name}` : `Follow ${seller.name}`}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-all duration-200",
        variantClassName,
        animating && "scale-[1.03]",
        className
      )}
    >
      {isFollowing ? (
        <HeartFilledIcon className="h-4 w-4 text-current" />
      ) : (
        <HeartIcon className="h-4 w-4" />
      )}
      {isFollowing ? "Following" : "Follow store"}
    </button>
  );
}
