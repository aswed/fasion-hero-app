<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of PostHog analytics into FashionHero. PostHog is initialized client-side via `instrumentation-client.ts` (the recommended approach for Next.js 16.2.1). The project uses `output: "export"` (fully static), so events are sent directly to the EU PostHog host without a reverse proxy. User identity is linked at login and registration via `posthog.identify()`. The SKU Decision View fake door now sends events to PostHog in addition to its existing localStorage tracking. Exception capture (`capture_exceptions: true`) is enabled globally.

| Event | Description | File |
|---|---|---|
| `user_signed_up` | New user successfully completes registration; user is identified in PostHog | `src/app/account/register/page.tsx` |
| `user_logged_in` | User successfully signs in; user is identified in PostHog | `src/app/account/login/page.tsx` |
| `product_added_to_cart` | User adds a product to cart (product id, name, price, color, size, seller id) | `src/components/product-info.tsx` |
| `cart_item_removed` | User removes an item from the cart drawer (product id, name, price) | `src/components/cart-drawer.tsx` |
| `checkout_started` | User clicks the CHECKOUT button in the cart drawer (subtotal, item count) | `src/components/cart-drawer.tsx` |
| `order_placed` | User clicks PLACE ORDER on checkout (total, subtotal, shipping, item count) | `src/app/checkout/page.tsx` |
| `product_wishlisted` | User adds a product to their wishlist (product id) | `src/components/wishlist-button.tsx` |
| `store_followed` | User follows a seller store (seller slug, seller name) | `src/components/store/follow-store-button.tsx` |
| `store_unfollowed` | User unfollows a seller store (seller slug, seller name) | `src/components/store/follow-store-button.tsx` |
| `product_searched` | User types a search query (debounced 600ms) — includes query and result count | `src/components/search-modal.tsx` |
| `search_result_clicked` | User clicks a search result (query, product id, product name) | `src/components/search-modal.tsx` |
| `sku_decision_tile_exposed` | SKU Decision View offer tile becomes visible to a seller | `src/lib/sku-decision-events.ts` |
| `example_view_click` | Seller clicks "See example" on the SKU Decision View offer | `src/lib/sku-decision-events.ts` |
| `access_request_click` | Seller clicks "Request access" on the SKU Decision View offer | `src/lib/sku-decision-events.ts` |
| `pricing_conversation_opt_in` | Seller clicks "Talk pilot" on the SKU Decision View offer | `src/lib/sku-decision-events.ts` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- [Analytics basics dashboard](/dashboard/692251) — all five insights in one place
- [Purchase Conversion Funnel](/insights/053i3oQx) — add-to-cart → checkout started → order placed (funnel)
- [New User Signups](/insights/qyfoLEKt) — daily trend of new registrations
- [Cart Abandonment Rate](/insights/l2NnvtGq) — checkout started vs. order placed over time
- [SKU Decision View Engagement Funnel](/insights/fPf3F4m2) — tile exposed → example viewed → access requested (fake door conversion)
- [Store Follows & Wishlists](/insights/c9Acjf4U) — engagement signals: store follows and product wishlists

### Agent skill

We've left an agent skill folder in your project at `.claude/skills/integration-nextjs-app-router/`. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
