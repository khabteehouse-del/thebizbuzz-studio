import Image, { getImageProps } from "next/image";
import { Pic, Go, Eyebrow } from "@/components/solara/ui";
import { BASE, IMG, villas } from "@/components/solara/data";

function HeroPicture() {
  const common = { unoptimized: true, alt: "A couple relaxing on a daybed beside an infinity pool at sunset", sizes: "100vw", quality: 90 };
  const { props: pc } = getImageProps({ ...common, width: 1672, height: 941, src: `${IMG}/hero.webp` });
  const desktop = pc.srcSet || pc.src;
  const {
    props: { srcSet, ...rest },
  } = getImageProps({ ...common, width: 941, height: 1672, src: `${IMG}/hero-phone.webp`, priority: true });
  const phone = srcSet || rest.src;
  return (
    <picture className="bg">
      <source media="(min-width: 761px)" srcSet={desktop} />
      <source media="(max-width: 760px)" srcSet={phone} />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...rest} />
    </picture>
  );
}

export default function SolaraHome() {
  return (
    <>
      <section className="sl-hero">
        <HeroPicture />
        <div className="shade" aria-hidden />
        <div className="sl-wrap">
          <div className="txt">
            <div className="top">
              <Eyebrow>North Malé Atoll, Maldives</Eyebrow>
              <h1>
                An island that
                <br />
                keeps time with
                <br />
                <em>the sun.</em>
              </h1>
            </div>
            <div className="bot">
              <p className="sub">
                Thirty-eight villas, one house reef and nothing on the horizon but the next sunset.
              </p>
              <div className="acts">
                <Go href={`${BASE}/villas`} light>Explore the villas</Go>
                <Go href="#enquire" light>Reserve</Go>
              </div>
            </div>
          </div>
        </div>
        <span className="scroll">Scroll</span>
      </section>

      <section className="sl-sec sl-statement">
        <div className="sl-wrap">
          <p className="big" data-reveal>
            Limestone warmed by the morning, teak that smells of rain, and water so clear the reef seems to float.
            SOLARA was built to disappear into its island, so you can too.
          </p>
          <p className="sig" data-reveal>Welcome to SOLARA</p>
        </div>
      </section>

      <section className="sl-wide">
        <Pic
          src={`${IMG}/island-aerial.webp`}
          alt="Aerial view of the private island at sunset with an arc of overwater villas"
          w={1672}
          h={941}
          sizes="100vw"
        />
        <div className="card" data-reveal>
          <Eyebrow>The island</Eyebrow>
          <h2>Twelve hectares, one horizon.</h2>
          <p>A ring of white sand, a lagoon in every shade of blue and a single jetty curving out to the villas.</p>
          <Go href={`${BASE}/island`}>Discover the island</Go>
        </div>
      </section>

      <section className="sl-sec" style={{ paddingTop: "clamp(150px, 20vh, 220px)" }}>
        <div className="sl-wrap">
          <div className="sl-head2">
            <div data-reveal>
              <Eyebrow>Villas and residences</Eyebrow>
              <h2 className="sl-h2">
                Four ways to <em>stay.</em>
              </h2>
            </div>
            <Go href={`${BASE}/villas`}>All villas</Go>
          </div>
          <div className="sl-villas">
            {villas.map((v) => (
              <a key={v.name} href={`${BASE}/villas`} className="sl-villa" data-reveal>
                <figure className="sl-pic">
                  <Image unoptimized src={v.img} alt={v.alt} width={623} height={623} quality={90} sizes="(max-width: 760px) 78vw, (max-width: 1080px) 45vw, 300px" />
                </figure>
                <h3>{v.name}</h3>
                <p>{v.line}</p>
                <p className="from">From {v.from} a night</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="sl-sec tint">
        <div className="sl-wrap">
          <div className="sl-split">
            <div className="media big">
              <Pic
                src={`${IMG}/spa-massage.webp`}
                alt="A guest receiving a massage in an overwater pavilion at sunset"
                w={1254}
                h={1254}
                sizes="(max-width: 760px) 92vw, 600px"
              />
            </div>
            <div className="copy" data-reveal>
              <Eyebrow>Spa and wellness</Eyebrow>
              <h2 className="sl-h2">
                Treatments that move at the pace of <em>the tide.</em>
              </h2>
              <p className="sl-body">
                Six treatment pavilions stand over the lagoon. Through the glass you watch the reef, and the only
                sound is the water below.
              </p>
              <Go href={`${BASE}/spa`}>Visit the spa</Go>
            </div>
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
            <Eyebrow>Dining</Eyebrow>
            <h2>
              Dinner, when the sky
              <br />
              turns <em>blue.</em>
            </h2>
            <p>Three restaurants, one private beach and a chef who will cook wherever on the island you like.</p>
            <div style={{ marginTop: 26 }}>
              <Go href={`${BASE}/dining`} light>Dining at SOLARA</Go>
            </div>
          </div>
        </div>
      </section>

      <section className="sl-sec">
        <div className="sl-wrap">
          <div className="sl-head2">
            <div data-reveal>
              <Eyebrow>Water, everywhere</Eyebrow>
              <h2 className="sl-h2">
                Pools above, <em>reef below.</em>
              </h2>
            </div>
          </div>
          <div className="sl-duo">
            <a href={`${BASE}/pools`} className="it" data-reveal>
              <div className="ph">
                <Image unoptimized src={`${IMG}/pool-infinity.webp`} alt="The main infinity pool framed by palms" fill quality={90} sizes="(max-width: 760px) 80vw, 400px" />
              </div>
              <h3>Pools and jacuzzis</h3>
              <p>An infinity pool that meets the ocean, a lounge pool and stone jacuzzis hidden in the garden.</p>
            </a>
            <a href={`${BASE}/experiences`} className="it" data-reveal>
              <div className="ph">
                <Image unoptimized src={`${IMG}/snorkel.webp`} alt="A couple snorkelling over coral beside the beach" fill quality={90} sizes="(max-width: 760px) 92vw, 600px" />
              </div>
              <h3>Experiences</h3>
              <p>The house reef, sandbank picnics, sunset cruises and a gym that faces the lagoon.</p>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
