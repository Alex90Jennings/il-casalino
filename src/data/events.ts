import {
  CHI_ASSAGGIA_EVENT_GALLERY,
  FACE_YOGA_EVENT_GALLERY,
  SKINCARE_EVENT_GALLERY,
  YOGA_EVENT_GALLERY,
  type SharedItem,
} from "./media";

/** Key into `t.events.items`, which holds each event's localised copy. */
export type EventKey = "yoga" | "skincare" | "faceYoga" | "chiAssaggia";

export interface PastEvent {
  key: EventKey;
  gallery: SharedItem[];
  /** What each `{{token}}` in the copy renders as: a link when it has an `href`
   *  (people and partners), otherwise the label in italics. */
  tokens: Record<string, { label: string; href?: string }>;
}

const TAMARA = { label: "Tamara Molendini", href: "https://www.instagram.com/tamimole?dmpr=MmQ5cWQ2bTRtb2Vl" };

// Most recent first.
export const PAST_EVENTS: PastEvent[] = [
  {
    key: "chiAssaggia",
    gallery: CHI_ASSAGGIA_EVENT_GALLERY,
    tokens: {
      mamma: { label: "Mamma cce fueco", href: "https://www.mammaccefuecu.it/" },
      simone: {
        label: "Simone Santoro Enologo",
        href: "https://simonesantoroenologo.it/?srsltid=AY6E9607J7WnMU0rASDxLT7gHpBZK-6gy74gL0-LiVuDXvzn9bkRQSx_",
      },
    },
  },
  {
    key: "faceYoga",
    gallery: FACE_YOGA_EVENT_GALLERY,
    tokens: { tamara: TAMARA },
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
  {
    key: "yoga",
    gallery: YOGA_EVENT_GALLERY,
    tokens: { tamara: TAMARA },
  },
];
