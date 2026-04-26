"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { Seller, SellerStorefront, SellerStorefrontOverride } from "@/types";
import { mergeSellerStorefront } from "@/lib/seller-storefront";

interface SellerPromoToolsContextType {
  getStorefront: (seller: Seller) => SellerStorefront;
  getOverride: (sellerSlug: string) => SellerStorefrontOverride | undefined;
  updateStorefront: (sellerSlug: string, override: SellerStorefrontOverride) => void;
  resetStorefront: (sellerSlug: string) => void;
}

const SellerPromoToolsContext = createContext<SellerPromoToolsContextType | null>(null);

const STORAGE_KEY = "fashionhero-seller-promo-tools";
const EMPTY_OVERRIDES: Record<string, SellerStorefrontOverride> = {};
const listeners = new Set<() => void>();
let cachedRawValue: string | null | undefined;
let cachedSnapshot: Record<string, SellerStorefrontOverride> = EMPTY_OVERRIDES;

function parseOverrides(rawValue: string | null): Record<string, SellerStorefrontOverride> {
  try {
    const parsed = rawValue ? JSON.parse(rawValue) : {};
    return parsed && typeof parsed === "object" ? parsed : EMPTY_OVERRIDES;
  } catch {
    return EMPTY_OVERRIDES;
  }
}

function getOverridesSnapshot(): Record<string, SellerStorefrontOverride> {
  if (typeof window === "undefined") {
    return EMPTY_OVERRIDES;
  }

  const rawValue = window.localStorage.getItem(STORAGE_KEY);
  if (rawValue === cachedRawValue) {
    return cachedSnapshot;
  }

  const parsed = parseOverrides(rawValue);
  cachedRawValue = rawValue;
  cachedSnapshot = Object.keys(parsed).length > 0 ? parsed : EMPTY_OVERRIDES;
  return cachedSnapshot;
}

function saveOverrides(overrides: Record<string, SellerStorefrontOverride>) {
  const hasOverrides = Object.keys(overrides).length > 0;
  const rawValue = hasOverrides ? JSON.stringify(overrides) : null;

  if (rawValue === null) {
    window.localStorage.removeItem(STORAGE_KEY);
  } else {
    window.localStorage.setItem(STORAGE_KEY, rawValue);
  }

  cachedRawValue = rawValue;
  cachedSnapshot = hasOverrides ? overrides : EMPTY_OVERRIDES;
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  if (typeof window !== "undefined") {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        listener();
      }
    };

    window.addEventListener("storage", onStorage);

    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }

  return () => {
    listeners.delete(listener);
  };
}

export function SellerPromoToolsProvider({ children }: { children: React.ReactNode }) {
  const overrides = useSyncExternalStore(subscribe, getOverridesSnapshot, () => EMPTY_OVERRIDES);

  const getOverride = useCallback(
    (sellerSlug: string) => overrides[sellerSlug],
    [overrides]
  );

  const getStorefront = useCallback(
    (seller: Seller) => mergeSellerStorefront(seller, overrides[seller.slug]),
    [overrides]
  );

  const updateStorefront = useCallback((sellerSlug: string, override: SellerStorefrontOverride) => {
    const current = getOverridesSnapshot();
    const nextOverride: SellerStorefrontOverride = {
      ...current[sellerSlug],
      ...override,
      featuredProductIds: override.featuredProductIds ?? current[sellerSlug]?.featuredProductIds,
    };

    const next = {
      ...current,
      [sellerSlug]: nextOverride,
    };

    saveOverrides(next);
    emitChange();
  }, []);

  const resetStorefront = useCallback((sellerSlug: string) => {
    const current = getOverridesSnapshot();
    if (!current[sellerSlug]) return;

    const next = { ...current };
    delete next[sellerSlug];
    saveOverrides(next);
    emitChange();
  }, []);

  const value = useMemo(
    () => ({
      getStorefront,
      getOverride,
      updateStorefront,
      resetStorefront,
    }),
    [getStorefront, getOverride, updateStorefront, resetStorefront]
  );

  return (
    <SellerPromoToolsContext.Provider value={value}>
      {children}
    </SellerPromoToolsContext.Provider>
  );
}

export function useSellerPromoTools() {
  const context = useContext(SellerPromoToolsContext);

  if (!context) {
    throw new Error("useSellerPromoTools must be used within SellerPromoToolsProvider");
  }

  return context;
}
