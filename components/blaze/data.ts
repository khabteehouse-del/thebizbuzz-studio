export const PHONE = "(813) 555-0142";
export const TEL = "+18135550142";

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Proof", href: "#proof" },
  { label: "Price check", href: "#estimate" },
  { label: "Reviews", href: "#reviews" },
  { label: "Areas", href: "#areas" },
];

export const numbers = [
  { n: "4,800+", l: "Driveways restored" },
  { n: "4.9", l: "Average star rating" },
  { n: "24h", l: "Quote turnaround" },
  { n: "100%", l: "Re-wash guarantee" },
];

export const services = [
  { n: "01", name: "Driveways and walkways", text: "Algae, oil and tire marks lifted off concrete and pavers.", from: "From $149" },
  { n: "02", name: "House wash", text: "Low pressure soft wash that cleans siding without damage.", from: "From $199" },
  { n: "03", name: "Roof soft-wash", text: "Black streaks and moss removed with no shingle blasting.", from: "From $349" },
  { n: "04", name: "Decks and patios", text: "Grey weathered wood and stained pavers brought back.", from: "From $129" },
  { n: "05", name: "Pool cages and lanais", text: "Screens, frames and pool decks cleaned and brightened.", from: "From $179" },
  { n: "06", name: "Commercial lots", text: "Storefronts, dumpster pads and parking lots, done after hours.", from: "From $399" },
];

export type SvcId = "driveway" | "house" | "roof" | "deck" | "cage" | "lot";

export const svcs: {
  id: SvcId;
  name: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  def: number;
  lo: number;
  hi: number;
  floor: number;
}[] = [
  { id: "driveway", name: "Driveway", unit: "sq ft of concrete", min: 200, max: 3000, step: 50, def: 800, lo: 0.22, hi: 0.32, floor: 149 },
  { id: "house", name: "House wash", unit: "sq ft of living area", min: 800, max: 5000, step: 100, def: 2200, lo: 0.1, hi: 0.17, floor: 199 },
  { id: "roof", name: "Roof soft-wash", unit: "sq ft of roof", min: 1000, max: 5000, step: 100, def: 2400, lo: 0.17, hi: 0.26, floor: 349 },
  { id: "deck", name: "Deck or patio", unit: "sq ft of surface", min: 100, max: 1200, step: 25, def: 350, lo: 0.4, hi: 0.65, floor: 129 },
  { id: "cage", name: "Pool cage", unit: "sq ft of cage floor", min: 300, max: 2000, step: 50, def: 900, lo: 0.3, hi: 0.5, floor: 179 },
  { id: "lot", name: "Commercial lot", unit: "sq ft of lot", min: 1000, max: 40000, step: 500, def: 8000, lo: 0.08, hi: 0.14, floor: 399 },
];

export const extras: { id: string; label: string; kind: "pct" | "flat"; v: number }[] = [
  { id: "seal", label: "Protective sealer", kind: "pct", v: 0.35 },
  { id: "rust", label: "Rust and oil spot treatment", kind: "flat", v: 45 },
  { id: "gutter", label: "Gutter and fascia brightening", kind: "flat", v: 79 },
];

export const steps = [
  { n: "01", t: "Tell us what needs blasting", d: "Send a few photos or use the price check. A real person answers within the hour during working days.", b: "Reply in under an hour" },
  { n: "02", t: "We blast it clean", d: "A two person crew arrives with their own water and gear. Surfaces are tested first, so nothing gets damaged.", b: "Same week slots" },
  { n: "03", t: "You walk the finish line", d: "We rinse the edges, tidy up and walk the job with you. Not happy with a spot, we come back and re-wash it free.", b: "Free re-wash promise" },
];

export const reviews = [
  { name: "Marcus T.", where: "Brandon", tag: "Driveway", text: "Our driveway went from green to nearly white in one afternoon. The crew showed up on time and left the yard spotless." },
  { name: "Dana R.", where: "Lutz", tag: "House wash", text: "I was scared a pressure wash would strip the paint. The soft wash was gentle and the house looks brand new." },
  { name: "Priya S.", where: "Wesley Chapel", tag: "Roof soft-wash", text: "Those black streaks on the roof were gone in two hours. Fair price and honest advice about what we did not need." },
  { name: "Luis and Carmen", where: "Riverview", tag: "Pool cage", text: "The cage and the deck sparkle again. They moved every chair and put it all back. Booked them for next year already." },
  { name: "Kevin O.", where: "Clearwater", tag: "Deck", text: "Our grey deck turned honey brown. They even found two loose boards and told us before we stepped on them." },
  { name: "Harbor Dental (sample)", where: "St. Petersburg", tag: "Commercial lot", text: "They cleaned our entrance and parking pad overnight. Patients noticed the next morning. Easy to schedule and invoice." },
];

export const areas = [
  "Tampa", "Brandon", "Riverview", "Wesley Chapel", "Lutz", "Land O' Lakes",
  "Clearwater", "St. Petersburg", "Largo", "Plant City", "Apollo Beach", "Odessa",
];

export const crew = [
  { name: "Jade R.", role: "Crew lead", note: "Soft-wash certified" },
  { name: "Marco D.", role: "Senior technician", note: "Roofs and pool cages" },
  { name: "Eli K.", role: "Technician", note: "Decks and fine detail" },
];
