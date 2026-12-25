/* DON CHISPA: fictional street food cart, demo design by BizBuzz. */
export const PHONE = "(512) 555-0147";
export const TEL = "+15125550147";
const WA = "923133330908";

export const waLink = (text: string) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
export const WA_HELLO = waLink("Hi! I am looking at the DON CHISPA demo website.");

export const img = (n: string) => `/images/don-chispa/${n}.webp`;

export const nav = [
  { href: "#menu", label: "Menu" },
  { href: "#don-dog", label: "The Don Dog" },
  { href: "#street", label: "The street" },
  { href: "#tonight", label: "Find the cart" },
];

export type Item = {
  id: string;
  name: string;
  text: string;
  price: number;
  heat: number;
  pic: string;
  tone: string;
};

export const menu: Item[] = [
  { id: "dog", name: "The Don Dog", text: "Snappy beef dog, cheese, salsa roja, jalapeños", price: 8, heat: 2, pic: "dog", tone: "yellow" },
  { id: "burrito", name: "Fat Burrito", text: "Steak, beans, rice and melted cheese", price: 12, heat: 1, pic: "burrito", tone: "teal" },
  { id: "fries", name: "Loaded Fries", text: "Carne asada, queso, pico, pickled jalapeños", price: 10, heat: 2, pic: "fries", tone: "pink" },
  { id: "burger", name: "Double Smash", text: "Two crispy patties, double cheese, soft bun", price: 11, heat: 0, pic: "burger", tone: "lime" },
  { id: "tacos", name: "Three Tacos", text: "Charred steak, onion, cilantro, fresh lime", price: 9, heat: 3, pic: "tacos", tone: "orange" },
  { id: "churros", name: "Hot Churros", text: "Fried to order, rolled in cinnamon sugar", price: 6, heat: 0, pic: "churros", tone: "violet" },
];

export const combo: Item = {
  id: "combo",
  name: "The Whole Block",
  text: "Street corn with chili and cheese, a pile of churros and an icy lime cooler. Made for two, finished by one.",
  price: 15,
  heat: 1,
  pic: "combo",
  tone: "yellow",
};

/* Index matches Date.getDay(): 0 is Sunday. */
export const week = [
  { day: "Sunday", spot: "Mueller, by the lake", time: "11am to 5pm" },
  { day: "Monday", spot: "Resting the grill", time: "Closed" },
  { day: "Tuesday", spot: "Downtown, 2nd Street", time: "11am to 3pm" },
  { day: "Wednesday", spot: "The Domain", time: "11am to 8pm" },
  { day: "Thursday", spot: "South Congress", time: "5pm to 11pm" },
  { day: "Friday", spot: "East 6th Street", time: "6pm to 2am" },
  { day: "Saturday", spot: "Rainey Street", time: "6pm to 2am" },
];

export const packs = [
  { id: "snack", name: "Snack stop", each: 14, text: "Dogs and fries, 2 hours" },
  { id: "fiesta", name: "Street fiesta", each: 19, text: "Tacos, dogs, fries, coolers, 3 hours" },
  { id: "block", name: "Whole block", each: 26, text: "The full menu and churros, 4 hours" },
];

export const reviews = [
  { text: "I came for one hot dog. I left with three, a burrito and salsa on my white shirt. Worth it.", name: "Jenna R." },
  { text: "Booked the cart for our wedding after party. People still talk about the fries, not the dress.", name: "Marcus T." },
  { text: "My kids now ask if every road goes past Don. It does now.", name: "Alicia P." },
];

export const faqs = [
  { q: "Can I order ahead?", a: "Yes. Tap what you want on the menu and send it on WhatsApp. It is usually ready in about 15 minutes." },
  { q: "Do you have meat-free food?", a: "Any burrito, taco or fries can be made with grilled peppers and beans. Just say so in your order." },
  { q: "How early should I book the cart?", a: "Two weeks is comfortable. For Fridays and Saturdays, a month is safer." },
  { q: "What about allergies?", a: "Tell us before you order. We cook with wheat, dairy and soy on the same grill, so call us if yours is serious." },
];
