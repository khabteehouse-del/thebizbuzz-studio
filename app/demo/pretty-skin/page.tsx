import { Shell } from "@/components/pretty-skin/shell";
import { Hero } from "@/components/pretty-skin/hero";
import {
  Marquee,
  Milkyway,
  Services,
  Menu,
  Experience,
  Journey,
  Visit,
  Final,
  Foot,
} from "@/components/pretty-skin/sections";

export default function PrettySkinDemo() {
  return (
    <Shell>
      <Hero />
      <Marquee />
      <Milkyway />
      <Services />
      <Menu />
      <Experience />
      <Journey />
      <Visit />
      <Final />
      <Foot />
    </Shell>
  );
}
