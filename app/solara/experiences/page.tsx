import type { Metadata } from "next";
import Image from "next/image";
import { Rise, Hour, Frame, Square } from "@/components/solara/ui";
import { IMG, experiences } from "@/components/solara/data";

export const metadata: Metadata = {
  title: "Experiences",
  description: "Experiences at SOLARA: the house reef, sandbank picnics, sunset cruises, an ocean-view gym and private yoga.",
};

export default function Experiences() {
  return (
    <>
      <header className="sl-open">
        <div className="sl-wrap">
          <Hour time="09:00" label="Morning · Experiences" />
          <h1 data-reveal>
            Days that
            <br />
            <em>plan themselves.</em>
          </h1>
          <p className="sl-lead" data-reveal>
            The house reef, a private sandbank, a gym with a lagoon view. Choose one, or let our island hosts plan
            the whole day around the tide.
          </p>
        </div>
      </header>

      <Frame src={`${IMG}/snorkel.webp`} alt="A couple snorkelling over coral and tropical fish beside the beach" pos="50% 60%" priority />

      <section className="sl-sec">
        <div className="sl-wrap">
          <Hour time="11:00" label="Midday · On and under the water" />
          <div className="sl-cards">
            {experiences.map((e, i) => (
              <div key={e.name} className="sl-glass" data-reveal>
                <i>{String(i + 1).padStart(2, "0")}</i>
                <h3>{e.name}</h3>
                <p>{e.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sl-sec" style={{ paddingTop: 0 }}>
        <div className="sl-wrap">
          <div className="sl-pair">
            <div className="sl-sq big" data-reveal style={{ maxWidth: "none" }}>
              <div className="ph" style={{ aspectRatio: "16 / 10" }} data-par="-25">
                <Image unoptimized src={`${IMG}/gym.webp`} alt="An ocean-view gym with treadmills, weights and floor-to-ceiling glass" width={1672} height={941} />
              </div>
            </div>
            <div className="txt" data-reveal>
              <Hour time="13:30" label="Afternoon · Fitness" />
              <h2 className="sl-h2">
                Train with
                <br />
                <em>the lagoon in view.</em>
              </h2>
              <p className="sl-lead">Open around the clock, glass on three sides, free weights, cardio and trainers who meet you at sunrise.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sl-sec" style={{ paddingTop: 0 }}>
        <div className="sl-wrap">
          <div className="sl-pair rev">
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Square src={`${IMG}/yoga.webp`} alt="A guest meditating in a timber yoga pavilion facing the ocean" cap="Ocean pavilion" drift={30} />
            </div>
            <div className="txt" data-reveal>
              <Hour time="16:00" label="Late afternoon · Yoga" />
              <h2 className="sl-h2">
                Breathe with
                <br />
                <em>the sea breeze.</em>
              </h2>
              <p className="sl-lead">Daily classes at sunrise and sunset, or a private session whenever the island feels quiet.</p>
              <Rise href="#enquire">Book a session</Rise>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
