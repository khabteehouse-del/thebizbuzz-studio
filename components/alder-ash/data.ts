/* Alder & Ash: fictional modern continental restaurant. Every detail is a placeholder. */

export const brand = {
  name: "Alder & Ash",
  descriptor: "Modern Continental Kitchen",
  line: "Fire. Butter. Time.",
  sub: "Continental, considered.",
  phone: "+1 555 010 0188",
  phoneHref: "tel:+15550100188",
  email: "table@alderandash.example",
  handle: "@alderandash",
  address: "27 Marlowe Row, Your City",
  mapQuery: "Karachi, Pakistan",
  est: "2019",
};

export const img = (n: string) => `/images/alder-ash/${n}.jpg`;

export const fallback = "linear-gradient(135deg,#14221d 0%,#0a1210 100%)";

const catPic: Record<string, string> = { starters: "starter", mains: "main", desserts: "dessert", bar: "drinks" };
const itemPic: Record<string, string> = {
  "Beef tartare": "ingredients",
  "Heirloom beetroot": "ingredients",
  "Sea bass": "ingredients",
  "Rack of lamb": "kitchen",
  "Duck breast": "chef",
  "Butter-poached lobster": "starter",
  "Dry-aged ribeye, 300 g": "main",
  "Chocolate fondant": "dessert",
  "Wine by the glass": "drinks",
};
export const picFor = (cat: string, name: string) => itemPic[name] ?? catPic[cat] ?? "hero";

export const press = ["City Dining Guide", "The Weekend Table", "Gourmet Review", "Table & Fork"];

export const pillars = [
  { k: "Fire", pic: "main", t: "Cooked over live embers.", d: "Alder wood and open flame in a kitchen you can see. Char where it flatters, tenderness where it matters." },
  { k: "Butter", pic: "starter", t: "Classical, never heavy.", d: "Cultured butter, reduced stocks and sauces made to order. Old technique, lighter hand." },
  { k: "Time", pic: "drinks", t: "Nothing is hurried.", d: "Beef dry aged for 45 days. Stocks simmered for 18 hours. A table that is yours for the evening." },
];

export const signatures = [
  { name: "Dry-aged ribeye", note: "300 g, bone marrow butter, pommes purée", price: "62", pic: "main" },
  { name: "Butter-poached lobster", note: "Saffron beurre blanc, shaved fennel", price: "68", pic: "starter" },
  { name: "Duck breast, cherry jus", note: "Celeriac, roasted hazelnut, thyme", price: "44", pic: "chef" },
  { name: "Chocolate fondant", note: "Single-origin dark, vanilla bean gelato", price: "18", pic: "dessert" },
];

export type Item = { n: string; d: string; p: string; t?: string };

export const menu: { key: string; label: string; note: string; items: Item[] }[] = [
  {
    key: "starters",
    label: "Starters",
    note: "To begin, and to share.",
    items: [
      { n: "Burrata, charred peach", d: "Hazelnut, aged balsamic, basil oil", p: "18", t: "V" },
      { n: "Beef tartare", d: "Smoked yolk, capers, rye crisp", p: "22" },
      { n: "Scallop crudo", d: "Yuzu, green apple, dill oil", p: "24", t: "GF" },
      { n: "Wild mushroom velouté", d: "Truffle crème, chive, toasted brioche", p: "16", t: "V" },
      { n: "Heirloom beetroot", d: "Whipped goat cheese, walnut, honey", p: "17", t: "V" },
      { n: "Foie gras parfait", d: "Fig compote, warm brioche", p: "26" },
    ],
  },
  {
    key: "mains",
    label: "Mains",
    note: "From the fire and the pan.",
    items: [
      { n: "Dry-aged ribeye, 300 g", d: "Bone marrow butter, pommes purée, red wine jus", p: "62", t: "Signature" },
      { n: "Butter-poached lobster", d: "Saffron beurre blanc, shaved fennel", p: "68", t: "Signature" },
      { n: "Duck breast", d: "Cherry jus, celeriac, roasted hazelnut", p: "44" },
      { n: "Rack of lamb", d: "Herb crust, pomme anna, rosemary jus", p: "52" },
      { n: "Sea bass", d: "Lemon caper butter, charred leek, new potatoes", p: "46", t: "GF" },
      { n: "Wild mushroom risotto", d: "Aged parmesan, thyme, truffle oil", p: "34", t: "V" },
    ],
  },
  {
    key: "desserts",
    label: "Desserts",
    note: "A slow finish.",
    items: [
      { n: "Chocolate fondant", d: "Single-origin dark, vanilla bean gelato", p: "18", t: "Signature" },
      { n: "Crème brûlée", d: "Tonka bean, shortbread", p: "14" },
      { n: "Lemon tart", d: "Torched meringue, raspberry", p: "15" },
      { n: "Cheese course", d: "Three cheeses, quince, oat biscuit", p: "20" },
    ],
  },
  {
    key: "bar",
    label: "Bar and cellar",
    note: "Poured with care.",
    items: [
      { n: "Alder Old Fashioned", d: "Bourbon, smoked maple, orange oil", p: "16" },
      { n: "Ash Martini", d: "Gin or vodka, dry vermouth, olive brine", p: "17" },
      { n: "Smoked Negroni", d: "Gin, bitter, sweet vermouth, applewood smoke", p: "16" },
      { n: "Cedar Spritz", d: "Zero-proof, cedar, citrus, tonic", p: "11", t: "0%" },
      { n: "Wine by the glass", d: "Twelve pours, chosen weekly by our sommelier", p: "from 14" },
      { n: "Single-origin espresso", d: "Or a pot of loose-leaf tea", p: "5" },
    ],
  },
];

export const special = {
  tag: "Chef's special",
  title: "The Chef's Table",
  lead: "Seven courses, cooked in the order the chef wants you to taste them.",
  price: "145",
  pairing: "85",
  courses: [
    "Oyster, cucumber, green apple",
    "Burrata, charred peach",
    "Scallop crudo, yuzu",
    "Wild mushroom velouté",
    "Butter-poached lobster",
    "Dry-aged ribeye or duck breast",
    "Chocolate fondant",
  ],
  weekly: {
    tag: "This week only",
    name: "Whole roasted turbot, for two",
    d: "Beurre noisette, capers, lemon, carved at the table.",
    price: "120",
  },
};

export const chef = {
  name: "Julian Marchetti",
  role: "Executive Chef and Co-founder",
  bio: "Twenty years in kitchens from Lyon to London. Julian cooks the way he was taught: respect the product, season with patience, and let the fire do the talking.",
  quote: "A great plate looks simple. It never is.",
  facts: [
    ["20 years", "in professional kitchens"],
    ["45 days", "dry ageing, in house"],
    ["12", "wines poured by the glass"],
  ],
};

export const space = [
  { t: "The main room", d: "Seventy covers. Low light, dark oak, a long banquette and the open kitchen in view." },
  { t: "Private dining", d: "A closed room for 8 to 14 guests with its own menu, host and entrance." },
  { t: "The chef's counter", d: "Eight seats at the pass. Watch the fire, talk to the cooks." },
  { t: "The cellar", d: "Four hundred labels, with a sommelier on every service." },
];

export const reviews = [
  { q: "The most confident cooking in the city.", s: "City Dining Guide" },
  { q: "Quiet luxury on a plate. We booked again before dessert.", s: "The Weekend Table" },
  { q: "The ribeye alone is worth the evening.", s: "Gourmet Review" },
];

export const hours = [
  ["Tuesday to Thursday", "18:00 to 23:00"],
  ["Friday and Saturday", "18:00 to 00:00"],
  ["Sunday lunch", "12:30 to 16:00"],
  ["Monday", "Closed"],
];

export const goodToKnow = [
  ["Dress code", "Smart casual. Jackets welcome, never required."],
  ["Dietary needs", "Vegetarian, gluten free and allergy menus. Tell us when you book."],
  ["Private events", "Birthdays, anniversaries and business dinners for up to 14."],
  ["Gift cards", "Digital or printed, from 50. Valid for twelve months."],
];

export const marquee = ["Fire", "Butter", "Time", "Continental, considered", "Dry aged in house", "Cooked over alder", "Est. 2019"];

export const numbers = [
  { n: 45, u: "days", t: "Dry ageing, in house" },
  { n: 18, u: "hours", t: "For every stock" },
  { n: 400, u: "labels", t: "In the cellar" },
  { n: 70, u: "covers", t: "One room, one pace" },
];
