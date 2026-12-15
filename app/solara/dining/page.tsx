import type { Metadata } from "next";
import { Rise, Hour, Frame } from "@/components/solara/ui";
import { IMG, restaurants } from "@/components/solara/data";

export const metadata: Metadata = {
  title: "Dining",
  description: "Dining at SOLARA: overwater fine dining, a beach grill, an all-day breakfast pavilion and private dinners anywhere on the island.",
};

export default function Dining() {
  return (
    <>
      <header className="sl-open">
        <div className="sl-wrap">
          <Hour time="19:00" label="Dusk · Dining" />
          <h1 data-reveal>
            Every table
            <br />
            faces <em>the sea.</em>
          </h1>
          <p className="sl-lead" data-reveal>
            Three restaurants and a private dining team, all cooking with what the ocean and our garden bring in
            that day.
          </p>
        </div>
      </header>

      <Frame src={`${IMG}/dining-table.webp`} alt="A candlelit table for two at an oceanfront pavilion at blue hour" priority />

      <section className="sl-sec">
        <div className="sl-wrap">
          <Hour time="20:30" label="Night · Three kitchens" />
          <div className="sl-rows">
            {restaurants.map((r) => (
              <div key={r.name} className="r" data-reveal>
                <h3>
                  {r.name}
                  <span className="k">{r.kind}</span>
                </h3>
                <p>{r.note}</p>
                <span className="t">{r.hours}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-hour="22:00">
        <Frame src={`${IMG}/dining-hero.webp`} alt="A couple dining by candlelight on a beach terrace">
          <p className="sl-eyebrow">22:00 · Private dining</p>
          <h2>
            Anywhere you like,
            <br />
            <em>just the two of you.</em>
          </h2>
          <p>On the sandbank, on your villa deck or at the water&apos;s edge. Name the place and the hour.</p>
          <Rise href="#enquire" tone="light">Plan a private dinner</Rise>
        </Frame>
      </section>
      <div style={{ height: "clamp(80px, 12vh, 140px)" }} />
    </>
  );
}
