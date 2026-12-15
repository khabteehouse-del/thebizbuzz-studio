import type { Metadata } from "next";
import { Rise, Hour, Square } from "@/components/solara/ui";
import { villas } from "@/components/solara/data";

export const metadata: Metadata = { title: "Villas and Residences" };

const hours = ["08:00", "11:00", "15:00", "18:00"];
const moments = ["Morning swim", "Late breakfast", "Siesta", "Sunset drinks"];

export default function Villas() {
  return (
    <>
      <header className="sl-open">
        <div className="sl-wrap">
          <Hour time="07:30" label="Morning · Villas" />
          <h1 data-reveal>
            Rooms that open
            <br />
            onto <em>the ocean.</em>
          </h1>
          <p className="sl-lead" data-reveal>
            Every villa has its own pool, its own stretch of water and walls of glass that slide away completely.
            Inside: limestone, teak and linen. Outside: nothing at all.
          </p>
        </div>
      </header>

      <section className="sl-sec" style={{ paddingTop: 0 }}>
        <div className="sl-wrap">
          {villas.map((v, i) => (
            <article key={v.name} className="sl-villa" data-hour={hours[i]}>
              <Square src={v.img} alt={v.alt} cap={`${hours[i]} · ${moments[i]}`} drift={i % 2 ? 30 : -30} />
              <div data-reveal>
                <h2>{v.name}</h2>
                <p className="sl-lead">{v.line}</p>
                <div className="meta">
                  <span>{v.size}</span>
                  <span>{v.guests}</span>
                  <span>From {v.from} a night</span>
                </div>
                <ul>
                  {v.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <Rise href="#enquire">Enquire about this villa</Rise>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
