import type { Metadata } from "next";
import { Rise, Hour, Square } from "@/components/solara/ui";
import { IMG } from "@/components/solara/data";

export const metadata: Metadata = {
  title: "Pools and Jacuzzis",
  description: "Pools at SOLARA: a forty-metre infinity pool, a lounge pool, a private pool for every villa and garden jacuzzis.",
};

export default function Pools() {
  return (
    <>
      <header className="sl-open">
        <div className="sl-wrap">
          <Hour time="11:00" label="Late morning · Pools" />
          <h1 data-reveal>
            Still water,
            <br />
            <em>warm stone.</em>
          </h1>
          <p className="sl-lead" data-reveal>
            A forty-metre infinity pool that seems to pour into the ocean, a private pool for every villa and stone
            jacuzzis hidden in the garden for the evening.
          </p>
        </div>
      </header>

      <section className="sl-sec" style={{ paddingTop: 0 }}>
        <div className="sl-wrap">
          <div className="sl-duo">
            <Square src={`${IMG}/pool-infinity.webp`} alt="The main infinity pool framed by palms and ocean" cap="12:00 · The infinity pool" drift={-30} />
            <Square src={`${IMG}/pool-lounge.webp`} alt="A shallow lounge pool with in-water loungers" cap="14:00 · The lounge pool" drift={35} />
          </div>
        </div>
      </section>

      <section className="sl-sec">
        <div className="sl-wrap">
          <div className="sl-pair">
            <div className="stack">
              <Square src={`${IMG}/pool-villa.webp`} alt="A private villa pool on a teak deck at dusk" cap="Villa pools" drift={-20} />
            </div>
            <div className="txt" data-reveal>
              <Hour time="17:00" label="Afternoon · Your own pool" />
              <h2 className="sl-h2">
                A pool for
                <br />
                <em>every villa.</em>
              </h2>
              <p className="sl-lead">Teak decks, steps down to the lagoon and water kept just cool enough for the hottest hour.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sl-sec">
        <div className="sl-wrap">
          <div className="sl-pair rev">
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Square src={`${IMG}/jacuzzi.webp`} alt="A stone jacuzzi lit at dusk in a tropical garden" cap="Garden jacuzzi" drift={30} />
            </div>
            <div className="txt" data-reveal>
              <Hour time="19:30" label="Dusk · Jacuzzis" />
              <h2 className="sl-h2">
                Warm water
                <br />
                under <em>the first stars.</em>
              </h2>
              <p className="sl-lead">Stone jacuzzis tucked into the garden, lit low after dark and almost always empty.</p>
              <Rise href="#enquire">Plan your stay</Rise>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
