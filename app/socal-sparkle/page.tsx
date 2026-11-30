import { Shell } from "@/components/socal-sparkle/shell";
import {
  Hero,
  Marquee,
  Services,
  Estimate,
  Host,
  How,
  Stats,
  Reviews,
  Areas,
  Faq,
  Final,
  Foot,
} from "@/components/socal-sparkle/sections";

export default function SocalSparklePage() {
  return (
    <Shell>
      <Hero />
      <Marquee />
      <Services />
      <Estimate />
      <Host />
      <How />
      <Stats />
      <Reviews />
      <Areas />
      <Faq />
      <Final />
      <Foot />
    </Shell>
  );
}
