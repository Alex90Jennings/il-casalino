import {
  CHI_ASSAGGIA_EVENT_GALLERY,
  EVENT_COVERS,
  FACE_YOGA_EVENT_GALLERY,
  SKINCARE_EVENT_GALLERY,
  YOGA_EVENT_GALLERY,
  type MediaImage,
  type SharedItem,
} from "./media";

/** Key into `t.events.items`, which holds each event's localised copy. */
export type EventKey = keyof typeof EVENT_COVERS;

export interface PastEvent {
  key: EventKey;
  /** URL segment of the event's page, /{locale}/events/{slug}. */
  slug: string;
  /** The single photo shown for the event in the home-page reel. */
  cover: MediaImage;
  gallery: SharedItem[];
  /** What each `{{token}}` in the copy renders as: a link when it has an `href`
   *  (people and partners), otherwise the label in italics. */
  tokens: Record<string, { label: string; href?: string }>;
}

const TAMARA = { label: "Tamara Molendini", href: "https://www.instagram.com/tamimole?dmpr=MmQ5cWQ2bTRtb2Vl" };

// In the order they took place.
export const PAST_EVENTS: PastEvent[] = [
  {
    key: "yoga",
    slug: "moonlight-flow",
    cover: EVENT_COVERS.yoga,
    gallery: YOGA_EVENT_GALLERY,
    tokens: { tamara: TAMARA },
  },
  {
    key: "skincare",
    slug: "skincare-ritual",
    cover: EVENT_COVERS.skincare,
    gallery: SKINCARE_EVENT_GALLERY,
    tokens: {
      ritual: { label: "Skincare Ritual" },
      lucia: { label: "Lucia Candita", href: "https://www.instagram.com/luciacandita_facetherapist?avpt=MXVlaTFpdWl0dGQ0eg==" },
      swan: { label: "SWAN Cosmetics", href: "https://www.cosmeticswan.it" },
    },
  },
  {
    key: "faceYoga",
    slug: "face-yoga",
    cover: EVENT_COVERS.faceYoga,
    gallery: FACE_YOGA_EVENT_GALLERY,
    tokens: { tamara: TAMARA },
  },
  {
    key: "chiAssaggia",
    slug: "chi-assaggia",
    cover: EVENT_COVERS.chiAssaggia,
    gallery: CHI_ASSAGGIA_EVENT_GALLERY,
    tokens: {
      mamma: { label: "Mamma cce fueco", href: "https://www.mammaccefuecu.it/" },
      simone: {
        label: "Simone Santoro Enologo",
        href: "https://simonesantoroenologo.it/?srsltid=AY6E9607J7WnMU0rASDxLT7gHpBZK-6gy74gL0-LiVuDXvzn9bkRQSx_",
      },
    },
  },
];
