import posthog from "posthog-js";

export type SkuDecisionEventName =
  | "sku_decision_tile_exposed"
  | "example_view_click"
  | "access_request_click"
  | "pricing_conversation_opt_in";

export interface SkuDecisionEventRecord {
  eventName: SkuDecisionEventName;
  sellerId: string;
  sellerSlug: string;
  offerVersion: string;
  occurredAt: string;
}

const STORAGE_KEY = "fashionhero:sku-decision-events";
const BROWSER_EVENT_NAME = "fashionhero:sku-decision-event";
const MAX_STORED_EVENTS = 100;

function isSkuDecisionEventName(value: unknown): value is SkuDecisionEventName {
  return (
    value === "sku_decision_tile_exposed" ||
    value === "example_view_click" ||
    value === "access_request_click" ||
    value === "pricing_conversation_opt_in"
  );
}

function isSkuDecisionEventRecord(value: unknown): value is SkuDecisionEventRecord {
  if (typeof value !== "object" || value === null) return false;

  const candidate = value as Record<string, unknown>;
  return (
    isSkuDecisionEventName(candidate.eventName) &&
    typeof candidate.sellerId === "string" &&
    typeof candidate.sellerSlug === "string" &&
    typeof candidate.offerVersion === "string" &&
    typeof candidate.occurredAt === "string"
  );
}

function readStoredEvents(): SkuDecisionEventRecord[] {
  const rawEvents = window.localStorage.getItem(STORAGE_KEY);
  if (!rawEvents) return [];

  const parsedEvents: unknown = JSON.parse(rawEvents);
  if (!Array.isArray(parsedEvents)) return [];

  return parsedEvents.filter(isSkuDecisionEventRecord);
}

export function trackSkuDecisionEvent(
  eventName: SkuDecisionEventName,
  payload: Pick<SkuDecisionEventRecord, "sellerId" | "sellerSlug" | "offerVersion">
): boolean {
  if (typeof window === "undefined") return false;

  const record: SkuDecisionEventRecord = {
    ...payload,
    eventName,
    occurredAt: new Date().toISOString(),
  };

  try {
    const nextEvents = [...readStoredEvents(), record].slice(-MAX_STORED_EVENTS);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEvents));
    window.dispatchEvent(new CustomEvent(BROWSER_EVENT_NAME, { detail: record }));
    posthog.capture(eventName, {
      seller_id: payload.sellerId,
      seller_slug: payload.sellerSlug,
      offer_version: payload.offerVersion,
    });
    return true;
  } catch {
    return false;
  }
}

export function getStoredSkuDecisionEvents(): SkuDecisionEventRecord[] {
  if (typeof window === "undefined") return [];

  try {
    return readStoredEvents();
  } catch {
    return [];
  }
}
