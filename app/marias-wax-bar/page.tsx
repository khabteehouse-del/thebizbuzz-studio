import { Shell } from "@/components/marias-wax-bar/shell";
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
} from "@/components/marias-wax-bar/sections";

export default function MariasWaxBarPage() {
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
