/*
  The Lymphatic Sculpt Method: private preview prepared by BizBuzz.
  Copy is based on the business's public Facebook page. Prices, session
  lengths and the studio details are placeholders for the preview only.
*/
export const brand = {
  name: "The Lymphatic Sculpt Method",
  short: "Lymphatic Sculpt",
  email: "thelymphatic@yahoo.com",
  shop: "https://amzn.to/4rzwapd",
  place: "Charlotte studio and live online classes",
};

export const nav = [
  { href: "#method", label: "The method" },
  { href: "#map", label: "Body map" },
  { href: "#sessions", label: "Sessions" },
  { href: "#learn", label: "Learn at home" },
  { href: "#faq", label: "Questions" },
];

export const sheet = (n: number) => `/images/lymph-sculpt/p${n}.jpg`;

export type Point = {
  id: string;
  n: number;
  x: number;
  y: number;
  name: string;
  method: string;
  line: string;
  feel: string;
};

/* x and y are positions inside a 240 by 580 body drawing. */
export const points: Point[] = [
  {
    id: "neck",
    n: 1,
    x: 120,
    y: 70,
    name: "Neck and jawline",
    method: "Lymphatic drainage",
    line: "Feather-light, slow strokes guide fluid toward the collarbone, where every session begins.",
    feel: "Light, rhythmic, calming",
  },
  {
    id: "shoulders",
    n: 2,
    x: 88,
    y: 98,
    name: "Shoulders and upper back",
    method: "Lymphatic drainage",
    line: "Melts the held, heavy feeling of long desk days and opens the route to the underarm nodes.",
    feel: "Warm and rolling",
  },
  {
    id: "arms",
    n: 3,
    x: 58,
    y: 152,
    name: "Upper arms",
    method: "Brazilian sculpting",
    line: "Long upward sweeps along the inner arm to smooth the look of the upper arm and ease puffiness.",
    feel: "Flowing, a little firmer",
  },
  {
    id: "belly",
    n: 4,
    x: 130,
    y: 230,
    name: "Abdomen",
    method: "Brazilian sculpting",
    line: "Slow clockwise circles that may help temporarily reduce bloating and define the waistline.",
    feel: "Slow circles",
  },
  {
    id: "waist",
    n: 5,
    x: 92,
    y: 190,
    name: "Waist and lower back",
    method: "Sculpting and wood therapy",
    line: "Contouring work along the waistline, finished with wooden tools for a defined, sculpted look.",
    feel: "Firm and shaping",
  },
  {
    id: "hips",
    n: 6,
    x: 74,
    y: 302,
    name: "Hips and thighs",
    method: "Wood therapy",
    line: "Wooden rollers glide in long lines to smooth and contour, with pressure that stays comfortable.",
    feel: "Deep, never painful",
  },
  {
    id: "knees",
    n: 7,
    x: 86,
    y: 424,
    name: "Knees",
    method: "Lymphatic drainage",
    line: "Gentle pumping around the joint for that puffy, swollen-knee feeling after long days on your feet.",
    feel: "Soft and pumping",
  },
  {
    id: "legs",
    n: 8,
    x: 80,
    y: 500,
    name: "Calves and ankles",
    method: "Drainage and sculpting",
    line: "Upward strokes from ankle to knee to lighten tired, heavy legs at the end of the day.",
    feel: "Upward and light",
  },
];

export const principles = [
  {
    t: "Gentle first",
    d: "Every session starts light. Lymph moves best under soft, slow pressure, and your body tells us when it is ready for more.",
  },
  {
    t: "Shaped by hand",
    d: "Rhythmic Brazilian movements and wooden tools work together to enhance your natural contours, never to force them.",
  },
  {
    t: "Never painful",
    d: "More pressure does not mean better results. We work at a level that feels good, and adjust the moment you ask.",
  },
];

export const sessions = [
  {
    id: "drainage",
    name: "Brazilian Lymphatic Drainage",
    mins: 60,
    price: 120,
    pic: 1,
    line: "Slow, rhythmic movements that encourage lymphatic flow and ease puffiness. Ideal as your first visit.",
    list: ["Full lymph node warm-up", "Light, flowing pressure", "Aftercare guide"],
  },
  {
    id: "sculpt",
    name: "Brazilian Body Sculpting",
    mins: 90,
    price: 165,
    pic: 4,
    line: "A firmer, more dynamic sequence that combines drainage with contouring to enhance your natural shape.",
    list: ["Drainage first, then sculpting", "Waist, hips, thighs and arms", "Contour check-in"],
  },
  {
    id: "wood",
    name: "Maderotherapy, Wood Therapy",
    mins: 75,
    price: 140,
    pic: 9,
    line: "Hand-finished wooden tools roll and glide over oiled skin for a defined, sculpted finish.",
    list: ["Wooden rollers and cups", "Targeted contouring", "Warm oil finish"],
  },
  {
    id: "online",
    name: "Personal Online Class",
    mins: 45,
    price: 60,
    pic: 3,
    line: "A live one-to-one class where you learn the movements for your own body and routine, from home.",
    list: ["Live video with the specialist", "Routine built around you", "Notes sent afterwards"],
  },
];

export const steps = [
  {
    t: "Arrive and set your intention",
    d: "A short chat about what you would like to feel and change. We agree the pressure level before we begin.",
    tip: "Skip a large meal for about two hours before.",
  },
  {
    t: "Open the pathways",
    d: "We start at the lymph nodes, so the fluid has somewhere to go. Slow, soft, unhurried.",
    tip: "Breathe low and slow. It helps.",
  },
  {
    t: "Drain and sculpt",
    d: "Rhythmic strokes move fluid toward the nodes, then sculpting and wood therapy shape the areas you chose.",
    tip: "Speak up if anything is too much.",
  },
  {
    t: "Finish and take it home",
    d: "A warm finish, a simple aftercare sheet and a short routine you can repeat at home.",
    tip: "Drink water before and after your session.",
  },
];

export const lessons = [
  { t: "Lymphatic massage at home", part: "Part 1", area: "Full routine" },
  { t: "Say goodbye to swollen knees", part: "Lesson", area: "Knees" },
  { t: "Smooth out your upper arms", part: "Lesson", area: "Arms" },
  { t: "Debloat your belly", part: "Lesson", area: "Abdomen" },
  { t: "Your legs, your night-time routine", part: "Lesson", area: "Legs" },
];

export const faqs = [
  {
    q: "Will it hurt?",
    a: "No. Your massage should never be painful. More pressure does not mean better results, so we always work at a level that feels comfortable and adjust whenever you ask.",
  },
  {
    q: "What is the difference between drainage and Brazilian sculpting?",
    a: "Manual lymphatic drainage is gentle, slow and uses very light pressure to encourage flow. Brazilian lymphatic massage is more dynamic and rhythmic, typically uses firmer pressure and adds contouring movements. Many clients enjoy both in one visit.",
  },
  {
    q: "Is this a medical treatment?",
    a: "No. This is wellness massage and education, not medical advice. If you have unexplained swelling, an active infection, a medical condition or recent surgery, please check with a healthcare professional before booking.",
  },
  {
    q: "How should I prepare?",
    a: "Stay hydrated before and after, and avoid a large meal for about two hours beforehand. Wear something comfortable and tell us about anything we should know.",
  },
  {
    q: "Can I learn to do this at home?",
    a: "Yes. Short tutorials cover the arms, belly, knees and legs, and a personal online class builds a routine around your body. Consistency matters more than intensity.",
  },
];
