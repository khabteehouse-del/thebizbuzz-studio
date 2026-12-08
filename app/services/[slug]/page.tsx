import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { servicePages, getServicePage } from "@/data/service-pages";
import { site } from "@/data/site";
import { pillars, getPillar, pillarOfService } from "@/data/pillars";
import { PillarPage } from "@/components/services/pillar-page";
import { Button } from "@/components/shared/button";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";
import { ServiceBanner } from "@/components/shared/service-banner";
import { ServiceBannerFrame, ServiceNavRow } from "@/components/shared/service-nav";
import { ServiceScreens } from "@/components/shared/service-screens";
import { SophiaVoice } from "@/components/sections/sophia-voice";
import Image from "next/image";
import { DesignGallery } from "@/components/design/gallery";
import { designCredit } from "@/data/designs";
import "@/app/design/design.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...pillars.map((p) => ({ slug: p.slug })), ...servicePages.map((p) => ({ slug: p.slug }))];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pillar = getPillar(slug);
  if (pillar) {
    return {
      title: pillar.seoTitle,
      description: pillar.seoDescription,
      alternates: { canonical: `/services/${pillar.slug}` },
      openGraph: {
        title: pillar.seoTitle,
        description: pillar.seoDescription,
        url: `${site.url}/services/${pillar.slug}`,
        type: "website",
      },
    };
  }
  const page = getServicePage(slug);
  if (!page) return {};
  return {
    title: page.seoTitle,
    description: page.seoDescription,
    alternates: { canonical: `/services/${page.slug}` },
    openGraph: {
      title: page.seoTitle,
      description: page.seoDescription,
      url: `${site.url}/services/${page.slug}`,
      type: "website",
    },
  };
}

export default async function ServicePageRoute({ params }: Props) {
  const { slug } = await params;
  const pillar = getPillar(slug);
  if (pillar) return <PillarPage pillar={pillar} />;
  const page = getServicePage(slug);
  const service = services.find((s) => s.id === page?.id);
  if (!page || !service) notFound();
  const parent = pillarOfService(service.id);

  const related = page.related
    .map((id) => ({
      service: services.find((s) => s.id === id),
      page: servicePages.find((p) => p.id === id),
    }))
    .filter((r) => r.service && r.page);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.seoTitle,
    description: page.seoDescription,
    url: `${site.url}/services/${page.slug}`,
    provider: { "@type": "Organization", name: "The Biz Buzz", url: site.url },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const h2 =
    "font-display text-2xl font-medium leading-tight tracking-[-0.025em] text-paper md:text-4xl";

  return (
    <div data-motion={page.id === "mizar" ? "on" : undefined} className={`relative min-h-dvh pb-24 pt-28 md:pb-32 md:pt-40${page.id === "brand" ? " dz" : ""}`}>
      <BreadcrumbSchema
        items={[
          { name: "Services", path: "/services" },
          ...(parent ? [{ name: parent.name, path: `/services/${parent.slug}` }] : []),
          { name: service.title, path: `/services/${page.slug}` },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="shell">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
          <Link href="/services" className="transition-colors hover:text-paper">
            Services
          </Link>
          {parent && (
            <>
              <span aria-hidden="true">/</span>
              <Link href={`/services/${parent.slug}`} className="transition-colors hover:text-paper">
                {parent.name}
              </Link>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="text-paper/80">{service.title}</span>
        </nav>

        <div className="mt-6 rise">
          <ServiceBannerFrame id={service.id}>
            <ServiceBanner service={service} page={page} />
          </ServiceBannerFrame>
          <ServiceNavRow id={service.id} />
        </div>

        <p className="section-label rise rise-d1 mt-12" style={{ color: service.mark }}>
          {service.id === "mizar" ? "Our flagship app" : (parent?.name ?? "Services")}
        </p>
        <h1 className="rise rise-d2 mt-6 max-w-3xl font-display text-3xl font-medium leading-[1.08] tracking-[-0.035em] text-paper sm:text-4xl md:text-6xl">
          {service.title}
        </h1>
        <p className="rise rise-d3 mt-6 max-w-2xl text-base leading-relaxed text-paper/75 md:text-lg">
          {page.lead}
        </p>
        <div className="rise rise-d4 mt-8 flex flex-wrap gap-4">
          {service.link ? (
            <Button href={service.link.href} size="lg" external>
              {service.link.cta}
            </Button>
          ) : (
            <Button href="/#contact" size="lg">
              Get a quote
            </Button>
          )}
        </div>

        {service.id === "mizar" && (
          <section className="mt-20 md:mt-28">
            <div
              className="relative overflow-hidden rounded-2xl border p-7 sm:p-10 md:p-14"
              style={{ backgroundColor: "#0a1220", borderColor: "#4ea3ec40" }}
            >
              <div className="relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
                <div className="mz-sophia mx-auto max-w-sm">
                  <span className="mz-sophia-glow" aria-hidden="true" />
                  <Image
                    src="/images/mizar/sophia.webp"
                    alt="Sophia, Mizar's AI voice assistant, wearing a headset."
                    width={900}
                    height={962}
                    sizes="(min-width: 1024px) 30vw, 70vw"
                    className="mz-sophia-img"
                  />
                  <span className="mz-sophia-tag">
                    <span className="mz-sophia-dot" aria-hidden="true" />
                    Sophia, AI voice assistant
                  </span>
                </div>
                <div>
                  <p className="section-label" style={{ color: service.mark }}>
                    Meet Sophia
                  </p>
                  <h2 className={h2}>Sophia is the voice and face of Mizar</h2>
                  <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/75">
                    Sophia is Mizar&rsquo;s AI voice assistant. She is the assistant that helps your business grow: she
                    takes your calls and messages while you are on the job, so the next customer is not lost.
                  </p>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {[
                      ["She takes your calls", "She answers when you cannot, and callers are told she is an automatic assistant."],
                      ["She collects the details", "Who called and what they need, written down for you."],
                      ["She answers your questions", "Ask who called today or what jobs you have, and she tells you."],
                      ["She helps you grow", "Fewer missed calls means more booked jobs."],
                    ].map(([t, d]) => (
                      <li key={t} className="rounded-xl border border-paper/10 p-5" style={{ backgroundColor: `${service.mark}0d` }}>
                        <h3 className="font-display text-base font-medium text-paper">{t}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-paper/70">{d}</p>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <SophiaVoice inline />
                  </div>
                  <p className="mt-5 text-sm text-paper/60">Sophia is an automatic assistant, not a real person.</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {page.screens && (
          <section className="mt-20 md:mt-28">
            <h2 className={h2}>See it on your phone</h2>
            <ServiceScreens screens={page.screens} accent={service.mark} />
          </section>
        )}

        <section className="mt-20 md:mt-28">
          <h2 className={h2}>Who this is for</h2>
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {page.whoFor.map((item) => (
              <li key={item} className="flex gap-3 rounded-xl border border-paper/10 p-5 text-sm leading-relaxed text-paper/80">
                <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0" style={{ backgroundColor: service.mark }} />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-20 md:mt-28">
          <h2 className={h2}>What we do</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {page.whatWeDo.map((item) => (
              <article key={item.h} className="rounded-2xl border border-paper/10 p-7" style={{ backgroundColor: `${service.mark}0d` }}>
                <h3 className="font-display text-lg font-medium text-paper">{item.h}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/70">{item.p}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-20 md:mt-28">
          <h2 className={h2}>How it works</h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {page.process.map((step, i) => (
              <li key={step.h} className="relative rounded-2xl border border-paper/10 p-6">
                <span className="font-display text-sm" style={{ color: service.mark }}>
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-medium text-paper">{step.h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/70">{step.p}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-20 md:mt-28">
          <h2 className={h2}>What you receive</h2>
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {page.deliverables.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-paper/80">
                <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0" style={{ backgroundColor: service.mark }} />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {page.tech && (
          <section className="mt-20 md:mt-28">
            <h2 className={h2}>Tech stack and tools</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {page.tech.map((group) => (
                <div key={group.group} className="rounded-2xl border border-paper/10 p-6">
                  <h3 className="font-display text-sm uppercase tracking-[0.14em]" style={{ color: service.mark }}>
                    {group.group}
                  </h3>
                  <ul className="mt-4 space-y-2 text-sm text-paper/75">
                    {group.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mt-20 md:mt-28">
          <h2 className={h2}>Common questions</h2>
          <div className="mt-8 divide-y divide-paper/10 border-y border-paper/10">
            {page.faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="cursor-pointer list-none font-display text-base text-paper marker:hidden md:text-lg">
                  {f.q}
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper/70">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {parent && (
          <section className="mt-20 md:mt-28" aria-label={`More in ${parent.name}`}>
            <h2 className={h2}>More in {parent.name}</h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/65">{parent.tagline}</p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {parent.serviceIds
                .filter((id) => id !== service.id)
                .map((id) => {
                  const sib = services.find((x) => x.id === id);
                  const sibSlug = servicePages.find((x) => x.id === id)?.slug;
                  if (!sib || !sibSlug) return null;
                  return (
                    <li key={id}>
                      <Link
                        href={`/services/${sibSlug}`}
                        className="inline-block rounded-full border px-4 py-2 text-sm text-paper/80 transition-colors hover:text-paper"
                        style={{ borderColor: `${sib.mark}55` }}
                      >
                        {sib.title}
                      </Link>
                    </li>
                  );
                })}
              <li>
                <Link
                  href={`/services/${parent.slug}`}
                  className="inline-block rounded-full border border-paper/20 px-4 py-2 text-sm text-paper transition-colors hover:border-paper/40"
                >
                  All of {parent.name} &rarr;
                </Link>
              </li>
            </ul>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-20 md:mt-28">
            <h2 className={h2}>Related services</h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.page!.id}>
                  <Link
                    href={`/services/${r.page!.slug}`}
                    className="block h-full rounded-2xl border p-6 transition-colors duration-300 hover:bg-paper/[0.03]"
                    style={{ borderColor: `${r.service!.mark}44` }}
                  >
                    <span className="font-display text-lg text-paper">{r.service!.title}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-paper/60">
                      {r.service!.summary}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {page.id === "brand" && (
          <section id="gallery" className="mt-20 md:mt-28" aria-label="Design gallery">
            <p className="dz-kicker">BizBuzz Design Studio</p>
            <h2 className="dz-title dz-display">
              <span className="dz-line">Where brands</span>
              <span className="dz-line dz-line--shape">
                get their <em>shape</em>
                <span className="dz-morph" aria-hidden="true" />
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-paper/70">
              Identity systems, logos, flyers and posters. Filter by discipline, then open any piece full screen.
            </p>
            <div className="mt-8">
              <DesignGallery />
            </div>
            <p className="dz-credit">Crafted by the {designCredit}</p>
          </section>
        )}

        <div className="mt-20 rounded-2xl border p-8 md:mt-28 md:p-12" style={{ borderColor: `${service.mark}44`, backgroundColor: service.tint }}>
          <h2 className={h2}>Talk to us about {service.title.toLowerCase()}</h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/70">
            Tell us about your business and we will reply with an honest view and a quote.
          </p>
          <div className="mt-6">
            <Button href="/#contact" size="lg">
              Get a quote
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
