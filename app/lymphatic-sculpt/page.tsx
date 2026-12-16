import { Shell } from "@/components/lymph-sculpt/shell";
import {
  Hero,
  Method,
  MapSection,
  Sessions,
  Ritual,
  Learn,
  Gallery,
  Faq,
  Book,
  Foot,
} from "@/components/lymph-sculpt/sections";

export default function LymphaticSculptPage() {
  return (
    <Shell>
      <Hero />
      <Method />
      <MapSection />
      <Sessions />
      <Ritual />
      <Learn />
      <Gallery />
      <Faq />
      <Book />
      <Foot />
    </Shell>
  );
}
