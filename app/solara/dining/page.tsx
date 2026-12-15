import type { Metadata } from "next";
import Image from "next/image";
import { Banner, Go, Eyebrow } from "@/components/solara/ui";
import { IMG, restaurants } from "@/components/solara/data";

export const metadata: Metadata = { title: "Dining" };

export default function Dining() {
  return (
    <>
      <Banner
        src={`${IMG}/dining-table.webp`}
        alt="A candlelit table for two at an oceanfront pavilion at blue hour"
        eyebrow="Dining"
        title={
          <>
            Every table
            <br />
            faces <em>the sea.</em>
          </>
        }
      >
        <p>Three restaurants and a private dining team, all cooking with what the ocean and our garden bring in that day.</p>
      </Banner>

      <section className="sl-sec deep">
        <div className="sl-wrap">
          <div className="sl-head2">
            <div data-reveal>
              <Eyebrow>Restaurants</Eyebrow>
              <h2 className="sl-h2">
                Three kitchens,
                <br />
                <em>one island.</em>
              </h2>
            </div>
          </div>
          <div className="sl-list">
            {restaurants.map((r) => (
              <div key={r.name} className="it" data-reveal>
                <h3>
                  {r.name}
                  <span className="kind">{r.kind}</span>
                </h3>
                <p>{r.note}</p>
                <span className="t">{r.hours}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sl-full">
        <div className="media">
          <Image unoptimized
            src={`${IMG}/dining-hero.webp`}
            alt="A couple dining by candlelight on a beach terrace at blue hour"
            fill
            quality={90}
            sizes="100vw"
            style={{ objectPosition: "50% 50%" }}
          />
        </div>
        <div className="sl-wrap">
          <div className="txt" data-reveal>
            <Eyebrow>Private dining</Eyebrow>
            <h2>
              Anywhere you like,
              <br />
              <em>just the two of you.</em>
            </h2>
            <p>
              On the sandbank, on your villa deck or at the water&apos;s edge. Tell us the place and the hour, and
              your chef and butler will set the table.
            </p>
            <div style={{ marginTop: 26 }}>
              <Go href="#enquire" light>Plan a private dinner</Go>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
