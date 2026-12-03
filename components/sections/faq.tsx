import { faq } from "@/data/content";
import { Reveal } from "@/components/shared/reveal";
import { FaqChat } from "@/components/sections/faq-chat";
import { site } from "@/data/site";
import { Orbs } from "@/components/shared/orbs";

/*
  Tap-only chat style FAQ (see faq-chat.tsx). The heading stays sticky on the
  left on desktop, the question chips and the reply card sit on the right.
*/
export function Faq() {
  return (
    <section
      id="faq"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-20 md:py-36"
    >
      <Orbs tone="accent" intensity={0.7} />

      <div className="shell relative z-10">
        <div className="grid gap-14 md:grid-cols-[0.7fr_1.3fr] md:gap-20">
          <Reveal>
            <div className="md:sticky md:top-32">
              <p className="section-label">Questions</p>
              <h2 className="mt-7 font-display text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-paper sm:text-4xl md:text-5xl">
                Before you write in
              </h2>
            </div>
          </Reveal>

          <FaqChat items={faq} whatsappHref={site.whatsapp.href} />
        </div>
      </div>
    </section>
  );
}
