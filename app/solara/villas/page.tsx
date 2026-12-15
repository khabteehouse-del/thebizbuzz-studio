import type { Metadata } from "next";
import { Intro, Pic, Go } from "@/components/solara/ui";
import { villas } from "@/components/solara/data";

export const metadata: Metadata = { title: "Villas and Residences" };

export default function Villas() {
  return (
    <>
      <Intro
        eyebrow="Villas and residences"
        title={
          <>
            Rooms that open
            <br />
            onto <em>the ocean.</em>
          </>
        }
      >
        <p>
          Every villa at SOLARA has its own pool, its own stretch of water and walls of glass that slide away
          completely. Inside: limestone, teak and linen. Outside: nothing at all.
        </p>
      </Intro>

      <section className="sl-sec" style={{ paddingTop: 0 }}>
        <div className="sl-wrap">
          {villas.map((v) => (
            <article key={v.name} className="sl-vrow">
              <Pic src={v.img} alt={v.alt} w={623} h={623} sizes="(max-width: 760px) 85vw, 400px" />
              <div data-reveal>
                <h2>{v.name}</h2>
                <p className="sl-body">{v.line}</p>
                <div className="meta">
                  <span>{v.size}</span>
                  <span>{v.guests}</span>
                  <span>From {v.from} a night</span>
                </div>
                <ul>
                  {v.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <div style={{ marginTop: 24 }}>
                  <Go href="#enquire">Enquire about this villa</Go>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
