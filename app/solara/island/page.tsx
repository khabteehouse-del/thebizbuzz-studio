import type { Metadata } from "next";
import { Rise, Hour, Frame } from "@/components/solara/ui";
import { IMG } from "@/components/solara/data";

export const metadata: Metadata = {
  title: "The Island",
  description: "SOLARA's private island in the North Malé Atoll: twelve hectares, thirty-eight villas, one house reef, forty-five minutes by seaplane.",
};

const facts = [
  { n: "12", l: "Hectares of island" },
  { n: "38", l: "Villas and residences" },
  { n: "45", l: "Minutes by seaplane" },
  { n: "1", l: "House reef" },
];

const journey = [
  { t: "Velana International Airport", n: "Our team meets you at arrivals and takes you to the seaplane lounge." },
  { t: "Seaplane over the atolls", n: "Forty-five minutes of reefs and sandbanks seen from above." },
  { t: "The SOLARA jetty", n: "Cold towels, a fresh coconut and a host who already knows your name." },
];

export default function Island() {
  return (
    <>
      <header className="sl-open">
        <div className="sl-wrap">
          <Hour time="06:00" label="Dawn · The island" />
          <h1 data-reveal>
            A ring of sand
            <br />
            in <em>a sapphire sea.</em>
          </h1>
          <p className="sl-lead" data-reveal>
            SOLARA sits alone on its own lagoon in the North Malé Atoll. No neighbours, no crowds and no hurry.
          </p>
        </div>
      </header>

      <Frame src={`${IMG}/island-aerial.webp`} alt="Aerial view of the private island with overwater villas" pos="62% 50%" tall priority />

      <section className="sl-sec sl-say">
        <div className="sl-wrap">
          <p className="big" data-reveal>
            We built with what the island gave us: coral limestone for the walls, reclaimed teak for the decks and
            thatch woven by hand. <em>Not one palm</em> was cut down to make room for a villa.
          </p>
        </div>
      </section>

      <section className="sl-sec" style={{ paddingTop: 0 }}>
        <div className="sl-wrap">
          <div className="sl-facts">
            {facts.map((f) => (
              <div key={f.l} className="sl-glass" data-reveal>
                <b>{f.n}</b>
                <span>{f.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sl-sec" style={{ paddingTop: 0 }}>
        <div className="sl-wrap">
          <Hour time="09:30" label="Morning · Getting here" />
          <h2 className="sl-h2" data-reveal>
            The journey is
            <br />
            <em>part of the stay.</em>
          </h2>
          <div className="sl-rows" style={{ marginTop: 50, marginBottom: 40 }}>
            {journey.map((j, i) => (
              <div key={j.t} className="r" data-reveal>
                <h3>{j.t}</h3>
                <p>{j.n}</p>
                <span className="t">Step {i + 1}</span>
              </div>
            ))}
          </div>
          <Rise href="#enquire">Plan your arrival</Rise>
        </div>
      </section>
    </>
  );
}
