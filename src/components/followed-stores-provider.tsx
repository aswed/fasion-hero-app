"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

interface FollowedStoresContextType {
  followedStoreSlugs: string[];
  toggleFollowedStore: (sellerSlug: string) => void;
  isFollowingStore: (sellerSlug: string) => boolean;
  getFollowerCount: (sellerSlug: string, baseFollowersCount: number) => number;
}

const FollowedStoresContext = createContext<FollowedStoresContextType | null>(null);

const STORAGE_KEY = "fashionhero-followed-stores";
const EMPTY_FOLLOWED_STORES: string[] = [];
const listeners = new Set<() => void>();
let cachedRawValue: string | null | undefined;
let cachedSnapshot: string[] = EMPTY_FOLLOWED_STORES;

function parseFollowedStores(rawValue: string | null): string[] {
  try {
    const parsed = rawValue ? JSON.parse(rawValue) : [];
    return Array.isArray(parsed)
      ? parsed.filter((value): value is string => typeof value === "string")
      : EMPTY_FOLLOWED_STORES;
  } catch {
    return EMPTY_FOLLOWED_STORES;
  }
}

function getFollowedStoresSnapshot(): string[] {
  if (typeof window === "undefined") {
    return EMPTY_FOLLOWED_STORES;
  }

  const rawValue = window.localStorage.getItem(STORAGE_KEY);
  if (rawValue === cachedRawValue) {
    return cachedSnapshot;
  }

  const parsed = parseFollowedStores(rawValue);
  cachedRawValue = rawValue;
  cachedSnapshot = parsed.length > 0 ? parsed : EMPTY_FOLLOWED_STORES;
  return cachedSnapshot;
}

function saveFollowedStores(storeSlugs: string[]) {
  try {
    const nextStoreSlugs = storeSlugs.length > 0 ? [...new Set(storeSlugs)] : EMPTY_FOLLOWED_STORES;
    const rawValue = nextStoreSlugs.length > 0 ? JSON.stringify(nextStoreSlugs) : null;

    if (rawValue === null) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, rawValue);
    }

    cachedRawValue = rawValue;
    cachedSnapshot = nextStoreSlugs.length > 0 ? nextStoreSlugs : EMPTY_FOLLOWED_STORES;
  } catch {
    // localStorage unavailable
  }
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

export function FollowedStoresProvider({ children }: { children: React.ReactNode }) {
  const followedStoreSlugs = useSyncExternalStore(
    subscribe,
    getFollowedStoresSnapshot,
    () => EMPTY_FOLLOWED_STORES
  );

  const toggleFollowedStore = useCallback((sellerSlug: string) => {
    const current = getFollowedStoresSnapshot();
    const next = current.includes(sellerSlug)
      ? current.filter((slug) => slug !== sellerSlug)
      : [...current, sellerSlug];

    saveFollowedStores(next);
    emitChange();
  }, []);

  const isFollowingStore = useCallback(
    (sellerSlug: string) => followedStoreSlugs.includes(sellerSlug),
    [followedStoreSlugs]
  );

  const getFollowerCount = useCallback(
    (sellerSlug: string, baseFollowersCount: number) =>
      baseFollowersCount + (followedStoreSlugs.includes(sellerSlug) ? 1 : 0),
    [followedStoreSlugs]
  );

  const value = useMemo(
    () => ({
      followedStoreSlugs,
      toggleFollowedStore,
      isFollowingStore,
      getFollowerCount,
    }),
    [followedStoreSlugs, toggleFollowedStore, isFollowingStore, getFollowerCount]
  );

  return (
    <FollowedStoresContext.Provider value={value}>
      {children}
    </FollowedStoresContext.Provider>
  );
}

export function useFollowedStores() {
  const context = useContext(FollowedStoresContext);

  if (!context) {
    throw new Error("useFollowedStores must be used within FollowedStoresProvider");
  }

  return context;
}
