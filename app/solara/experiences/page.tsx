import type { Metadata } from "next";
import { Banner, Pic, Go, Eyebrow } from "@/components/solara/ui";
import { IMG, experiences } from "@/components/solara/data";

export const metadata: Metadata = { title: "Experiences" };

export default function Experiences() {
  return (
    <>
      <Banner
        src={`${IMG}/snorkel.webp`}
        alt="A couple snorkelling over coral and tropical fish beside the beach"
        eyebrow="Experiences"
        title={
          <>
            The reef starts
            <br />
            <em>at your feet.</em>
          </>
        }
        pos="50% 60%"
      >
        <p>Thirty metres from the sand, our house reef is home to turtles, reef sharks and more fish than you can name.</p>
      </Banner>

      <section className="sl-sec">
        <div className="sl-wrap">
          <div className="sl-head2">
            <div data-reveal>
              <Eyebrow>On and under the water</Eyebrow>
              <h2 className="sl-h2">
                Days that plan
                <br />
                <em>themselves.</em>
              </h2>
            </div>
          </div>
          <div className="sl-exp">
            {experiences.map((e, i) => (
              <div key={e.name} data-reveal>
                <i>{String(i + 1).padStart(2, "0")}</i>
                <h3>{e.name}</h3>
                <p>{e.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sl-sec tint">
        <div className="sl-wrap">
          <div className="sl-split">
            <div className="media big">
              <Pic
                src={`${IMG}/gym.webp`}
                alt="An ocean-view gym with treadmills, weights and floor-to-ceiling glass"
                w={1672}
                h={941}
                sizes="(max-width: 760px) 92vw, 640px"
              />
            </div>
            <div className="copy" data-reveal>
              <Eyebrow>Fitness</Eyebrow>
              <h2 className="sl-h2">
                Train with
                <br />
                <em>the lagoon in view.</em>
              </h2>
              <p className="sl-body">
                Open around the clock, with glass on three sides, free weights, cardio and personal trainers who
                will meet you at sunrise.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sl-sec">
        <div className="sl-wrap">
          <div className="sl-split rev">
            <div className="media small">
              <Pic
                src={`${IMG}/yoga.webp`}
                alt="A guest meditating in a timber yoga pavilion facing the ocean"
                w={623}
                h={623}
                sizes="(max-width: 760px) 85vw, 400px"
              />
            </div>
            <div className="copy" data-reveal>
              <Eyebrow>Yoga pavilion</Eyebrow>
              <h2 className="sl-h2">
                Breathe with
                <br />
                <em>the sea breeze.</em>
              </h2>
              <p className="sl-body">
                Daily classes at sunrise and sunset, or a private session for the two of you whenever the island
                feels quiet.
              </p>
              <Go href="#enquire">Book a session</Go>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
