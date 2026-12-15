import type { Metadata } from "next";
import Image from "next/image";
import { Intro, Go } from "@/components/solara/ui";
import { IMG } from "@/components/solara/data";

export const metadata: Metadata = { title: "Pools and Jacuzzis" };

const pools = [
  { src: "pool-infinity", cap: "The infinity pool", alt: "The main infinity pool framed by palms and ocean" },
  { src: "pool-villa", cap: "Villa pools", alt: "A private villa pool on a teak deck at dusk" },
  { src: "jacuzzi", cap: "Garden jacuzzi", alt: "A stone jacuzzi lit at dusk in a tropical garden" },
  { src: "pool-lounge", cap: "The lounge pool", alt: "A shallow lounge pool with in-water loungers" },
];

export default function Pools() {
  return (
    <>
      <Intro
        eyebrow="Pools and jacuzzis"
        title={
          <>
            Still water,
            <br />
            <em>warm stone.</em>
          </>
        }
      >
        <p>
          A forty-metre infinity pool that seems to pour into the ocean, a shallow lounge pool for long afternoons,
          a private pool for every villa and stone jacuzzis hidden in the garden for the evening.
        </p>
      </Intro>

      <section className="sl-sec" style={{ paddingTop: 0 }}>
        <div className="sl-wrap">
          <div className="sl-mosaic">
            {pools.map((p) => (
              <figure key={p.src} data-reveal>
                <div className="sl-pic">
                  <Image unoptimized src={`${IMG}/${p.src}.webp`} alt={p.alt} width={623} height={623} quality={90} sizes="(max-width: 760px) 85vw, 400px" />
                </div>
                <figcaption className="cap">{p.cap}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sl-sec tint sl-close">
        <div className="sl-wrap narrow">
          <p className="q" data-reveal>
            &ldquo;The infinity pool is open around the clock. After dark it is lit from below, and almost always
            empty.&rdquo;
          </p>
          <Go href="#enquire">Plan your stay</Go>
        </div>
      </section>
    </>
  );
}
