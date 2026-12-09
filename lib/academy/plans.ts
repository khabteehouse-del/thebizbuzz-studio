// The three AI Masterclasses, named as in the Masterclass Series Introduction PDF.
// Prices (PKR) are only used inside the private console, never on the public form.
// Full price is 6,000 / 12,000 / 24,000 and the launch offer is 25% off.

export type PlanId = "essentials" | "productivity" | "solutions" | "undecided";

export type Plan = {
  id: PlanId;
  name: string;
  level: string;
  offerPrice: number;
};

export const PLANS: Plan[] = [
  { id: "essentials", name: "The AI Operator", level: "Basic", offerPrice: 4500 },
  { id: "productivity", name: "The AI Automator", level: "Intermediate", offerPrice: 9000 },
  { id: "solutions", name: "The AI Builder", level: "Advanced", offerPrice: 18000 },
];

export function planName(id: string): string {
  return PLANS.find((p) => p.id === id)?.name ?? "Not sure yet";
}

export function planOffer(id: string): number {
  return PLANS.find((p) => p.id === id)?.offerPrice ?? 0;
}

export const LEVELS = [
  "Complete beginner",
  "I use AI sometimes",
  "I use AI regularly",
  "I build things with AI",
];

export const CLASS_TIMES = ["Morning", "Afternoon", "Evening", "Weekend"];

// WhatsApp contacts shown after someone enrolls.
export const CONTACTS = [
  { name: "Faraz Akhtar", role: "Founder, BizBuzz", wa: "923133330908", shown: "+92 313 3330908" },
  { name: "Amrit Hayat", role: "Co-Founder, BizBuzz", wa: "923082222728", shown: "+92 308 2222728" },
];
