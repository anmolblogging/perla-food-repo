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
    id: "bites-strips",
    label: "Crispy Bites & Strips",
    top: "18%",
    left: "26%",
    bg: "#E6F0FA",
    accent: "#00538B",
    strong: "#0C3057",
    blurb: "Golden-crumbed chicken strips, bites, popcorn and fries, sealed at peak crisp.",
    stripe: "repeating-linear-gradient(135deg, #D0E4F7, #D0E4F7 14px, #B9D7F2 14px, #B9D7F2 28px)",
    items: [
      { name: "Chicken Strips", sub: "Extra Crispy, 750g pack" },
      { name: "Chicken Bites", sub: "Extra Crispy, 750g pack" },
      { name: "Chicken Popcorn", sub: "Extra Crispy, 750g pack" },
      { name: "Chicken Fries", sub: "Extra Crispy, 750g pack" },
    ],
  },
  {
    id: "nuggets",
    label: "Nuggets & Poppers",
    top: "14%",
    left: "58%",
    bg: "#FFF8E7",
    accent: "#F9B418",
    strong: "#0C3057",
    blurb: "Golden, crispy nuggets portioned for quick family meals.",
    stripe: "repeating-linear-gradient(135deg, #FFF0CC, #FFF0CC 14px, #FFE099 14px, #FFE099 28px)",
    items: [
      { name: "Chicken Nuggets", sub: "Extra Crispy, 750g pack" },
    ],
  },
  {
    id: "fillets",
    label: "Fillets & Cubes",
    top: "40%",
    left: "78%",
    bg: "#E6F0FA",
    accent: "#00538B",
    strong: "#0C3057",
    blurb: "Premium chicken fillets sized for the perfect burger bun.",
    stripe: "repeating-linear-gradient(135deg, #D0E4F7, #D0E4F7 14px, #B9D7F2 14px, #B9D7F2 28px)",
    items: [
      { name: "Buffalo Chicken Fillet", sub: "Born Wild, 350g pack" },
    ],
  },
  {
    id: "cheese",
    label: "Cheese-Stuffed Range",
    top: "84%",
    left: "50%",
    bg: "#FFF8E7",
    accent: "#F9B418",
    strong: "#0C3057",
    blurb: "Molten cheese cores wrapped in tender chicken and crispy crumbs.",
    stripe: "repeating-linear-gradient(135deg, #FFF0CC, #FFF0CC 14px, #FFE099 14px, #FFE099 28px)",
    items: [
      { name: "Cheesy Chicken Strips", sub: "Say Cheese, 300g pack" },
      { name: "Cheesy Chicken Bites", sub: "Say Cheese, 300g pack" },
      { name: "Cheddar Jalapeño Chicken Bites", sub: "Cheddar Jalapeño, 300g pack" },
    ],
  },
  {
    id: "flavored",
    label: "Marinated & Flavored",
    top: "62%",
    left: "24%",
    bg: "#E6F0FA",
    accent: "#00538B",
    strong: "#0C3057",
    blurb: "Fiery peri-peri, roasted garlic & herbs, and wild buffalo chicken bites.",
    stripe: "repeating-linear-gradient(135deg, #D0E4F7, #D0E4F7 14px, #B9D7F2 14px, #B9D7F2 28px)",
    items: [
      { name: "Peri Peri Chicken Bites", sub: "Very Peri, 300g pack" },
      { name: "Buffalo Chicken Bites", sub: "Born Wild, 300g pack" },
      { name: "Garlic & Herbs Chicken Strips", sub: "Garlic & Herbs, 300g pack" },
    ],
  },
];
