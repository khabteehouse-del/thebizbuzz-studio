import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { pillars, type Pillar } from "@/data/pillars";
import { services } from "@/data/services";
import { servicePages } from "@/data/service-pages";
import { site } from "@/data/site";
import { Button } from "@/components/shared/button";
import { AiShowcase } from "@/components/services/ai-showcase";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";

/* Landing page for one pillar: what it is, every service inside it, and a way to the other pillars. */
export function PillarPage({ pillar }: { pillar: Pillar }) {
  const i = pillars.findIndex((p) => p.slug === pillar.slug);
  const prev = pillars[(i - 1 + pillars.length) % pillars.length];
  const next = pillars[(i + 1) % pillars.length];
  const lead = services.find((s) => s.id === pillar.bannerId)!;
  const mark = lead.mark;

  const items = pillar.serviceIds
    .map((id) => ({
      service: services.find((s) => s.id === id),
      page: servicePages.find((p) => p.id === id),
    }))
    .filter((x) => x.service && x.page);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: pillar.seoTitle,
    description: pillar.seoDescription,
    url: `${site.url}/services/${pillar.slug}`,
  };

  const h2 =
    "font-display text-2xl font-medium leading-tight tracking-[-0.025em] text-paper md:text-4xl";

  return (
    <div className="relative min-h-dvh pb-24 pt-28 md:pb-32 md:pt-40">
      <BreadcrumbSchema
        items={[
          { name: "Services", path: "/services" },
          { name: pillar.name, path: `/services/${pillar.slug}` },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="shell">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
          <Link href="/services" className="transition-colors hover:text-paper">
            Services
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-paper/80">{pillar.name}</span>
        </nav>

        <div
          className="relative mt-6 overflow-hidden rounded-3xl border p-7 sm:p-10 md:p-14"
          style={{ borderColor: `${mark}44`, backgroundColor: lead.tint }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-28 h-96 w-96 rounded-full blur-[100px]"
            style={{ background: `radial-gradient(circle, ${mark} 0%, transparent 70%)`, opacity: 0.28 }}
          />
          <div className="relative">
            <p className="section-label" style={{ color: mark }}>
              {pillar.flagship ? "Flagship pillar" : "Service pillar"}
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-3xl font-medium leading-[1.08] tracking-[-0.035em] text-paper sm:text-4xl md:text-6xl">
              {pillar.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-paper/90">{pillar.tagline}</p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/70">{pillar.positioning}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/#contact" size="lg">
                Discuss your project
              </Button>
              <Button href="/work" size="lg" variant="ghost">
                Explore our work
              </Button>
            </div>
          </div>
        </div>

        <section className="mt-16 md:mt-24">
          <h2 className={h2}>Services in {pillar.name}</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {items.map(({ service, page }) => (
              <li key={service!.id}>
                <Link
                  href={`/services/${page!.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border transition-colors hover:bg-paper/[0.03]"
                  style={{ borderColor: `${service!.mark}44` }}
                >
                  {page!.banner && (
                    <Image
                      src={page!.banner.src}
                      alt=""
                      width={page!.banner.width}
                      height={page!.banner.height}
                      sizes="(min-width: 768px) 560px, 100vw"
                      className="aspect-[16/7] w-full object-cover"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <span className="font-display text-xl text-paper">{service!.title}</span>
                    <span className="mt-2 text-sm leading-relaxed text-paper/65">{service!.summary}</span>
                    <ul className="mt-4 space-y-1.5 text-sm text-paper/75">
                      {service!.capabilities.slice(0, 4).map((c) => (
                        <li key={c} className="flex gap-2.5">
                          <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0" style={{ backgroundColor: service!.mark }} />
                          {c}
                        </li>
                      ))}
                    </ul>
                    <span
                      className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium"
                      style={{ color: service!.mark }}
                    >
                      Explore {service!.title} <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {pillar.slug === "ai-and-business-automation" && <AiShowcase />}

        <section className="mt-16 md:mt-24" aria-label="Other service pillars">
          <h2 className={h2}>Other ways we can help</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Link
              href={`/services/${prev.slug}`}
              className="flex items-center gap-3 rounded-2xl border border-paper/15 p-5 transition-colors hover:bg-paper/[0.03]"
            >
              <ArrowLeft size={18} aria-hidden="true" className="shrink-0 text-paper/60" />
              <span>
                <span className="block text-[10px] uppercase tracking-[0.18em] text-paper/50">Previous pillar</span>
                <span className="font-display text-lg text-paper">{prev.name}</span>
              </span>
            </Link>
            <Link
              href={`/services/${next.slug}`}
              className="flex items-center justify-end gap-3 rounded-2xl border border-paper/15 p-5 text-right transition-colors hover:bg-paper/[0.03]"
            >
              <span>
                <span className="block text-[10px] uppercase tracking-[0.18em] text-paper/50">Next pillar</span>
                <span className="font-display text-lg text-paper">{next.name}</span>
              </span>
              <ArrowRight size={18} aria-hidden="true" className="shrink-0 text-paper/60" />
            </Link>
          </div>
        </section>

        <div className="mt-16 rounded-2xl border p-8 md:mt-24 md:p-12" style={{ borderColor: `${mark}44`, backgroundColor: lead.tint }}>
          <h2 className={h2}>Talk to us about {pillar.name.toLowerCase()}</h2>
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
