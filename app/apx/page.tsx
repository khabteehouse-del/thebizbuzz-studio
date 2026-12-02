import { Shell } from "@/components/apx/shell";
import {
  Hero,
  Marquee,
  Challenge,
  Programs,
  Detail,
  Services,
  Wall,
  Stats,
  PlansSec,
  Reviews,
  Faq,
  Final,
  Foot,
} from "@/components/apx/sections";

export default function ApxPage() {
  return (
    <Shell>
      <Hero />
      <Marquee />
      <Challenge />
      <Programs />
      <Detail />
      <Services />
      <Wall />
      <Stats />
      <PlansSec />
      <Reviews />
      <Faq />
      <Final />
      <Foot />
    </Shell>
  );
}
