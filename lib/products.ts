/**
 * Perla's real catalogue, transcribed from the pack artwork on perla-food.com.
 *
 * Every field here is printed on the physical packet — do not "tidy" the
 * values. In particular `breastClaim` is NOT uniform across the range: the
 * 750g classics print "From Chicken Breast" while the flavoured cartons and
 * two of the classics print "100% From Chicken Breast". That distinction is a
 * regulated claim, so each product carries its own exact string rather than a
 * shared constant.
 *
 * `family` drives the hero composition: "classics" are 750g pouches (soft,
 * pillowy silhouette) and sit in the back arc; "flavours" are 300–350g cartons
 * (hard, rectangular silhouette) and sit in the front arc. The silhouette
 * contrast is what gives the assembled cluster its depth.
 */

export type ProductFamily = "classics" | "flavours";

export interface Product {
  id: string;
  img: string;
  nameEn: string;
  nameAr: string;
  /** Flavour lockup printed on the pack, e.g. "VERY PERI". */
  badge: string;
  /** Exact breast claim as printed. Not uniform — see file header. */
  breastClaim: string;
  weight: string;
  protein: string;
  pieces: string;
  /** Energy per 100g, from the traffic-light strip. */
  energy: string;
  /** Dominant colour of the pack's flavour band. */
  accent: string;
  family: ProductFamily;
  desc: string;
}

export const PRODUCTS: Product[] = [
  // ── Flavours — 300–350g cartons ──────────────────────────────────
  {
    id: "peri-peri-bites",
    img: "/products/peri-peri-bites.webp",
    nameEn: "Peri Peri Chicken Bites",
    nameAr: "بايتس دجاج بيري بيري",
    badge: "Very Peri",
    breastClaim: "100% From Chicken Breast",
    weight: "300g",
    protein: "31g",
    pieces: "5 pieces",
    energy: "192cal",
    accent: "#E8472B",
    family: "flavours",
    desc: "Tender, hand-cut chicken breast bites coated in our signature peri peri breadcrumbs. Zesty citrus notes paired with a bold chili kick, perfect for quick air-frying.",
  },
  {
    id: "buffalo-bites",
    img: "/products/buffalo-bites.webp",
    nameEn: "Buffalo Chicken Bites",
    nameAr: "بايتس دجاج بوفالو",
    badge: "Born Wild",
    breastClaim: "100% From Chicken Breast",
    weight: "300g",
    protein: "30g",
    pieces: "5 pieces",
    energy: "221cal",
    accent: "#9B2226",
    family: "flavours",
    desc: "Spicy, bite-sized chicken breast bites tossed in a tangy American-style buffalo crumb. Delivers a slow, satisfying heat and crisp exterior. Best served with cool ranch dip.",
  },
  {
    id: "buffalo-fillet",
    img: "/products/buffalo-fillet.webp",
    nameEn: "Buffalo Chicken Fillet",
    nameAr: "فيليه دجاج بوفالو",
    badge: "Born Wild",
    breastClaim: "100% From Chicken Breast",
    weight: "350g",
    protein: "27g",
    pieces: "2 pieces",
    energy: "221cal",
    accent: "#9B2226",
    family: "flavours",
    desc: "Thick, premium chicken breast fillets infused with our wild buffalo spice recipe. Specially sized and shaped to build the ultimate restaurant-style hot chicken burger at home.",
  },
  {
    id: "cheddar-jalapeno-bites",
    img: "/products/cheddar-jalapeno-bites.webp",
    nameEn: "Cheddar Jalapeño Chicken Bites",
    nameAr: "بايتس دجاج بالشيدر و الهلابينو",
    badge: "Cheddar Jalapeño",
    breastClaim: "100% From Chicken Breast",
    weight: "300g",
    protein: "32g",
    pieces: "5 pieces",
    energy: "198cal",
    accent: "#7AB648",
    family: "flavours",
    desc: "Premium chicken breast bites stuffed with a creamy blend of real cheddar cheese and diced jalapeño peppers. Rich, mildly spicy, and packed with high protein value.",
  },
  {
    id: "cheesy-bites",
    img: "/products/cheesy-bites.webp",
    nameEn: "Cheesy Chicken Bites",
    nameAr: "بايتس دجاج بالجبنة",
    badge: "Cheesy Bites",
    breastClaim: "100% From Chicken Breast",
    weight: "300g",
    protein: "32g",
    pieces: "5 pieces",
    energy: "210cal",
    accent: "#EFA92B",
    family: "flavours",
    desc: "Golden, crispy breast bites featuring a delicious cheese core that melts beautifully upon cooking. A kid-friendly snack that goes from freezer to table in minutes.",
  },
  {
    id: "cheesy-strips",
    img: "/products/cheesy-strips.webp",
    nameEn: "Cheesy Chicken Strips",
    nameAr: "ستربس دجاج بالجبنة",
    badge: "Say Cheese",
    breastClaim: "100% From Chicken Breast",
    weight: "300g",
    protein: "27g",
    pieces: "3 pieces",
    energy: "197cal",
    accent: "#F0B429",
    family: "flavours",
    desc: "Long, tender strips of chicken breast layered with melted cheese inside a crispy golden coating. Ideal for making premium wraps, sliders, or sharing platters.",
  },
  {
    id: "garlic-herbs-strips",
    img: "/products/garlic-herbs-strips.webp",
    nameEn: "Garlic and Herbs Chicken Strips",
    nameAr: "ستربس دجاج بالثوم و الأعشاب",
    badge: "Garlic & Herbs",
    breastClaim: "100% From Chicken Breast",
    weight: "300g",
    protein: "27g",
    pieces: "3 pieces",
    energy: "218cal",
    accent: "#8CC63F",
    family: "flavours",
    desc: "Juicy chicken breast strips seasoned with roasted garlic, cracked black pepper, and garden herbs. Mild, savory flavor profile designed for the whole family to enjoy.",
  },

  // ── Classics — 750g pouches ──────────────────────────────────────
  {
    id: "nuggets",
    img: "/products/nuggets.webp",
    nameEn: "Chicken Nuggets",
    nameAr: "ناجتس دجاج",
    badge: "Extra Crispy",
    breastClaim: "From Chicken Breast",
    weight: "750g",
    protein: "21g",
    pieces: "6 pieces",
    energy: "204cal",
    accent: "#F26A21",
    family: "classics",
    desc: "Our signature extra-crispy chicken nuggets made from tender chicken breast. A timeless classic prepared with zero artificial colorings and certified Zabiha Halal assurance.",
  },
  {
    id: "popcorn",
    img: "/products/popcorn.webp",
    nameEn: "Chicken Popcorn",
    nameAr: "بوب كورن دجاج",
    badge: "Extra Crispy",
    breastClaim: "From Chicken Breast",
    weight: "750g",
    protein: "20g",
    pieces: "15 pieces",
    energy: "189cal",
    accent: "#F26A21",
    family: "classics",
    desc: "Fun, bite-sized chicken popcorn poppers with a light and crunchy breadcrumb coating. The ultimate snack for family movie nights, school lunches, or party hosting.",
  },
  {
    id: "fries",
    img: "/products/fries.webp",
    nameEn: "Chicken Fries",
    nameAr: "أصابع دجاج",
    badge: "Extra Crispy",
    breastClaim: "From Chicken Breast",
    weight: "750g",
    protein: "17g",
    pieces: "10 pieces",
    energy: "211cal",
    accent: "#F26A21",
    family: "classics",
    desc: "Skinny, fun-shaped chicken breast fries designed for maximum crunch and dipping. Perfectly spiced and portioned, making them a fun side dish or quick afternoon bite.",
  },
  {
    id: "strips",
    img: "/products/strips.webp",
    nameEn: "Chicken Strips",
    nameAr: "ستربس دجاج",
    badge: "Extra Crispy",
    breastClaim: "100% From Chicken Breast",
    weight: "750g",
    protein: "36g",
    pieces: "4 pieces",
    energy: "175cal",
    accent: "#F26A21",
    family: "classics",
    desc: "Thick-cut chicken breast strips offering an incredible crunch and robust natural flavor. Highly nutritious, high in protein, and oven-bake friendly for a lighter meal.",
  },
  {
    id: "bites",
    img: "/products/bites.webp",
    nameEn: "Chicken Bites",
    nameAr: "بايتس دجاج",
    badge: "Extra Crispy",
    breastClaim: "100% From Chicken Breast",
    weight: "750g",
    protein: "36g",
    pieces: "6 pieces",
    energy: "173cal",
    accent: "#F26A21",
    family: "classics",
    desc: "All-natural, lightly seasoned chicken breast bites highlighting our premium meat quality. A versatile product ready to be tossed in your favorite homemade sauces.",
  },
];

/**
 * Assembled-cluster geometry.
 *
 * Positions are % offsets from the stage centre; `w` is % of stage width.
 * Classics form a wide, small, high back arc; flavours form a nearer, larger,
 * low front arc that overlaps them. `z` is centre-weighted so the middle of
 * each arc reads as the front of the fan.
 *
 * `enterAngle` distributes every pack evenly around a full circle so they fly
 * in from all 360° on load, rather than from one edge.
 */
export interface Slot {
  x: number;
  y: number;
  rot: number;
  scale: number;
  w: number;
  z: number;
  enterAngle: number;
  enterRot: number;
}

// Tuned against the panel, not the viewport: the cluster has to sit inside the
// navy notch and leave the "Real" / "Good." display type legible on either
// side, so it occupies roughly the middle half of the panel width.
//
// `dipY` and `rot` are deliberately large relative to `spreadX` — that ratio is
// what makes the row read as a curved fan rather than a flat line of packs.
const ARC = {
  classics: { spreadX: 44, baseY: -13, dipY: 16, rot: 38, scale: 1, w: 11.5, z: 10 },
  flavours: { spreadX: 38, baseY: 1, dipY: 20, rot: 44, scale: 1, w: 13.5, z: 30 },
} as const;

/**
 * Deterministic per-position nudges. Without these the fan sweeps too evenly
 * and reads as a machine-made sequence; these break the regularity so it lands
 * like a handful of packs tossed down. Hand-picked rather than random so
 * server and client render identically.
 */
const JITTER: Record<ProductFamily, ReadonlyArray<{ rot: number; y: number }>> = {
  classics: [
    { rot: -5, y: 2 }, { rot: 3, y: -3 }, { rot: -2, y: 1 }, { rot: 4, y: -2 }, { rot: -4, y: 3 },
  ],
  flavours: [
    { rot: 4, y: -2 }, { rot: -5, y: 3 }, { rot: 2, y: -1 }, { rot: -3, y: 2 },
    { rot: 5, y: -3 }, { rot: -2, y: 1 }, { rot: 3, y: -2 },
  ],
};

export const SLOTS: Record<string, Slot> = Object.fromEntries(
  (["classics", "flavours"] as const).flatMap((family) => {
    const items = PRODUCTS.filter((p) => p.family === family);
    const cfg = ARC[family];
    const last = items.length - 1;
    const mid = last / 2;

    return items.map((p, i) => {
      // t sweeps -0.5 → 0.5 across the arc.
      const t = last === 0 ? 0 : i / last - 0.5;
      // Even 360° distribution across the whole catalogue, offset per family so
      // the two arcs don't launch from identical bearings.
      const globalIndex = PRODUCTS.indexOf(p);
      const enterAngle =
        (globalIndex / PRODUCTS.length) * Math.PI * 2 +
        (family === "flavours" ? Math.PI / PRODUCTS.length : 0);

      const j = JITTER[family][i] ?? { rot: 0, y: 0 };

      const slot: Slot = {
        x: t * cfg.spreadX,
        y: cfg.baseY + t * t * cfg.dipY + j.y,
        rot: t * cfg.rot + j.rot,
        scale: cfg.scale,
        w: cfg.w,
        // Centre-weighted: the middle of the arc stacks on top.
        z: cfg.z + Math.round((mid - Math.abs(i - mid)) * 2),
        enterAngle,
        // Spin direction follows which side of the fan it lands on.
        enterRot: t < 0 ? -38 : 38,
      };
      return [p.id, slot] as const;
    });
  })
);
