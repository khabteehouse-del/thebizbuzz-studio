export const pillars = [
  { t: "Teach", d: "Small classes, named advisers and assessment that rewards thinking over memory." },
  { t: "Discover", d: "Research that starts in first year, with open labs and funded student projects." },
  { t: "Serve", d: "Degrees built with employers and communities, so learning leaves the campus too." },
];

export const timeline = [
  { y: "1894", d: "Founded as a school of arts and engineering with 62 students." },
  { y: "1958", d: "Royal charter granted and the first honours degrees awarded." },
  { y: "1996", d: "Transfer agreement signed with American partner universities." },
  { y: "2012", d: "Open Labs and the Research Quarter opened on the east campus." },
  { y: "Today", d: "38,000 students from 90 countries on one open campus." },
];

export type Fac = {
  name: string;
  count: string;
  img: string;
  blurb: string;
  items: string[];
  fee: string;
  intake: string;
};

export const facDetail: Fac[] = [
  {
    name: "Engineering and Computing",
    count: "24 programmes",
    img: "t06",
    blurb: "Build working systems from the first term, from robot arms and drones to AI that runs in the real world.",
    items: ["Software and AI", "Civil and Structural", "Electrical Power", "Robotics"],
    fee: "From $11,200 a year",
    intake: "Spring and Autumn",
  },
  {
    name: "Business and Economics",
    count: "19 programmes",
    img: "t14",
    blurb: "Learn finance, markets and leadership by running real ventures with mentors from industry.",
    items: ["Finance", "Marketing", "Entrepreneurship", "Supply Chain"],
    fee: "From $9,800 a year",
    intake: "Spring and Autumn",
  },
  {
    name: "Medicine and Health",
    count: "16 programmes",
    img: "t16",
    blurb: "Clinical teaching in our simulation wards and partner hospitals, with patient contact from year one.",
    items: ["Nursing", "Pharmacy", "Public Health", "Physiotherapy"],
    fee: "From $13,500 a year",
    intake: "Autumn",
  },
  {
    name: "Law and Government",
    count: "11 programmes",
    img: "t23",
    blurb: "Argue in our moot court, work in legal clinics and study policy with people who write it.",
    items: ["Law (LLB)", "International Relations", "Public Policy", "Criminology"],
    fee: "From $10,400 a year",
    intake: "Autumn",
  },
  {
    name: "Arts, Design and Media",
    count: "22 programmes",
    img: "t07",
    blurb: "Studios that never close, public exhibitions every term and a film and sound centre of our own.",
    items: ["Architecture", "Film and Media", "Communication Design", "Music"],
    fee: "From $10,100 a year",
    intake: "Spring and Autumn",
  },
  {
    name: "Natural Sciences",
    count: "18 programmes",
    img: "t03",
    blurb: "Hands on lab work from week one and a final year research project published with your supervisor.",
    items: ["Chemistry", "Biotechnology", "Physics", "Environmental Science"],
    fee: "From $10,800 a year",
    intake: "Spring and Autumn",
  },
];

export const team = [
  { img: "t13", n: "Prof. Helen Marsh", r: "Dean, Natural Sciences", f: "Cell biology and clean water chemistry" },
  { img: "t18", n: "Prof. Walter Brandt", r: "Dean, Law and Government", f: "Constitutional law and public policy" },
  { img: "t01", n: "Dr. Sami Rahman", r: "Head of Computing", f: "Machine learning and robotics" },
];

export const centres = [
  { img: "t06", t: "Centre for Robotics and Automation", d: "Twelve labs, 40 funded student projects a year." },
  { img: "t03", t: "Institute of Applied Chemistry", d: "Clean water and materials research with industry partners." },
  { img: "t20", t: "Aerial Systems Lab", d: "Drones for mapping, farming and disaster response." },
];

export const researchNums = [
  { n: "212", l: "Papers published last year" },
  { n: "46", l: "Industry partners" },
  { n: "$18M", l: "Research funding" },
];

export const news = [
  { img: "t32", d: "12 Jan", tag: "Open day", t: "Spring Open Day on the main lawn", x: "Tours, taster lectures and a scholarships desk. Free entry for families." },
  { img: "t20", d: "27 Jan", tag: "Research", t: "Student built drone wins national prize", x: "A third year team mapped flood zones in under an hour." },
  { img: "t15", d: "09 Feb", tag: "Campus", t: "New riverside library opens late", x: "Open until 2 a.m. every day, with quiet floors and group rooms." },
];

export const partners = ["NORTHBRIDGE", "Halden Labs", "CASCADE", "Meridian Health", "ARCLIGHT", "Pembrook Trust"];
