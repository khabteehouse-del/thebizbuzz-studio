/* Sample data for the design preview. The live engine replaces this. */

export type Lead = {
  id: number;
  name: string;
  category: string;
  city: string;
  rating: number;
  reviews: number;
  website: string;
  email: string;
  phone: string;
  score: number;
  reason: string;
  draft: string;
};

export const client = {
  business: "Sample Roofing Co.",
  niche: "Homeowners needing roof repair",
  area: "Houston, TX (25 mile radius)",
  perDay: 25,
};

export const leads: Lead[] = [
  {
    id: 1,
    name: "Brightwater Dental",
    category: "Dentist",
    city: "Houston",
    rating: 3.6,
    reviews: 41,
    website: "brightwaterdental.example",
    email: "office@brightwaterdental.example",
    phone: "(713) 555-0142",
    score: 92,
    reason: "Site loads slowly and has no online booking. Reviews mention hard to book.",
    draft:
      "Hi, I noticed patients mention how hard it is to book at Brightwater Dental. We help clinics fix that with simple online booking. Open to a 10 minute call this week?",
  },
  {
    id: 2,
    name: "Lone Star HVAC",
    category: "HVAC contractor",
    city: "Sugar Land",
    rating: 4.1,
    reviews: 88,
    website: "lonestarhvac.example",
    email: "info@lonestarhvac.example",
    phone: "(281) 555-0198",
    score: 84,
    reason: "Strong reviews but the website is not mobile friendly.",
    draft:
      "Hi, Lone Star HVAC has great reviews, but your site is hard to use on a phone, where most people search. We can fix that quickly. Worth a short call?",
  },
  {
    id: 3,
    name: "Katy Family Pharmacy",
    category: "Pharmacy",
    city: "Katy",
    rating: 4.4,
    reviews: 120,
    website: "katyfamilypharmacy.example",
    email: "hello@katyfamilypharmacy.example",
    phone: "(832) 555-0117",
    score: 71,
    reason: "No contact form and an outdated homepage.",
    draft:
      "Hi, your customers clearly like Katy Family Pharmacy. Your site could make it easier for them to reach you. Can I show you one idea in 10 minutes?",
  },
  {
    id: 4,
    name: "Gulf Coast Auto Glass",
    category: "Auto glass",
    city: "Pasadena",
    rating: 3.9,
    reviews: 27,
    website: "gulfcoastautoglass.example",
    email: "service@gulfcoastautoglass.example",
    phone: "(713) 555-0166",
    score: 63,
    reason: "Few reviews and no photos of recent work.",
    draft:
      "Hi, I looked at Gulf Coast Auto Glass online and think a few changes could bring you more calls. Open to a quick chat?",
  },
];

export const clients = [
  { name: "Sample Roofing Co.", plan: "First 10 offer", leadsToday: 25, costMonth: 11.8, status: "Active" },
  { name: "Demo Dental Group", plan: "First 10 offer", leadsToday: 25, costMonth: 12.4, status: "Active" },
  { name: "Test Plumbing", plan: "Trial", leadsToday: 10, costMonth: 4.1, status: "Trial" },
];

export const controls = {
  dailyScrapeCap: 300,
  monthlySpendCap: 20,
  spentMonth: 28.3,
};
