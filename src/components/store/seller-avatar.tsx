import { cn } from "@/lib/utils";
import type { Seller } from "@/types";

interface SellerAvatarProps {
  seller: Seller;
  className?: string;
  labelClassName?: string;
}

export function SellerAvatar({ seller, className, labelClassName }: SellerAvatarProps) {
  const initials = seller.name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-charcoal text-white font-medium tracking-[0.18em]",
        className
      )}
    >
      <span className={cn("text-sm", labelClassName)}>{initials}</span>
    </div>
  );
}
