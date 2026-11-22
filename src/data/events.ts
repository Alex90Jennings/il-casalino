import { SKINCARE_EVENT_GALLERY, YOGA_EVENT_GALLERY, type SharedItem } from "./media";

/** Key into `t.events.items`, which holds each event's localised copy. */
export type EventKey = "skincare" | "yoga";

export interface PastEvent {
  key: EventKey;
  gallery: SharedItem[];
  /** What each `{{token}}` in the copy renders as: a link when it has an `href`
   *  (people and partners), otherwise the label in italics. */
  tokens: Record<string, { label: string; href?: string }>;
}

// In the order they took place.
export const PAST_EVENTS: PastEvent[] = [
  {
    key: "yoga",
    gallery: YOGA_EVENT_GALLERY,
    tokens: {
      tamara: { label: "Tamara Molendini", href: "https://www.instagram.com/tamimole?dmpr=MmQ5cWQ2bTRtb2Vl" },
    },
  },
  {
    key: "skincare",
    gallery: SKINCARE_EVENT_GALLERY,
    tokens: {
      ritual: { label: "Skincare Ritual" },
      lucia: { label: "Lucia Candita", href: "https://www.instagram.com/luciacandita_facetherapist?avpt=MXVlaTFpdWl0dGQ0eg==" },
      swan: { label: "SWAN Cosmetics", href: "https://www.cosmeticswan.it" },
    },
  },
];
