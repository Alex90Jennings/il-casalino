// Localised media metadata for Il Casino Casalino.
//
// Captions and alt text are keyed by the same locale used everywhere else (see
// LanguageContext). This mirrors the existing per-item convention rather than
// introducing a second translation system; section-level UI strings live in
// src/translations. All paths point at optimised outputs under /media produced by
// `npm run media:optimise` (images) and `npm run media:optimise:videos` (video).
// Source originals in media-originals/ are never referenced by the site.

export type LocalisedText = { en: string; it: string };

export interface MediaImage {
  id: string;
  /** Optimised master WebP; next/image derives responsive/AVIF variants from it. */
  src: string;
  width: number;
  height: number;
  alt: LocalisedText;
  caption: LocalisedText;
  /** Makes the slide a link while it is the active one (the events reel). */
  href?: string;
}

export interface VideoItem {
  id: string;
  /** Web-ready H.264 MP4 (no audio). */
  src: string;
  /** WebP poster shown before playback. */
  poster: string;
  width: number;
  height: number;
  alt: LocalisedText;
  caption: LocalisedText;
}
export type RoomVideo = VideoItem;

// A slide in the first gallery reel: a muted-autoplay video or an image.
export type SharedItem =
  | ({ kind: "video" } & VideoItem)
  | ({ kind: "image" } & MediaImage);

export type RoomKey = "Sole" | "Stella" | "Venere" | "Luna";
export type RoomIcon = "sun" | "star" | "shell" | "moon";
/** Language-independent internal key for a room. Never a translated label. Used
 *  for DOM targets, selector lookups and the active-room scroll sync. */
export type RoomSlug = "sun" | "star" | "venus" | "moon";

export interface RoomMedia {
  key: RoomKey;
  icon: RoomIcon;
  /** Stable, locale-independent identity used by the selector/nav (see RoomSlug). */
  slug: RoomSlug;
  /** Room name — Italian celestial name, English translation (Sun/Star/Venus/Moon). */
  name: LocalisedText;
  /** Exactly three clips for the room, grouped and ordered. */
  videos: VideoItem[];
}

// Selector order: Sole · Stella · Venere · Luna (sun · star · shell · moon).
export const ROOM_ORDER: RoomKey[] = ["Sole", "Stella", "Venere", "Luna"];

const LANDSCAPE = { width: 1280, height: 853 };
const PORTRAIT = { width: 1280, height: 1920 };
const VIDEO = { width: 1280, height: 720 };

// Hero / main image — the arched stone entrance gate.
export const HERO_IMAGE: MediaImage = {
  id: "gate-entrance",
  src: "/media/images/gate-entrance-2560.webp",
  width: 2560,
  height: 1707,
  alt: {
    en: "The arched stone entrance gate of Il Casino Casalino",
    it: "Il portale d'ingresso in pietra ad arco di Il Casino Casalino",
  },
  caption: { en: "Entrance", it: "Ingresso" },
};

// Host portrait — Simona. Shown as a small circular profile photo in the About
// section; the 800w variant is the master (400/800 for 1x/2x).
export const HOST_IMAGE: MediaImage = {
  id: "host",
  src: "/media/images/host-800.webp",
  width: 800,
  height: 1200,
  alt: {
    en: "Simona, your host at Il Casino Casalino",
    it: "Simona, la tua host a Il Casino Casalino",
  },
  caption: { en: "Simona", it: "Simona" },
};

function img(
  id: string,
  shape: typeof LANDSCAPE | typeof PORTRAIT,
  captionEn: string,
  captionIt: string,
  altEn: string,
  altIt: string,
): MediaImage {
  return {
    id,
    src: `/media/images/${id}-1280.webp`,
    ...shape,
    caption: { en: captionEn, it: captionIt },
    alt: { en: altEn, it: altIt },
  };
}

function video(id: string, captionEn: string, captionIt: string): VideoItem {
  return {
    id,
    src: `/media/videos/${id}.mp4`,
    poster: `/media/videos/${id}-poster.webp`,
    ...VIDEO,
    caption: { en: captionEn, it: captionIt },
    alt: { en: `${captionEn} — Il Casino Casalino`, it: `${captionIt} — Il Casino Casalino` },
  };
}

// Shared-area clips (muted autoplay) that lead the first gallery reel.
const SHARED_VIDEOS: VideoItem[] = [
  video("breakfast", "Breakfast", "La colazione"),
  video("living-room-video", "The living room", "Il soggiorno"),
  video("billiards", "Billiard room", "Sala biliardo"),
  video("orange", "Citrus grove", "Agrumeto"),
  video("clip-1", "The property", "La proprietà"),
  video("clip-2", "The countryside", "La campagna"),
  video("courtyard-video", "Courtyard", "Corte"),
];

// Shared-area photos — a deliberate, stable order (exteriors → interiors →
// dining → garden → setting). gate-entrance is the hero and is not repeated.
const SHARED_IMAGES: MediaImage[] = [
  img("courtyard", LANDSCAPE, "Courtyard", "Corte", "The sunlit stone courtyard", "La corte in pietra illuminata dal sole"),
  img("angle", PORTRAIT, "The residence", "La dimora", "A view of the historic stone residence", "Uno scorcio della dimora storica in pietra"),
  img("bell", PORTRAIT, "The bell", "La campana", "The old wall bell of the property", "L'antica campana a muro della proprietà"),
  img("chimney", PORTRAIT, "The chimney", "Il comignolo", "A traditional Puglian chimney against the sky", "Un comignolo tradizionale pugliese contro il cielo"),
  img("fireplace", LANDSCAPE, "The fireplace", "Il camino", "The traditional stone fireplace", "Il tradizionale camino in pietra"),
  img("billiard", LANDSCAPE, "Billiard room", "Sala biliardo", "The billiard room with its full-size table", "La sala biliardo con il tavolo da gioco"),
  img("coffee", PORTRAIT, "Breakfast", "La colazione", "A cup of coffee laid out for breakfast", "Una tazza di caffè per la colazione"),
  img("dinner-table", LANDSCAPE, "The dining room", "La sala da pranzo", "The dining table set indoors", "La tavola apparecchiata all'interno"),
  img("outdoor-eating", LANDSCAPE, "Outdoor dining", "Pranzo all'aperto", "A table laid for a meal in the garden", "Una tavola apparecchiata per un pasto nel giardino"),
  img("orto", PORTRAIT, "The vegetable garden", "L'orto", "The property's vegetable garden", "L'orto della proprietà"),
  img("orto-1", LANDSCAPE, "In the garden", "Nell'orto", "Rows of vegetables in the kitchen garden", "Filari di ortaggi nell'orto"),
  img("trees", PORTRAIT, "The grounds", "Il giardino", "Trees in the surrounding grounds", "Gli alberi del giardino circostante"),
  img("flower", PORTRAIT, "In bloom", "In fiore", "Flowers in bloom in the garden", "Fiori in fiore nel giardino"),
  img("cactus", LANDSCAPE, "Greenery", "Le piante", "Mediterranean plants around the property", "Piante mediterranee attorno alla proprietà"),
  img("francavilla", LANDSCAPE, "The property", "La proprietà", "Il Casino Casalino in the Puglian countryside", "Il Casino Casalino nella campagna pugliese"),
  img("pool", LANDSCAPE, "Pool", "Piscina", "The swimming pool set in the garden", "La piscina immersa nel giardino"),
];

// First gallery reel — videos first, then photos. Single source of ordering.
export const SHARED_GALLERY: SharedItem[] = [
  ...SHARED_VIDEOS.map((v) => ({ kind: "video" as const, ...v })),
  ...SHARED_IMAGES.map((i) => ({ kind: "image" as const, ...i })),
];

// Room display names — the single source shared by the video captions and the
// selector icon labels, so both read "Star"/"Stella" in the active locale.
const ROOM_NAMES: Record<RoomKey, LocalisedText> = {
  Sole: { en: "Sun", it: "Sole" },
  Stella: { en: "Star", it: "Stella" },
  Venere: { en: "Venus", it: "Venere" },
  Luna: { en: "Moon", it: "Luna" },
};

function roomVideo(id: string, captionEn: string, captionIt: string, name: LocalisedText): VideoItem {
  return {
    id,
    src: `/media/videos/${id}.mp4`,
    poster: `/media/videos/${id}-poster.webp`,
    ...VIDEO,
    caption: { en: `${name.en} — ${captionEn}`, it: `${name.it} — ${captionIt}` },
    alt: { en: `${name.en} — ${captionEn}`, it: `${name.it} — ${captionIt}` },
  };
}

// Each room has exactly three clips, grouped together (never interleaved).
// Derived from filenames: {room}, {room}-bath, {room}-pillow — Venere has no base
// clip, so it uses {venere-bed, venere-bath, venere-pillow}.
export const ROOMS: Record<RoomKey, RoomMedia> = {
  Sole: {
    key: "Sole",
    icon: "sun",
    slug: "sun",
    name: ROOM_NAMES.Sole,
    videos: [
      roomVideo("sole", "The room", "La camera", ROOM_NAMES.Sole),
      roomVideo("sole-bath", "The bathroom", "Il bagno", ROOM_NAMES.Sole),
      roomVideo("sole-pillow", "Details", "Dettagli", ROOM_NAMES.Sole),
    ],
  },
  Stella: {
    key: "Stella",
    icon: "star",
    slug: "star",
    name: ROOM_NAMES.Stella,
    videos: [
      roomVideo("stella", "The room", "La camera", ROOM_NAMES.Stella),
      roomVideo("stella-bath", "The bathroom", "Il bagno", ROOM_NAMES.Stella),
      roomVideo("stella-pillow", "Details", "Dettagli", ROOM_NAMES.Stella),
    ],
  },
  Venere: {
    key: "Venere",
    icon: "shell",
    slug: "venus",
    name: ROOM_NAMES.Venere,
    videos: [
      roomVideo("venere-bed", "The room", "La camera", ROOM_NAMES.Venere),
      roomVideo("venere-bath", "The bathroom", "Il bagno", ROOM_NAMES.Venere),
      roomVideo("venere-pillow", "Details", "Dettagli", ROOM_NAMES.Venere),
    ],
  },
  Luna: {
    key: "Luna",
    icon: "moon",
    slug: "moon",
    name: ROOM_NAMES.Luna,
    videos: [
      roomVideo("luna", "The room", "La camera", ROOM_NAMES.Luna),
      roomVideo("luna-bath", "The bathroom", "Il bagno", ROOM_NAMES.Luna),
      roomVideo("luna-pillow", "Details", "Dettagli", ROOM_NAMES.Luna),
    ],
  },
};

// Rooms gallery reel — the twelve room videos, grouped by room in selector order
// (Sole → Stella → Venere → Luna), rendered in the same carousel as the reel.
export const ROOM_GALLERY: SharedItem[] = ROOM_ORDER.flatMap((key) =>
  ROOMS[key].videos.map((v) => ({ kind: "video" as const, ...v })),
);

// Past events — every reel is 4:5 portrait at 900w (the skincare shoot is
// cropped to match in optimise-media), so the events page carousels are the
// same size. Ordered as in the optimise-media config.
const EVENT_PORTRAIT = { width: 900, height: 1125 };

function eventImg(id: string, caption: LocalisedText, altEn: string, altIt: string): SharedItem {
  return {
    kind: "image",
    id,
    src: `/media/images/${id}-900.webp`,
    ...EVENT_PORTRAIT,
    caption,
    alt: { en: altEn, it: altIt },
  };
}

const YOGA_CAPTION = { en: "Yoga under the full moon", it: "Yoga sotto la luna piena" };
const yogaImg = (id: string, en: string, it: string) => eventImg(id, YOGA_CAPTION, en, it);

export const YOGA_EVENT_GALLERY: SharedItem[] = [
  yogaImg("yoga-1", "Guests meditating on the steps beside the garden at dusk", "Ospiti in meditazione sui gradini accanto al giardino al tramonto"),
  yogaImg("yoga-2", "The instructor welcoming guests by the pool", "L'insegnante accoglie gli ospiti a bordo piscina"),
  yogaImg("yoga-3", "A side stretch on yoga mats beside the pool", "Un allungamento laterale sui tappetini a bordo piscina"),
  yogaImg("yoga-4", "Guests in warrior pose on the lit terrace steps", "Ospiti nella posizione del guerriero sui gradini illuminati"),
  yogaImg("yoga-5", "Arms raised by the pool in front of the historic house", "Braccia al cielo a bordo piscina davanti alla dimora storica"),
  yogaImg("yoga-6", "Guests stretching among the garden grasses", "Ospiti che si allungano tra le erbe del giardino"),
  yogaImg("yoga-7", "Seated meditation on the lawn", "Meditazione seduta sul prato"),
  yogaImg("yoga-8", "The group seated on the terrace as evening falls", "Il gruppo seduto sulla terrazza al calar della sera"),
  yogaImg("yoga-9", "Child's pose on the lawn by candlelight", "Posizione del bambino sul prato a lume di candela"),
  yogaImg("yoga-10", "Hands joined overhead as the lights come on", "Mani giunte sopra la testa mentre si accendono le luci"),
  yogaImg("yoga-11", "Final relaxation on the steps under the night sky", "Rilassamento finale sui gradini sotto il cielo notturno"),
];

const SKINCARE_CAPTION = { en: "Skincare Ritual", it: "Skincare Ritual" };
const skincareImg = (id: string, en: string, it: string) => eventImg(id, SKINCARE_CAPTION, en, it);

export const SKINCARE_EVENT_GALLERY: SharedItem[] = [
  skincareImg("skincare-1", "A SWAN Cosmetics gift bag, face cream and serum on a stone ledge", "Una shopper SWAN Cosmetics, crema viso e siero su una mensola in pietra"),
  skincareImg("skincare-2", "Skincare products laid out on an antique sideboard", "Prodotti per la cura della pelle su una credenza d'epoca"),
  skincareImg("skincare-3", "The dining room set for the lesson, a mirror at every place", "La sala da pranzo preparata per la lezione, uno specchio per ogni posto"),
  skincareImg("skincare-4", "Table mirrors and products waiting for the guests", "Specchi da tavolo e prodotti in attesa degli ospiti"),
  skincareImg("skincare-5", "Face therapist Lucia Candita by the fireplace", "La face therapist Lucia Candita accanto al camino"),
  skincareImg("skincare-6", "A tray of face creams passed around the table", "Un vassoio di creme viso passato tra gli ospiti"),
  skincareImg("skincare-7", "A drop of cream in a guest's palm", "Una goccia di crema sul palmo di un'ospite"),
  skincareImg("skincare-8", "A guest trying a facial serum", "Un'ospite prova un siero viso"),
  skincareImg("skincare-9", "Fragrance bottles on a painted majolica table", "Flaconi di profumo su un tavolo in maiolica dipinta"),
  skincareImg("skincare-10", "Walnuts and seasonal fruit on a lemon-painted plate", "Noci e frutta di stagione su un piatto decorato a limoni"),
  skincareImg("skincare-11", "A ceramic jug of water with fresh limes", "Una brocca in ceramica con acqua e lime freschi"),
];

const FACE_YOGA_CAPTION = { en: "Face Yoga", it: "Face Yoga" };
const faceYogaImg = (id: string, en: string, it: string) => eventImg(id, FACE_YOGA_CAPTION, en, it);

export const FACE_YOGA_EVENT_GALLERY: SharedItem[] = [
  faceYogaImg("face-yoga-1", "The fire lit in the stone fireplace", "Il fuoco acceso nel camino in pietra"),
  faceYogaImg("face-yoga-2", "The vaulted living room in the evening", "Il salone con le volte, di sera"),
  faceYogaImg("face-yoga-3", "Oranges, sweets and a jug laid out for the guests", "Arance, dolci e una brocca preparati per le ospiti"),
  faceYogaImg("face-yoga-4", "The wood stove glowing in the hall", "La stufa a legna accesa nell'ingresso"),
  faceYogaImg("face-yoga-5", "Guests gathered around the table", "Le ospiti riunite attorno al tavolo"),
  faceYogaImg("face-yoga-6", "Guests smiling at the table, mirrors in hand", "Ospiti sorridenti al tavolo, con gli specchi"),
  faceYogaImg("face-yoga-7", "Tamara Molendini showing a face yoga exercise", "Tamara Molendini mostra un esercizio di face yoga"),
  faceYogaImg("face-yoga-8", "Guests following the lesson in front of their mirrors", "Le ospiti seguono la lezione davanti agli specchi"),
  faceYogaImg("face-yoga-9", "The group around the long table", "Il gruppo attorno al tavolo lungo"),
  faceYogaImg("face-yoga-10", "A group selfie at the end of the afternoon", "Un selfie di gruppo a fine pomeriggio"),
];

const CHI_ASSAGGIA_CAPTION = { en: "Chi assaggia?", it: "Chi assaggia?" };
const chiAssaggiaImg = (id: string, en: string, it: string) => eventImg(id, CHI_ASSAGGIA_CAPTION, en, it);

export const CHI_ASSAGGIA_EVENT_GALLERY: SharedItem[] = [
  chiAssaggiaImg("chi-assaggia-1", "The tasting table set with the evening's wines", "Il tavolo della degustazione con i vini della serata"),
  chiAssaggiaImg("chi-assaggia-2", "Guests helping themselves to wine and focaccia", "Ospiti che si servono vino e focaccia"),
  chiAssaggiaImg("chi-assaggia-3", "Bottles lined up among dried grasses", "Bottiglie allineate tra le spighe"),
  chiAssaggiaImg("chi-assaggia-4", "Rosé poured from an ice bucket", "Il rosato versato dal secchiello del ghiaccio"),
  chiAssaggiaImg("chi-assaggia-5", "The food being prepared in the kitchen", "Il cibo preparato in cucina"),
  chiAssaggiaImg("chi-assaggia-6", "Guests around the wines under the stone arch", "Ospiti attorno ai vini sotto l'arco in pietra"),
  chiAssaggiaImg("chi-assaggia-7", "The vaulted living room full of guests", "Il salone con le volte pieno di ospiti"),
  chiAssaggiaImg("chi-assaggia-8", "Guests tasting by the laid table", "Ospiti che degustano accanto alla tavola apparecchiata"),
  chiAssaggiaImg("chi-assaggia-9", "Angelica Palazzo introducing the wines", "Angelica Palazzo presenta i vini"),
  chiAssaggiaImg("chi-assaggia-10", "The living room set for the tasting", "Il salone preparato per la degustazione"),
  chiAssaggiaImg("chi-assaggia-11", "Small plates of crisps and crudités", "Piattini di stuzzichini e verdure"),
];

// One 4:3 cover per event for the home-page events reel (the rooms-reel shape),
// so the home page loads four photos rather than every event's gallery.
function eventCover(id: string, caption: LocalisedText, altEn: string, altIt: string): MediaImage {
  return { id, src: `/media/images/${id}-1280.webp`, width: 1280, height: 960, caption, alt: { en: altEn, it: altIt } };
}

export const EVENT_COVERS = {
  yoga: eventCover("yoga-cover", { en: "Moonlight Flow", it: "Moonlight Flow" }, "Arms raised by the pool in front of the historic house", "Braccia al cielo a bordo piscina davanti alla dimora storica"),
  skincare: eventCover("skincare-cover", SKINCARE_CAPTION, "Table mirrors and products waiting for the guests", "Specchi da tavolo e prodotti in attesa degli ospiti"),
  faceYoga: eventCover("face-yoga-cover", FACE_YOGA_CAPTION, "Guests around the table during the face yoga masterclass", "Le ospiti attorno al tavolo durante la masterclass di face yoga"),
  chiAssaggia: eventCover("chi-assaggia-cover", CHI_ASSAGGIA_CAPTION, "Glasses of red wine poured behind a row of bottles", "Calici di vino rosso versati dietro una fila di bottiglie"),
};
