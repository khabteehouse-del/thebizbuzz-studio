/* Private preview content for Maria's Wax Bar. Prices and reviews are sample
   placeholders, to be replaced with the real menu before launch. */

export const brand = {
  name: "Maria's Wax Bar",
  tag: "Master Waxer and Beauty Educator",
  community: "73K",
};

export type ServiceId = "underarm" | "half" | "full" | "arms" | "back" | "bikini" | "brows";

export const menu: { id: ServiceId; name: string; price: number; mins: number }[] = [
  { id: "underarm", name: "Underarms", price: 12, mins: 15 },
  { id: "half", name: "Half legs", price: 25, mins: 25 },
  { id: "full", name: "Full legs", price: 38, mins: 40 },
  { id: "arms", name: "Arms", price: 18, mins: 25 },
  { id: "back", name: "Back and shoulders", price: 28, mins: 30 },
  { id: "bikini", name: "Bikini line", price: 22, mins: 20 },
  { id: "brows", name: "Brows and lip", price: 14, mins: 15 },
];

export const treatments = [
  {
    id: "underarm" as ServiceId,
    title: "Underarms",
    line: "Quick, clean and long lasting. Smooth for weeks, not days.",
    from: "£12",
    time: "15 min",
    img: "/images/marias-wax-bar/p1-underarm.jpg",
    alt: "A woman with her arm raised showing smooth underarms",
  },
  {
    id: "full" as ServiceId,
    title: "Legs",
    line: "Half or full, soft pink wax that grips hair, not skin.",
    from: "£25",
    time: "25 to 40 min",
    img: "/images/marias-wax-bar/p2-legs.jpg",
    alt: "Smooth glowing legs after a wax treatment",
  },
  {
    id: "arms" as ServiceId,
    title: "Arms",
    line: "Light, even and kind to sensitive skin, finished with a calming glaze.",
    from: "£18",
    time: "25 min",
    img: "/images/marias-wax-bar/p3-arms.jpg",
    alt: "Smooth arms with a soft glow",
  },
  {
    id: "back" as ServiceId,
    title: "Back and shoulders",
    line: "A precise, comfortable wax for the places you cannot reach yourself.",
    from: "£28",
    time: "30 min",
    img: "/images/marias-wax-bar/p4-back.jpg",
    alt: "A smooth back after waxing",
  },
];

export const steps = [
  { n: "01", t: "Chat first", d: "A quick consult about your skin, your hair and what you want. No pressure, no rush." },
  { n: "02", t: "Prep", d: "Clean, calm and numbed where needed. Your skin is prepped before any wax touches it." },
  { n: "03", t: "Wax", d: "Warm pink wax, a steady hand and fast strips. Ten years of practice, one smooth pass." },
  { n: "04", t: "Glow", d: "Soothing finish and clear aftercare, so the smooth lasts and your skin stays happy." },
];

export const academy = [
  {
    t: "Wax trainings",
    d: "Learn the method behind the results. Hands-on technique, skin knowledge and client care, taught by a master waxer.",
    tag: "For new and working waxers",
  },
  {
    t: "Content coaching",
    d: "Turn your craft into a following. Filming, storytelling and posting that books out a diary.",
    tag: "For beauty pros",
  },
  {
    t: "Digital guides",
    d: "Step-by-step guides you can start today, at your pace, from the studio that built a 73K community.",
    tag: "Instant download",
  },
];

export const reviews = [
  { n: "Hannah R.", t: "Honestly the calmest wax I have ever had. In and out, no drama, and my skin looked amazing after." },
  { n: "Layla M.", t: "Maria explains everything and makes you feel completely at ease. I will never go anywhere else." },
  { n: "Priya S.", t: "Smooth for weeks. The studio is gorgeous and the whole experience feels like a treat." },
];

export const faqs = [
  { q: "Does waxing hurt?", a: "Most people find it quick and very manageable. Maria uses soft wax and a gentle technique, and talks you through it so you always know what is coming." },
  { q: "How long should my hair be?", a: "About the length of a grain of rice, roughly a quarter inch. If it is shorter, we will tell you honestly whether to wait." },
  { q: "How long does it last?", a: "Usually three to six weeks, and regular waxing makes hair finer and slower to return." },
  { q: "Is it okay on sensitive skin?", a: "Yes. Tell us about your skin when you book and the wax and aftercare are chosen to suit it." },
  { q: "Do you run trainings?", a: "Yes. Maria teaches wax trainings and content coaching for beauty professionals. Ask about the next dates." },
];

export const ticker = ["Underarms", "Legs", "Arms", "Back", "Bikini", "Brows", "Pink wax", "Master waxer", "Trainings"];
