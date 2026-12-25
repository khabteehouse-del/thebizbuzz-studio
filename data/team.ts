export type Tier = "partner" | "specialist";

export type Member = {
  id: string;
  /*
    partner    equity holders and founders, shown in the main row
    specialist works with the team, no ownership implied anywhere
  */
  tier: Tier;
  name: string;
  role: string;
  focus: string;
  /* Drop a photo at public/images/team/<id>.jpg and set this to that path */
  image: string | null;
  /* Empty string hides the link. Add a URL and it appears. */
  linkedin: string;
};

export const team: Member[] = [
  {
    id: "faraz",
    tier: "partner",
    name: "Faraz Akhtar",
    role: "Founder & AI Solutions Lead",
    focus:
      "Two decades in enterprise IT, now building production AI systems. Owns the technical direction of every engagement.",
    image: "/images/team/faraz.jpg",
    linkedin: "",
  },
  {
    id: "amrit",
    tier: "partner",
    name: "Amrit Hayat",
    role: "Co-Founder, Head of Brand and Creative",
    focus:
      "Leads identity, art direction and the creative system that keeps a brand consistent across every surface.",
    image: "/images/team/amrit.jpg",
    linkedin: "",
  },
  {
    id: "farhan",
    tier: "partner",
    name: "Farhan Ahmed Qureshi",
    role: "Regional Director, UAE",
    focus:
      "Client relationships and business development across the Emirates and the wider Gulf.",
    image: "/images/team/farhan.jpg",
    linkedin: "",
  },
  {
    id: "waqas",
    tier: "partner",
    name: "Waqas Sheikh",
    role: "Head of SEO and Search Growth",
    focus:
      "Technical search, content strategy and the measurement that ties both back to pipeline.",
    image: "/images/team/waqas-v2.jpg",
    linkedin: "",
  },
  {
    id: "zainab",
    tier: "specialist",
    name: "Zainab A.",
    role: "Content, Digital Marketing and Lead Generation Specialist",
    focus:
      "Six years of SEO content, digital marketing campaigns and lead generation. Turns research into copy that ranks and outreach that brings in the right prospects.",
    image: "/images/team/zainab.jpg",
    linkedin: "",
  },
  {
    id: "maria",
    tier: "specialist",
    name: "Maria Memon",
    role: "AI and Cybersecurity Specialist and Instructor",
    focus:
      "Certified Ethical Hacker (NAVTTC). Designs and teaches practical, jargon-free cybersecurity courses that show how hackers think and build strong everyday security habits.",
    image: "/images/team/maria.jpg",
    linkedin: "",
  },
  {
    id: "naseem",
    tier: "specialist",
    name: "Muhammad Naseem",
    role: "Graphic & Brand Designer",
    focus:
      "Logo design, brand identity and visual assets, from posters and banners to social media and print collateral.",
    image: "/images/team/naseem.jpg",
    linkedin: "",
  },
  {
    id: "yousuf",
    tier: "specialist",
    name: "Yousuf Paryani",
    role: "Business Development Representative, USA",
    focus:
      "Leads our outreach to US businesses, with years of US work experience and phone sales behind him.",
    image: "/images/team/yousuf.jpg",
    linkedin: "",
  },
];

export const partners = team.filter((member) => member.tier === "partner");
export const specialists = team.filter((member) => member.tier === "specialist");