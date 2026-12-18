export type Project = {
  id: string;
  name: string;
  category: string;
  /* "client" is built for a real client; "product" is our own build */
  kind: "client" | "product";
  /* One line shown on the tile; the long text sits behind "Details" */
  blurb: string;
  problem: string;
  solution: string;
  stack: string[];
  /* Leave image as null to render a placeholder block instead */
  image: string | null;
  live: string | null;
  repo: string | null;
  /* Short, documented/measured figures only. 2-4 per project. */
  stats: { label: string; value: string }[];
  /*
    How the screenshot sits in its 16:9 frame. Defaults to "cover" (fills
    the frame, crops overflow). Use "contain" for a screenshot whose aspect
    ratio differs enough from 16:9 that cropping would cut off real content
    (e.g. DentiVue's taller login-screen capture). "fill-top" fills the frame
    like cover but crops mostly from the bottom (30% from the top), so a
    capture only slightly taller than 16:9 keeps its logo and loses only
    the least important bottom strip. DentiVue uses it.
  */
  imageFit?: "cover" | "contain" | "fill-top";
  /* Shown first on the Work page, with a Featured badge. */
  featured?: boolean;
  /* Shows a New badge next to the name. */
  isNew?: boolean;
};

export const projects: Project[] = [
  {
    id: "sephora-clinic",
    kind: "client",
    blurb:
      "A bilingual website for a dental and aesthetics studio in Quetta, in the clinic's own black and gold.",
    name: "Sephora Aesthetic & Tooth Studio",
    category: "Web design, dental and aesthetics clinic",
    problem:
      "A private dental and aesthetics studio needed a website as calm and premium as the clinic itself, readable in English or Urdu.",
    solution:
      "We designed and built it in the clinic's black, gold and grey, with a light option, and Book Consultation, Call and WhatsApp on every page.",
    stack: ["Web design", "English and Urdu", "Light and dark themes"],
    image: "/images/work/sephora-brand.webp",
    live: "https://aestheticandtoothstudio.com",
    repo: null,
    stats: [
      { label: "Languages", value: "English and Urdu" },
      { label: "Looks", value: "Two themes" },
    ],
  },
  {
    id: "ahcl-website",
    kind: "client",
    blurb:
      "A corporate website for a Karachi workforce and facility services company with a history since 1970.",
    name: "Ameer Hayat & Company",
    category: "Web design, corporate website",
    problem:
      "A Karachi business support company serving organizations since 1970 had an outdated site that did not show the full range of its work to procurement teams.",
    solution:
      "We designed and built a new corporate website: five service divisions with their own pages, an interactive sector explorer, client logos, a downloadable company profile and honest enquiry forms, with WhatsApp, call and email on every page.",
    stack: ["Next.js", "Corporate web design", "SEO", "Enquiry forms"],
    image: "/images/work/ahcl-website.jpg",
    live: "https://hayat-group-websitee.vercel.app",
    repo: null,
    stats: [
      { label: "Pages", value: "26" },
      { label: "Sectors covered", value: "7" },
    ],
  },
  {
    id: "fluxorx",
    kind: "product",
    blurb:
      "Enterprise AI dashboard: exact numbers where it matters, Claude reasoning for the rest.",
    name: "FluxorX",
    category: "Enterprise AI systems",
    problem:
      "Enterprise AI dashboards fail in two ways. They hallucinate on business-critical numbers, or they cannot handle open-ended questions.",
    solution:
      "A dual-tier architecture that solves both. Deterministic queries for metrics that must be exact, Claude reasoning for everything conversational. Ships with observability, MCP tool exposure and cloud-native deployment across Docker, Azure and Kubernetes.",
    stack: ["Claude", "MCP", "Docker", "Azure", "Kubernetes"],
    image: "/images/work/fluxorx-v2.jpg",
    live: "https://fluxorx.vercel.app",
    repo: "https://github.com/khabteehouse-del/fluxorx",
    stats: [
      { label: "Acceptance criteria met", value: "19 of 19" },
      { label: "Delivery time", value: "48 hours" },
    ],
  },
  {
    id: "veridoc",
    kind: "product",
    blurb:
      "An autonomous agent that reviews contracts and checks every conclusion against the source.",
    name: "VeriDoc",
    category: "Autonomous AI agents",
    problem:
      "Contract review is slow, expensive and inconsistent. Off-the-shelf models speed it up but hallucinate conclusions the contract never contained.",
    solution:
      "A four-step LangGraph agent that extracts clauses, assesses risk, generates summaries and produces a final report. Every conclusion is verified against source data before it reaches the user.",
    stack: ["LangGraph", "Claude", "Next.js", "Vercel"],
    image: "/images/work/veridoc.jpg",
    live: "https://veridoc-two.vercel.app",
    repo: "https://github.com/khabteehouse-del/veridoc",
    stats: [
      { label: "Review time", value: "~12 seconds" },
      { label: "Manual average", value: "92 minutes" },
    ],
  },
  {
    id: "sukoon",
    kind: "product",
    blurb:
      "Session companion software that helps psychologists run calmer, better sessions.",
    name: "Sukoon",
    category: "SaaS for psychologists and clinics",
    problem:
      "Psychologists need a calm way to get a conversation started, especially with children, teens and people who find it hard to talk, and every session should leave a clear record behind.",
    solution:
      "A software-as-a-service platform where each institute gets its own private workspace, with invite-code onboarding, individual psychologist accounts, usage limits and an admin console. Clinicians use age-based activities and questionnaires for kids, teens, adults and older adults, and each one ends in a clear summary, printable session notes and take-home exercise cards. It works on phone, tablet and laptop, needs no names, and erases answers automatically when the session ends. Now onboarding institutes through a free pilot. Designed and built by Amrit Hayat for BizBuzz.",
    stack: ["Multi-institute SaaS", "Admin console", "Invite-code onboarding", "Privacy by design"],
    image: "/images/work/sukoon.jpg",
    live: "https://sukoon-ebon.vercel.app",
    repo: null,
    stats: [
      { label: "Age groups covered", value: "4" },
      { label: "Status", value: "Free pilot" },
    ],
  },
  {
    id: "voyager",
    kind: "product",
    blurb:
      "Our lead finder: ranks local businesses by how provable their problem is and lines up the call.",
    name: "BizBuzz Voyager",
    category: "Lead generation tool",
    problem:
      "Cold outreach starts with guesswork: which business to call, and what to say once they pick up.",
    solution:
      "Voyager ranks local businesses by how provable their problem is, shows them on a map, checks their website and queues the call, so each pitch leads with one real finding. Sign-in is by one-time email code.",
    stack: ["Next.js", "React", "Supabase", "Vercel"],
    image: "/images/work/voyager.jpg",
    live: null,
    repo: null,
    featured: true,
    isNew: true,
    stats: [
      { label: "Screens", value: "Leads, map, queue, dialer" },
      { label: "Sign-in", value: "One-time email code" },
    ],
  },
  {
    id: "quizforge-ai",
    kind: "product",
    blurb:
      "A live quiz arena for classrooms, built in about 2.5 hours as a dependable backup for live workshops.",
    name: "QuizForge AI",
    category: "Live quiz platform for classrooms and workshops",
    problem:
      "A live session cannot afford a tool that stalls. When the internet or a platform fails in front of a full room, the session loses momentum, so the workshop needed its own reliable quiz arena.",
    solution:
      "The host opens a session and students join by code or QR. Scoring rewards accuracy and speed and is calculated on the server, so results cannot be faked. It offers 6 categories and 50 one-tap topics, with AI-assisted question creation, and students join with a nickname only, so no personal data is stored. The design is built with scale in mind, and with the right plan it could grow into a full SaaS product. The possibilities are wide open.",
    stack: ["Vercel", "Supabase", "Serverless API", "Gemini"],
    image: "/images/work/quizforge.jpg",
    live: null,
    repo: null,
    isNew: true,
    stats: [
      { label: "Build time", value: "About 2.5 hours" },
      { label: "Deployments", value: "34 in under 3 hours" },
      { label: "Quiz content", value: "6 categories, 50 topics" },
    ],
  },
  {
    id: "qadir-q",
    kind: "client",
    blurb:
      "A premium brand site for a Karachi handmade bag atelier, designed and launched in one night.",
    name: "Qadir Q",
    category: "Web design, handmade bags",
    problem:
      "A handcrafted pearl, crystal and beaded bag atelier needed a website that felt as refined as its work, and needed it quickly.",
    solution:
      "We designed and launched a boutique storefront in a single night: an editorial hero, a collection page, a story page, refund policy, cart and a WhatsApp ordering button, all tuned to the brand's soft, warm look.",
    stack: ["Web design", "Storefront", "WhatsApp ordering"],
    image: "/images/work/qadir-q.jpg",
    live: "https://preview--qadirq-handmade-bags.lovable.app/",
    repo: null,
    stats: [{ label: "Brief to live", value: "One night" }],
  },
  {
    id: "dentivue",
    kind: "product",
    blurb:
      "Shows a dental patient the likely outcome while keeping their identity private.",
    name: "DentiVue",
    category: "Clinical vision AI",
    problem:
      "Dental patients need to see potential outcomes before committing to a procedure. Standard AI tools regenerate entire faces, which is a privacy risk, or produce results that look nothing like the patient.",
    solution:
      "Regenerates only the mouth region, client-side, preserving patient identity. Pairs the visual with Claude-generated clinical reasoning, positioned as patient communication rather than medical diagnosis.",
    stack: ["Vision AI", "Claude", "Client-side inference"],
    image: "/images/work/dentivue-v2.jpg",
    imageFit: "cover",
    live: "https://project-dentivue.lovable.app",
    repo: null,
    stats: [
      { label: "Input photos", value: "2" },
      { label: "Clinical workup", value: "16 fields" },
      { label: "Outcome variants", value: "3" },
      { label: "Review time", value: "under 5 minutes" },
    ],
  },
  {
    id: "pulsariq",
    kind: "product",
    blurb:
      "Cited answers from internal documents in under two seconds, self-hosted.",
    name: "PulsarIQ",
    category: "Self-hosted enterprise RAG",
    problem:
      "Enterprises want to search internal documents in natural language, but cannot send that data to external model APIs.",
    solution:
      "Cited answers in under two seconds, with a self-hosted deployment path for regulated environments where data cannot leave the client's own infrastructure.",
    stack: ["RAG", "Vector search", "Self-hosted", "Enterprise RBAC"],
    image: "/images/work/pulsariq.jpg",
    live: "https://pulsariq.vercel.app",
    repo: "https://github.com/khabteehouse-del/pulsariq",
    stats: [
      { label: "Answer time", value: "< 2 seconds" },
      { label: "Context precision", value: "93.33% (vs 0.70 target)" },
    ],
  },
  {
    id: "sadat-transport",
    kind: "client",
    blurb:
      "Google Business Profile optimization for a heavy equipment, crane and transport company.",
    name: "Sadat Transport & Contracting",
    category: "Client work, local search",
    problem:
      "Customers searching for crane rental, heavy equipment and transport find a company through its Google listing first: the profile, services, photos and reviews they see before they call.",
    solution:
      "We optimized their Google Business Profile so the listing is complete, accurate and ready to be found when customers search for their services.",
    stack: ["Google Business Profile", "Local search", "Reviews"],
    image: "/images/work/sadat-crane.jpg",
    imageFit: "fill-top",
    live: null,
    repo: null,
    stats: [{ label: "Google rating today", value: "4.9 from 40 reviews" }],
  },
  {
    id: "mb-autoparts",
    kind: "client",
    blurb:
      "Inventory and operations system for a Miami auto parts business.",
    name: "MB Auto Parts",
    category: "Client build, Miami USA",
    problem:
      "Running a parts business means knowing what is in stock, what just came in and what is selling, without digging through spreadsheets.",
    solution:
      "A custom inventory system with a live operations dashboard, incoming and outgoing stock, low-stock alerts, sales and cashflow analytics, Excel export and an admin sign-in.",
    stack: ["Inventory", "Low-stock alerts", "Sales analytics", "Excel export"],
    image: "/images/work/mb-autoparts.jpg",
    live: null,
    repo: null,
    stats: [],
  },
];
