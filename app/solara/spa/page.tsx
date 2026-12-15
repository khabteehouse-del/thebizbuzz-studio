import type { Metadata } from "next";
import { Rise, Hour, Square } from "@/components/solara/ui";
import { IMG, treatments } from "@/components/solara/data";

export const metadata: Metadata = {
  title: "Spa and Wellness",
  description: "The SOLARA spa: six overwater treatment pavilions, a hydrotherapy garden and signature island rituals.",
};

export default function Spa() {
  return (
    <>
      <header className="sl-open">
        <div className="sl-wrap">
          <Hour time="16:00" label="Afternoon · Spa and wellness" />
          <h1 data-reveal>
            Where the ocean
            <br />
            <em>slows you down.</em>
          </h1>
          <p className="sl-lead" data-reveal>
            Six pavilions over the lagoon, a hydrotherapy garden and therapists trained in the island traditions of
            touch, salt and coconut.
          </p>
        </div>
      </header>

      <section className="sl-sec" style={{ paddingTop: 0 }}>
        <div className="sl-wrap">
          <div className="sl-pair">
            <Square big src={`${IMG}/spa-massage.webp`} alt="A therapist giving a massage in an overwater pavilion at sunset" cap="The overwater pavilions" drift={-25} />
            <div className="txt" data-reveal>
              <Hour time="17:30" label="Golden hour · Rituals" />
              <h2 className="sl-h2">
                Hands, oil
                <br />
                and <em>open water.</em>
              </h2>
              <p className="sl-lead">Every treatment begins with a warm footbath and a few minutes of nothing at all.</p>
              <div className="sl-rows two" style={{ marginTop: 34 }}>
                {treatments.map((t) => (
                  <div key={t.name} className="r">
                    <div>
                      <h3>{t.name}</h3>
                      <p style={{ marginTop: 6 }}>{t.note}</p>
                    </div>
                    <span className="t">{t.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sl-sec">
        <div className="sl-wrap">
          <div className="sl-pair rev">
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Square src={`${IMG}/spa-shower.webp`} alt="A guest under a rain shower in a candlelit stone room" cap="Hydrotherapy garden" drift={30} />
            </div>
            <div className="txt" data-reveal>
              <Hour time="19:00" label="Dusk · Water rituals" />
              <h2 className="sl-h2">
                Rain, stone
                <br />
                and <em>steam.</em>
              </h2>
              <p className="sl-lead">
                A circuit of rain showers, a coral stone steam room and a cold plunge, open to every guest until the
                last treatment of the evening.
              </p>
              <Rise href="#enquire">Book a treatment</Rise>
            </div>
          </div>
        </div>
      </section>

      <section className="sl-sec sl-say">
        <div className="sl-wrap">
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 60 }}>
            <Square src={`${IMG}/spa-loungers.webp`} alt="Spa pool deck with loungers and a bowl of floating frangipani" drift={-20} />
          </div>
          <p className="big" data-reveal>
            Stay after your treatment. The loungers by the spa pool are yours <em>until the stars come out.</em>
          </p>
        </div>
      </section>
    </>
  );
}
