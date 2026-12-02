/* Private preview content for APX (working name). Names, prices and reviews are samples. */

export const CUR = "$";
const I = "/images/apx/";

export const phases = [
  { d: "Days 1 to 11", t: "Ignite", p: "Full assessment, mobility reset, habit setup and your first strength block with your mentor." },
  { d: "Days 12 to 22", t: "Build", p: "Progressive loading, tracked meals and two coached sessions a week to build the base." },
  { d: "Days 23 to 33", t: "Shape", p: "Targeted shaping work, conditioning intervals and a refined nutrition plan." },
  { d: "Days 34 to 44", t: "Peak", p: "Test week, final measurements, progress shoot and your plan for the next 90 days." },
];

export const programs = [
  { id: "shaping", name: "Body Shaping Zone", tag: "Sculpt and tone", img: I + "p1-shaping.jpg", pos: "50% 30%", d: "A dedicated studio for targeted sculpting: glutes, core and arms, coached in small groups with mirror feedback.", pts: ["Small group classes", "Posture and form coaching", "Monthly body scan"] },
  { id: "fatloss", name: "Fat Loss Treatments", tag: "Burn smart", img: I + "p2-fatloss.jpg", pos: "50% 45%", d: "Interval training, metabolic conditioning and a dietician plan built around your numbers, not a template.", pts: ["Metabolic conditioning", "Dietician plan included", "Weekly check-ins"] },
  { id: "muscle", name: "Muscle Gain Programs", tag: "Build size", img: I + "p3-muscle.jpg", pos: "50% 30%", d: "Heavy, structured strength blocks with a spotter on every lift and supplement guidance from our specialists.", pts: ["Progressive overload plans", "Spotter on heavy lifts", "Supplement specialist"] },
  { id: "strength", name: "Strength Floor", tag: "Lift heavy", img: I + "m1-deadlift.jpg", pos: "50% 40%", d: "Platforms, racks and calibrated plates in a dark, focused hall. Technique first, then load.", pts: ["Platforms and racks", "Technique clinics", "Open 5am to midnight"] },
];

export const services = [
  { id: "physio", name: "Physio and Recovery", img: I + "s1-physio.jpg", d: "Hands-on physiotherapy, injury rehab and sports massage, in the same building as your training." },
  { id: "diet", name: "Dieticians", img: I + "s2-dietician.jpg", d: "Real plans for real life: fat loss, muscle gain or health, reviewed every week by a qualified dietician." },
  { id: "supp", name: "Supplement Specialists", img: I + "s3-supplements.jpg", d: "Honest advice on what works and what is wasted money, matched to your goal and your budget." },
  { id: "counsel", name: "Fitness Counsellors", img: I + "s4-counsellor.jpg", d: "A one to one session to set goals, read your body scan and choose the right program from day one." },
];

export const wall = [
  { img: I + "w1-run.jpg", pos: "50% 30%", cap: "Cardio deck" },
  { img: I + "m2-pullup.jpg", pos: "50% 30%", cap: "Pull day" },
  { img: I + "w2-cable.jpg", pos: "50% 30%", cap: "Cable zone" },
  { img: I + "m3-chalk.jpg", pos: "50% 30%", cap: "Chalk up" },
  { img: I + "w3-lunge.jpg", pos: "50% 30%", cap: "Mobility studio" },
  { img: I + "m4-boxing.jpg", pos: "50% 30%", cap: "Fight corner" },
  { img: I + "w4-ropes.jpg", pos: "50% 30%", cap: "Conditioning" },
];

export const details = [
  { img: I + "c1-back.jpg", cap: "Back" },
  { img: I + "c2-waist.jpg", cap: "Waist" },
  { img: I + "c3-shoulder.jpg", cap: "Shoulders" },
  { img: I + "c4-forearm.jpg", cap: "Grip" },
];

export const stats = [
  { n: 1200, s: "+", l: "active members" },
  { n: 3800, s: "+", l: "challenge finishers" },
  { n: 32, s: "", l: "mentors and specialists" },
  { n: 19, s: "h", l: "open every day" },
];

export const plans = [
  { id: "core", name: "Core", m: 49, hot: false, pts: ["Full gym floor access", "Group classes", "Body scan on joining"] },
  { id: "elite", name: "Elite", m: 89, hot: true, pts: ["Everything in Core", "44 Day Challenge included", "Dietician plan", "Monthly mentor session"] },
  { id: "black", name: "Black", m: 149, hot: false, pts: ["Everything in Elite", "Weekly personal training", "Physio and recovery credits", "Supplement consult"] },
];

export const reviews = [
  { n: "Hamza R.", t: "Lost 11 kg in the 44 days and kept it off. The mentors actually know your name and your numbers." },
  { n: "Ayesha M.", t: "The shaping zone changed how I train. Small group, real feedback, and a physio down the hall when I strained something." },
  { n: "Omar S.", t: "Best gym floor I have trained on. Dark, clean, serious. The dietician plan was the missing piece." },
];

export const faqs = [
  { q: "What is the 44 Day Challenge?", a: "A coached transformation block with four phases, a dietician plan, a mentor and measurements at the start, middle and end." },
  { q: "Can I try before I join?", a: "Yes. Book a free trial day and a counsellor will walk you through the club and build a starter plan." },
  { q: "Do you have women only hours?", a: "Yes. The shaping studio has women only sessions and our mentors include women coaches." },
  { q: "I have an injury. Can I still train?", a: "Yes. Start with a physio assessment and we will design your training around it." },
  { q: "Are supplements required?", a: "No. Our specialists only recommend what supports your goal, and many members use none." },
];

export const ticker = ["Body shaping", "Fat loss", "Muscle gain", "44 Day Challenge", "Physio", "Dieticians", "Elite mentors", "Supplement specialists", "Fitness counsellors"];
