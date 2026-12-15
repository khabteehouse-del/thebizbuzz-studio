import type { Metadata } from "next";
import { Intro, Pic, Go, Eyebrow } from "@/components/solara/ui";
import { IMG, treatments } from "@/components/solara/data";

export const metadata: Metadata = { title: "Spa and Wellness" };

export default function Spa() {
  return (
    <>
      <Intro
        eyebrow="Spa and wellness"
        title={
          <>
            Where the ocean
            <br />
            <em>slows you down.</em>
          </>
        }
      >
        <p>
          Six pavilions over the lagoon, a hydrotherapy garden and therapists trained in the island traditions of
          touch, salt and coconut.
        </p>
      </Intro>

      <section className="sl-sec" style={{ paddingTop: 0 }}>
        <div className="sl-wrap">
          <div className="sl-split">
            <div className="media big">
              <Pic
                src={`${IMG}/spa-massage.webp`}
                alt="A therapist giving a massage in an overwater pavilion at sunset"
                w={1254}
                h={1254}
                sizes="(max-width: 760px) 92vw, 600px"
              />
            </div>
            <div className="copy" data-reveal>
              <Eyebrow>Signature rituals</Eyebrow>
              <h2 className="sl-h2">
                Hands, oil and
                <br />
                <em>open water.</em>
              </h2>
              <p className="sl-body">
                Every treatment begins with a warm footbath and a few minutes of nothing at all. Then the pavilion
                doors fold back and the sea takes over.
              </p>
              <div className="sl-list" style={{ marginTop: 36 }}>
                {treatments.map((t) => (
                  <div key={t.name} className="it compact">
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

      <section className="sl-sec tint">
        <div className="sl-wrap">
          <div className="sl-split rev">
            <div className="media small">
              <Pic
                src={`${IMG}/spa-shower.webp`}
                alt="A guest under a rain shower in a stone hydrotherapy room lit by candles"
                w={623}
                h={623}
                sizes="(max-width: 760px) 85vw, 400px"
              />
            </div>
            <div className="copy" data-reveal>
              <Eyebrow>Hydrotherapy garden</Eyebrow>
              <h2 className="sl-h2">
                Rain, stone
                <br />
                and <em>steam.</em>
              </h2>
              <p className="sl-body">
                A circuit of rain showers, a coral stone steam room and a cold plunge, open to every guest from
                sunrise until the last treatment of the evening.
              </p>
              <Go href="#enquire">Book a treatment</Go>
            </div>
          </div>
        </div>
      </section>

      <section className="sl-sec sl-close">
        <div className="sl-wrap">
          <Pic
            src={`${IMG}/spa-loungers.webp`}
            alt="Spa pool deck with loungers and a bowl of floating frangipani"
            w={623}
            h={623}
            className="capped"
            sizes="(max-width: 760px) 85vw, 400px"
          />
          <p className="q" data-reveal>
            &ldquo;Stay after your treatment. The loungers by the spa pool are yours until the sun goes down.&rdquo;
          </p>
          <Go href="#enquire">Reserve your ritual</Go>
        </div>
      </section>
    </>
  );
}
