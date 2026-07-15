// Data ported verbatim from the DNFI Factory standalone design.

export interface CategoryItem {
  name: string;
  sub: string;
}

export interface Category {
  id: string;
  label: string;
  top: string;
  left: string;
  bg: string;
  accent: string;
  strong: string;
  blurb: string;
  stripe: string;
  items: CategoryItem[];
}

export const heritageData = [
  {
    id: "stage-1",
    tag: "2021 · NEW INDUSTRIAL AREA, DOHA",
    title: "A new standard opens its doors.",
    body: "DNFI Factory begins operations in Doha’s New Industrial Area, built from day one to process Natural beef, lamb and poultry the right way — not just cut it.",
  },
  {
    id: "stage-2",
    tag: "ONE STANDARD, EVERY BATCH",
    title: "From recipe to freezer, one promise.",
    body: "Every product is Zabiha-certified, quality-checked and formed to spec — so the batch in your freezer today matches the one from last month.",
  },
  {
    id: "stage-3",
    tag: "TODAY",
    title: "Trusted on tables across Qatar.",
    body: "From home kitchens to hotel kitchens, DNFI Factory supplies a growing range of Natural processed meat and poultry products across the country.",
  },
];

export const badgesData = [
  { id: "badge-1", value: "2021", label: "Founded in Doha" },
  { id: "badge-2", value: "100%", label: "Natural Certified" },
  { id: "badge-3", value: "Farm→Freezer", label: "Cold Chain" },
  { id: "badge-4", value: "QA", label: "Made In Qatar" },
];

export const mfgStepsData = [
  { num: "01", title: "Intake & Inspection", body: "Natural-certified beef, lamb and poultry checked on arrival." },
  { num: "02", title: "Season & Form", body: "Recipes portioned and formed to exact spec, batch after batch." },
  { num: "03", title: "Bread & Cook-Set", body: "Coating and par-cooking calibrated for oven, air-fryer and pan." },
  { num: "04", title: "Blast Freeze & Pack", body: "Flash-frozen at peak, sealed, and moved into cold chain." },
];

export const qualityData = [
  { id: "q1", title: "Zabiha Natural, Certified", body: "Every batch processed to strict Zabiha rites, supervised by a recognized Natural authority." },
  { id: "q2", title: "HACCP-Aligned Processing", body: "Hazard controls checked at every station, from intake through to freezing." },
  { id: "q3", title: "Unbroken Cold Chain", body: "Chilled and frozen handling maintained end-to-end, farm to freezer to door." },
  { id: "q4", title: "Full Traceability", body: "Every pack traces back to its source batch — nothing leaves without a record." },
];

export const innovationTagsData = [
  "Test-Kitchen Developed",
  "Freezer-Engineered",
  "Chef-Tasted",
  "Natural By Design",
];

/** Shorts from the brand channel — youtube.com/@PerlaFoodQatar/shorts. */
export const innovationShortsData = [
  { id: "9JTlMOOc0II", title: "نكهات جديدة لألذ سناك من بيرلا" },
  { id: "vH2Zg0qJHyw", title: "يوم الغدا يقلب كارثة، بيرلا تدخل عالخط و تضبط الوضع" },
];

export const categoriesData: Category[] = [
  {
    id: "bites",
    label: "Crispy Bites & Strips",
    top: "18%",
    left: "26%",
    bg: "#F1E4CC",
    accent: "#8A5A2B",
    strong: "#8A5A2B",
    blurb: "Golden-crumbed chicken and beef, breaded for a restaurant-grade crunch.",
    stripe: "repeating-linear-gradient(135deg, #E7D6B8, #E7D6B8 14px, #DEC9A4 14px, #DEC9A4 28px)",
    items: [
      { name: "Chicken Popcorn", sub: "Bite-Sized" },
      { name: "Chicken Strips", sub: "Crispy Coated" },
      { name: "Beef Bites", sub: "Golden Crumb" },
      { name: "Spicy Strips", sub: "Peri-Peri Heat" },
    ],
  },
  {
    id: "nuggets",
    label: "Nuggets & Poppers",
    top: "14%",
    left: "58%",
    bg: "#F4E9D6",
    accent: "#B98A2E",
    strong: "#7A5A18",
    blurb: "Bite-sized favorites, portioned for family tables and quick meals.",
    stripe: "repeating-linear-gradient(135deg, #D9C4A0, #D9C4A0 14px, #CBB187 14px, #CBB187 28px)",
    items: [
      { name: "Classic Nuggets", sub: "Family Pack" },
      { name: "Cheese Poppers", sub: "Molten Core" },
      { name: "Jalapeño Poppers", sub: "Spiced Kick" },
      { name: "Mini Nuggets", sub: "Kids Size" },
    ],
  },
  {
    id: "fillets",
    label: "Fillets & Cubes",
    top: "40%",
    left: "78%",
    bg: "#F0DCC8",
    accent: "#A85C3E",
    strong: "#A85C3E",
    blurb: "Pre-portioned, ready to cook — zero prep, zero waste.",
    stripe: "repeating-linear-gradient(135deg, #E2CBA8, #E2CBA8 14px, #D4B68F 14px, #D4B68F 28px)",
    items: [
      { name: "Breast Fillet", sub: "Tender Cut" },
      { name: "Chicken Cubes", sub: "Pre-Diced" },
      { name: "Fillet 1kg", sub: "Family Pack" },
      { name: "Fillet 2kg", sub: "Bulk Pack" },
    ],
  },
  {
    id: "classics",
    label: "Ready-to-Cook Classics",
    top: "60%",
    left: "76%",
    bg: "#E9D9C9",
    accent: "#6E1F30",
    strong: "#6E1F30",
    blurb: "Burgers, koftas and sausages built for the everyday table.",
    stripe: "repeating-linear-gradient(135deg, #DFC7A2, #DFC7A2 14px, #D0B389 14px, #D0B389 28px)",
    items: [
      { name: "Beef Burger", sub: "Char-Grill Ready" },
      { name: "Chicken Burger", sub: "Crispy Patty" },
      { name: "Kofta Skewers", sub: "Spiced Blend" },
      { name: "Beef Sausages", sub: "Pan or Grill" },
    ],
  },
  {
    id: "cheese",
    label: "Cheese-Stuffed Range",
    top: "84%",
    left: "50%",
    bg: "#F6EDD9",
    accent: "#C9A227",
    strong: "#6E5410",
    blurb: "Molten cheese cores, breaded and ready for the fryer or oven.",
    stripe: "repeating-linear-gradient(135deg, #E9D8BC, #E9D8BC 14px, #DBC49E 14px, #DBC49E 28px)",
    items: [
      { name: "Cheese Nuggets", sub: "Molten Center" },
      { name: "Mozzarella Sticks", sub: "Golden Crumb" },
      { name: "Cheesy Bites", sub: "Family Favorite" },
      { name: "Jalapeño Cheese", sub: "Spiced Melt" },
    ],
  },
  {
    id: "marinated",
    label: "Marinated & Flavored",
    top: "62%",
    left: "24%",
    bg: "#EBD4CE",
    accent: "#8C3A34",
    strong: "#8C3A34",
    blurb: "Peri-peri, garlic & herb, and buffalo-style seasoning built in.",
    stripe: "repeating-linear-gradient(135deg, #DCC29B, #DCC29B 14px, #CDAE81 14px, #CDAE81 28px)",
    items: [
      { name: "Peri-Peri Strips", sub: "Fiery Marinade" },
      { name: "Garlic & Herb", sub: "Signature Blend" },
      { name: "Buffalo Bites", sub: "Tangy Heat" },
      { name: "BBQ Strips", sub: "Smoky Glaze" },
    ],
  },
];
