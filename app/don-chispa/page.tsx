import { DcBook } from "@/components/don-chispa/book";
import { DcDog } from "@/components/don-chispa/dog";
import { Emoji } from "@/components/don-chispa/emoji";
import type { Mood } from "@/components/don-chispa/emoji";
import { DcHero } from "@/components/don-chispa/hero";
import { DcMenu } from "@/components/don-chispa/menu";
import { DcTonight } from "@/components/don-chispa/tonight";
import { PHONE, TEL, WA_HELLO, faqs, img, reviews } from "@/components/don-chispa/data";
import { CallIcon, CartIcon, ChatIcon } from "@/components/don-chispa/icons";

const street: { n: string; alt: string; cap: string; mood: Mood }[] = [
  { n: "taco-girl", alt: "Woman biting into a crispy taco at a street food market", cap: "First bite face", mood: "yum" },
  { n: "friends", alt: "Friends sharing a tray of loaded fries", cap: "Nobody shares the last fry", mood: "laugh" },
  { n: "kids", alt: "Three kids eating hot dogs in the park", cap: "Quiet for two minutes", mood: "zip" },
  { n: "aunts", alt: "Two stylish older women sharing a big burrito", cap: "Best friends since 1974", mood: "love" },
];

export default function DonChispaPage() {
  return (
    <>
      <DcHero />
      <DcMenu />
      <DcDog />

      <section className="dc-street" id="street">
        <div className="dc-wrap">
          <h2 className="dc-h">Napkins are free.</h2>
          <div className="dc-photos">
            {street.map((s) => (
              <figure key={s.n} className={`dc-ph-${s.n}`}>
                <img src={img(s.n)} alt={s.alt} loading="lazy" decoding="async" />
                <figcaption>
                  {s.cap}
                  <Emoji mood={s.mood} />
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <DcTonight />
      <DcBook />

      <section className="dc-say" id="reviews">
        <div className="dc-wrap">
          <h2 className="dc-h">Mouths full, thumbs up.</h2>
          <div className="dc-rev">
            {reviews.map((r) => (
              <blockquote key={r.name}>
                <p>{r.text}</p>
                <footer>{r.name}</footer>
              </blockquote>
            ))}
          </div>
          <p className="dc-sample">Sample reviews written for this design demo.</p>
        </div>
      </section>

      <section className="dc-faq" id="faq">
        <div className="dc-wrap dc-faq-row">
          <h2 className="dc-h dc-h-light">Before you bite.</h2>
          <div>
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="dc-end">
        <div className="dc-wrap">
          <img src={img("logo")} alt="Don Chispa" width={1000} height={736} loading="lazy" />
          <h2 className="dc-h">Hungry yet?</h2>
          <div className="dc-end-act">
            <a className="dc-tk dc-tk-red" href={`tel:${TEL}`}><i><CallIcon /></i><span>Call {PHONE}</span></a>
            <a className="dc-tk dc-tk-lime" href={WA_HELLO} target="_blank" rel="noopener noreferrer"><i><ChatIcon /></i><span>WhatsApp us</span></a>
            <a className="dc-tk dc-tk-pink" href="#book"><i><CartIcon /></i><span>Book the cart</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
