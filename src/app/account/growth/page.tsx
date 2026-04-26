"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";
import { StoreGrowthDashboard } from "@/components/store/store-growth-dashboard";
import { getGrowthSellerForUser, getSellerGrowthReport } from "@/data/seller-analytics";

export default function GrowthPage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/account/login");
    }
  }, [user, router]);

  const seller = useMemo(() => getGrowthSellerForUser(user?.email), [user?.email]);
  const report = useMemo(
    () => (seller ? getSellerGrowthReport(seller.slug) : undefined),
    [seller]
  );

  if (!user || !seller || !report) return null;

  return <StoreGrowthDashboard seller={seller} report={report} />;
}
