import { Shell } from "@/components/brias-wax-bar/shell";
import {
  Hero,
  Marquee,
  Treatments,
  How,
  Price,
  Gallery,
  Story,
  Academy,
  Reviews,
  Faq,
  Final,
  Foot,
} from "@/components/brias-wax-bar/sections";

export default function BriasWaxBarPage() {
  return (
    <Shell>
      <Hero />
      <Marquee />
      <Treatments />
      <How />
      <Price />
      <Gallery />
      <Story />
      <Academy />
      <Reviews />
      <Faq />
      <Final />
      <Foot />
    </Shell>
  );
}
