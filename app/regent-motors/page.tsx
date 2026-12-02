import { Shell } from "@/components/regent-motors/shell";
import {
  Hero,
  Marquee,
  Collection,
  Experience,
  Performance,
  Showroom,
  FinanceSec,
  Drive,
  Reviews,
  Faq,
  Final,
  Foot,
} from "@/components/regent-motors/sections";

export default function RegentMotorsPage() {
  return (
    <Shell>
      <Hero />
      <Marquee />
      <Collection />
      <Experience />
      <Performance />
      <Showroom />
      <FinanceSec />
      <Drive />
      <Reviews />
      <Faq />
      <Final />
      <Foot />
    </Shell>
  );
}
