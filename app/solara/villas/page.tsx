import type { Metadata } from "next";
import Image from "next/image";
import { Rise, Hour, Square } from "@/components/solara/ui";
import { villas } from "@/components/solara/data";

export const metadata: Metadata = {
  title: "Villas and Residences",
  description: "Four private villas at SOLARA, each with its own pool, deck and island host: Overwater Villa, Beach Residence, Sunset Pool Villa and Island Retreat.",
};

const hours = ["08:00", "11:00", "17:45", "15:00"];
const moments = ["Morning swim", "Late breakfast", "Last light", "Long lunch"];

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
            Thirty-eight villas, four ways to stay. Every one has its own pool, its own stretch of water and an island
            host who knows how you take your coffee by the second morning.
          </p>
        </div>
      </header>

      {/* Quick guide to the four villas */}
      <section className="sl-sec" style={{ paddingTop: 0, paddingBottom: 40 }}>
        <div className="sl-wrap">
          <div className="sl-guide">
            {villas.map((v, i) => (
              <a key={v.id} href={`#${v.id}`} className="sl-glass" data-reveal>
                <span className="n">0{i + 1}</span>
                <span className="th">
                  <Image unoptimized src={v.img} alt="" fill sizes="120px" />
                </span>
                <b>{v.name}</b>
                <span className="sp">{v.size} · {v.guests}</span>
                <span className="fr">From {v.from}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="sl-sec" style={{ paddingTop: 40 }}>
        <div className="sl-wrap">
          {villas.map((v, i) => (
            <article key={v.id} id={v.id} className={`sl-villa${i === 2 ? " dark" : ""}`} data-hour={hours[i]}>
              <Square src={v.img} alt={v.alt} cap={`${hours[i]} · ${moments[i]}`} drift={i % 2 ? 30 : -30} />
              <div data-reveal>
                <p className="num">0{i + 1} / 04</p>
                <h2>{v.name}</h2>
                <p className="tag">{v.line}</p>
                <p className="sl-lead">{v.story}</p>
                <div className="facts">
                  <div>
                    <span>Private pool</span>
                    <p>{v.pool}</p>
                  </div>
                  <div>
                    <span>Privacy</span>
                    <p>{v.privacy}</p>
                  </div>
                </div>
                <ul>
                  {v.amenities.map((a) => <li key={a}>{a}</li>)}
                </ul>
                <div className="meta">
                  <span>{v.size}</span>
                  <span>{v.guests}</span>
                  <span>From {v.from} a night</span>
                </div>
                <Rise href="#enquire" villa={v.name} tone={i === 2 ? "gold" : "ink"}>
                  Enquire about the {v.name}
                </Rise>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
