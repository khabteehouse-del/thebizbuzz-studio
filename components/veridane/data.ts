/*
  Veridane University: a fictional university website made by BizBuzz as a demo.
  All names, numbers and people are invented. The photos are AI generated.
*/

export const IMG = "/images/veridane";

export const ALT: Record<string, string> = {
  t01: "Lecturer drawing a diagram on a glass whiteboard",
  t02: "Two students walking through a library aisle",
  t03: "Two researchers in a lab holding a blue flask",
  t04: "Sandstone clock tower across the campus lawn",
  t05: "Graduates in navy gowns tossing their caps",
  t06: "Students assembling a robotic arm",
  t07: "Student painting a colourful canvas",
  t08: "Students talking in a circle on the lawn",
  t09: "Sprinter running on a misty track",
  t10: "Packed tiered lecture hall",
  t11: "Student with a laptop on stone steps",
  t12: "Professor smiling in a book lined office",
  t13: "Lecturer with a silver bob writing on glass",
  t14: "Two students sharing a laptop",
  t15: "Student on a library ladder",
  t16: "Researchers at a microscope",
  t17: "Friends at a cafe table, one using a wheelchair",
  t18: "Professor with a bow tie lecturing",
  t19: "Students studying on the lawn",
  t20: "Students launching a drone",
  t21: "Student building an architecture model",
  t22: "Student reading by a window",
  t23: "Seminar discussion circle",
  t24: "Student photographing the clock tower",
  t25: "Graduates in navy gowns with sky blue stoles laughing",
  t26: "Basketball rebound in an indoor court",
  t27: "Swimmer smiling in a bright pool",
  t28: "Student orchestra with a cellist",
  t29: "Two student actors rehearsing on stage",
  t30: "Friends sharing lunch in the canteen",
  t31: "Students studying in a dorm room",
  t32: "Students at a clubs fair",
  t33: "Football training at sunrise",
  t34: "Yoga class on the lawn at golden hour",
  t35: "Clock tower at dusk with cyclists",
  t36: "Aerial view of a graduation procession",
};

/* Two big tiles that land last, and 32 small tiles. Phones show the first 24 small ones. */
export const BIG = ["t04", "t05"];
export const SMALL = [
  "t25", "t01", "t26", "t14", "t27", "t06", "t28", "t11",
  "t29", "t03", "t30", "t09", "t31", "t07", "t32", "t12",
  "t33", "t16", "t34", "t21", "t35", "t22", "t36", "t02",
  "t08", "t10", "t15", "t17", "t18", "t20", "t23", "t24",
];
export const PHONE_SMALL = 24;

export const nav = [
  { label: "Vision", href: "/veridane#vision" },
  { label: "Programmes", href: "/veridane#programmes" },
  { label: "Faculty", href: "/veridane#faculty" },
  { label: "Research", href: "/veridane#research" },
  { label: "Admissions", href: "/veridane#admissions" },
  { label: "Scholarships", href: "/veridane#scholarships" },
  { label: "Campus", href: "/veridane#campus" },
];

export const stats = [
  { n: "38,000", l: "Students from 90 countries" },
  { n: "140", l: "Undergraduate and postgraduate programmes" },
  { n: "14:1", l: "Students for every teacher" },
  { n: "94%", l: "In work or study within six months" },
];

export const faculties = [
  {
    name: "Engineering and Computing",
    icon: "chip",
    count: "24 programmes",
    items: ["Software and AI", "Civil and Structural", "Electrical Power", "Robotics"],
  },
  {
    name: "Business and Economics",
    icon: "chart",
    count: "19 programmes",
    items: ["Finance", "Marketing", "Entrepreneurship", "Supply Chain"],
  },
  {
    name: "Medicine and Health",
    icon: "pulse",
    count: "16 programmes",
    items: ["Nursing", "Pharmacy", "Public Health", "Physiotherapy"],
  },
  {
    name: "Law and Government",
    icon: "scale",
    count: "11 programmes",
    items: ["Law (LLB)", "International Relations", "Public Policy", "Criminology"],
  },
  {
    name: "Arts, Design and Media",
    icon: "brush",
    count: "22 programmes",
    items: ["Architecture", "Film and Media", "Communication Design", "Music"],
  },
  {
    name: "Natural Sciences",
    icon: "flask",
    count: "18 programmes",
    items: ["Chemistry", "Biotechnology", "Physics", "Environmental Science"],
  },
];

export const steps = [
  { n: "01", t: "Apply online", d: "Fill the five minute form. No fee for the spring intake." },
  { n: "02", t: "Academic review", d: "Our admissions team reads your results and your story." },
  { n: "03", t: "Receive an offer", d: "Most decisions arrive within ten working days." },
  { n: "04", t: "Enrol and settle in", d: "Choose a hostel, meet your adviser and join orientation." },
];

export const scholarships = [
  { t: "Veridane Merit Award", a: "Up to 100% of tuition", d: "For the highest scoring applicants in every faculty, renewed each year." },
  { t: "Need Based Grant", a: "Up to 70% of tuition", d: "For talented students whose families need support to make study possible." },
  { t: "Global Scholars", a: "A full year, funded", d: "For international students who add a new voice to our classrooms." },
];

export const voices = [
  { img: "t11", n: "Maya R.", p: "Computer Science, final year", q: "My adviser answered my first email in an hour. That is how the whole place feels." },
  { img: "t14", n: "Daniel K.", p: "Business and Economics, second year", q: "I joined a start up club in week one and pitched to real investors by spring." },
  { img: "t22", n: "Sana M.", p: "Architecture, third year", q: "The studios are open all night and nobody ever tells you to go home and sleep." },
];

export const campusStrip = [
  { img: "t25", t: "Ceremonies" },
  { img: "t28", t: "Music" },
  { img: "t33", t: "Sport" },
  { img: "t34", t: "Wellbeing" },
  { img: "t35", t: "Evenings" },
  { img: "t36", t: "Graduation" },
];

export const programmes = [
  "Computer Science (BSc)",
  "Software and AI (BSc)",
  "Business Administration (BBA)",
  "Economics and Finance (BSc)",
  "Nursing (BSN)",
  "Pharmacy (PharmD)",
  "Law (LLB)",
  "Architecture (BArch)",
  "Film and Media (BA)",
  "Biotechnology (BSc)",
  "Master of Business Administration",
  "Master of Data Science",
];

export const faq: { q: string; a: string }[] = [
  {
    q: "What are the tuition fees?",
    a: "Undergraduate programmes start from $9,800 a year for local students and $16,500 for international students. Scholarships can cover up to 100%.",
  },
  {
    q: "When do applications close?",
    a: "The spring intake closes on 28 February and the autumn intake closes on 30 June. Early applicants hear back faster.",
  },
  {
    q: "Do you offer scholarships?",
    a: "Yes. We have the Veridane Merit Award, a Need Based Grant and Global Scholars. You are considered automatically when you apply.",
  },
  {
    q: "Can I live on campus?",
    a: "Yes. Single and shared rooms are available in four residence halls, all within a ten minute walk of the lecture buildings.",
  },
  {
    q: "Which programmes are most popular?",
    a: "Computer Science, Business Administration, Nursing and Architecture. Software and AI is our fastest growing programme.",
  },
  {
    q: "Is my degree recognised abroad?",
    a: "Our degrees follow the British honours framework and carry credits that transfer to American universities, so you can continue abroad.",
  },
  {
    q: "What documents do I need to apply?",
    a: "Your latest transcripts, a copy of your ID, a short personal statement and one reference. International students also add a language certificate.",
  },
  {
    q: "How do I book a campus tour?",
    a: "Tours run Monday to Saturday at 10:00 and 15:00. Send the apply form with the word Tour in the message and we will confirm a slot.",
  },
];
