import { Shell } from "@/components/alder-ash/shell";
import { Hero } from "@/components/alder-ash/hero";
import {
  Marquee,
  Statement,
  Pillars,
  Numbers,
  Signatures,
  Special,
  Chef,
  Space,
  Reviews,
  Visit,
  Foot,
} from "@/components/alder-ash/sections";
import { MenuTabs } from "@/components/alder-ash/menu-tabs";

export default function AlderAshDemo() {
  return (
    <Shell>
      <Hero />
      <Marquee />
      <Statement />
      <Pillars />
      <Numbers />
      <Signatures />
      <section id="menu" className="aa-sec aa-menu">
        <div className="aa-wrap">
          <p className="aa-eyebrow" data-reveal>The menu</p>
          <h2 className="aa-h2" data-reveal>Written for the <em>season.</em></h2>
          <MenuTabs />
        </div>
      </section>
      <Special />
      <Chef />
      <Space />
      <Reviews />
      <Visit />
      <Foot />
    </Shell>
  );
}
