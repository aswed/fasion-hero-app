"use client";

import { AnnouncementBar } from "./announcement-bar";
import { Header } from "./header";
import { Footer } from "./footer";
import { CartProvider, useCart } from "./cart-provider";
import { WishlistProvider, useWishlist } from "./wishlist-provider";
import { QuickViewProvider } from "./quick-view-provider";
import { AuthProvider } from "./auth-provider";
import { FollowedStoresProvider } from "./followed-stores-provider";
import { SellerPromoToolsProvider } from "./store/seller-promo-tools-provider";

function ShellInner({ children }: { children: React.ReactNode }) {
  const { openCart, itemCount } = useCart();
  const { wishlistItems } = useWishlist();

  return (
    <>
      <AnnouncementBar />
      <Header onCartOpen={openCart} cartCount={itemCount} wishlistCount={wishlistItems.length} />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <FollowedStoresProvider>
            <SellerPromoToolsProvider>
              <QuickViewProvider>
                <ShellInner>{children}</ShellInner>
              </QuickViewProvider>
            </SellerPromoToolsProvider>
          </FollowedStoresProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}
