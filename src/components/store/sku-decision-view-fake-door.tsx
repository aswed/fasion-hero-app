"use client";

import { ArrowRight, Eye, MessageCircle } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { SKU_DECISION_VIEW_OFFER } from "@/data/sku-decision-view";
import { trackSkuDecisionEvent } from "@/lib/sku-decision-events";
import type { Seller } from "@/types";

interface SkuDecisionViewFakeDoorProps {
  seller: Seller;
  isExampleVisible: boolean;
  onExampleVisibleChange: (isVisible: boolean) => void;
  sectionId: string;
}

type ConfirmationKind = "access" | "pilot";

export function SkuDecisionViewFakeDoor({
  seller,
  isExampleVisible,
  onExampleVisibleChange,
  sectionId,
}: SkuDecisionViewFakeDoorProps) {
  const [confirmation, setConfirmation] = useState<ConfirmationKind | undefined>();
  const [trackingError, setTrackingError] = useState<string | undefined>();
  const exposureTracked = useRef(false);

  const trackingPayload = useMemo(
    () => ({
      sellerId: seller.id,
      sellerSlug: seller.slug,
      offerVersion: SKU_DECISION_VIEW_OFFER.version,
    }),
    [seller.id, seller.slug]
  );

  function track(eventName: Parameters<typeof trackSkuDecisionEvent>[0]) {
    const tracked = trackSkuDecisionEvent(eventName, trackingPayload);
    if (!tracked) {
      setTrackingError("We could not save this interaction. Please try again.");
      return false;
    }

    setTrackingError(undefined);
    return true;
  }

  useEffect(() => {
    if (exposureTracked.current) return;

    exposureTracked.current = true;
    trackSkuDecisionEvent("sku_decision_tile_exposed", trackingPayload);
  }, [trackingPayload]);

  function handleExampleClick() {
    track("example_view_click");
    onExampleVisibleChange(true);
    setConfirmation(undefined);
  }

  function handleAccessRequestClick() {
    if (track("access_request_click")) {
      setConfirmation("access");
    }
  }

  function handlePricingConversationClick() {
    if (track("pricing_conversation_opt_in")) {
      setConfirmation("pilot");
    }
  }

  return (
    <section
      id={sectionId}
      className="mt-8 scroll-mt-24 grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start"
    >
      <div className="rounded-[32px] bg-charcoal p-6 text-white md:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-white/58">
              Seller platform services
            </p>
            <h2 className="text-2xl font-light tracking-[-0.02em] md:text-3xl">
              {SKU_DECISION_VIEW_OFFER.name}
            </h2>
          </div>
          <p className="inline-flex w-fit rounded-full border border-white/18 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/78">
            {SKU_DECISION_VIEW_OFFER.priceMonthlyPln} PLN/month
          </p>
        </div>

        <p className="mt-5 max-w-2xl text-[15px] leading-7 text-white/76">
          {SKU_DECISION_VIEW_OFFER.promise}
        </p>

        <button
          type="button"
          onClick={handleExampleClick}
          className="btn-cta mt-7 bg-white text-charcoal hover:opacity-90"
        >
          <Eye className="mr-2 size-4" aria-hidden="true" />
          See example
        </button>
      </div>

      <div className="rounded-[32px] border border-black/8 bg-white p-6 md:p-8">
        {isExampleVisible ? (
          <>
            <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-warm-gray">
              Example insight
            </p>
            <h3 className="text-2xl font-light text-charcoal">Return-adjusted SKU signal</h3>
            <p className="mt-4 text-[15px] leading-7 text-charcoal/76">
              {SKU_DECISION_VIEW_OFFER.exampleInsight}
            </p>

            <div className="mt-6 border-t border-black/10 pt-5">
              <p className="text-[12px] text-warm-gray">
                Pilot access price:{" "}
                <span className="font-medium text-charcoal">
                  {SKU_DECISION_VIEW_OFFER.priceMonthlyPln} PLN/month
                </span>
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={handleAccessRequestClick} className="btn-cta justify-center">
                  <ArrowRight className="mr-2 size-4" aria-hidden="true" />
                  Request access
                </button>
                <button
                  type="button"
                  onClick={handlePricingConversationClick}
                  className="btn-cta-outline justify-center"
                >
                  <MessageCircle className="mr-2 size-4" aria-hidden="true" />
                  Talk pilot
                </button>
              </div>
            </div>

            {confirmation ? (
              <p className="mt-4 rounded-2xl bg-cream-light px-4 py-3 text-sm leading-6 text-charcoal/76">
                {confirmation === "access"
                  ? "Access request saved. The FashionHero team can follow up with pilot details."
                  : "Pilot conversation opt-in saved. The FashionHero team can reach out about pricing."}
              </p>
            ) : null}
          </>
        ) : (
          <div className="flex h-full min-h-[220px] flex-col justify-center">
            <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-warm-gray">
              Preview locked
            </p>
            <h3 className="text-2xl font-light text-charcoal">A decision layer before the next reorder</h3>
            <p className="mt-4 text-[15px] leading-7 text-charcoal/72">
              The sample insight appears here after the seller opens the example from the offer tile.
            </p>
          </div>
        )}

        {trackingError ? (
          <p className="mt-4 text-sm leading-6 text-red-700">{trackingError}</p>
        ) : null}
      </div>
    </section>
  );
}
