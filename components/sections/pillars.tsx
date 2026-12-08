import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pillars } from "@/data/pillars";
import { services } from "@/data/services";
import { servicePages, servicePageSlug } from "@/data/service-pages";
import { Button } from "@/components/shared/button";

/*
  The four service pillars. Used on the homepage and the Services page, so a
  visitor sees four clear propositions, not a catalogue. The two flagship
  pillars get a larger picture; every card links to its pillar page and to
  each service page inside it.
*/
export function Pillars({ heading = "h2" }: { heading?: "h2" | "h3" }) {
  const H = heading;
  return (
    <section id="services" className="relative scroll-mt-28 bg-ocean py-16 md:py-28">
      <div className="shell relative z-10">
        <p className="section-label">What we do</p>
        <H className="mt-6 max-w-3xl font-display text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-paper sm:text-4xl md:text-5xl">
          Four ways we move your business forward
        </H>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
          Brand, digital, AI and search, built by one team that sits in the same room. Pick the pillar that matches
          what you need, or combine them.
        </p>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
          {[...pillars]
            .sort((a, b) => Number(!!b.flagship) - Number(!!a.flagship))
            .map((p) => {
              const first = services.find((s) => s.id === p.bannerId)!;
              const page = servicePages.find((sp) => sp.id === p.bannerId);
              const mark = first.mark;
              return (
                <li
                  key={p.slug}
                  className="flex flex-col overflow-hidden rounded-3xl border"
                  style={{ borderColor: `${mark}44`, backgroundColor: first.tint }}
                >
                  <Link href={`/services/${p.slug}`} className="block" aria-label={`${p.name}: explore services`}>
                    {(p.banner || page?.banner) && (
                      <Image
                        src={p.banner?.src ?? page!.banner!.src}
                        alt=""
                        width={p.banner ? 2000 : page!.banner!.width}
                        height={p.banner ? 667 : page!.banner!.height}
                        sizes="(min-width: 768px) 560px, 100vw"
                        className={`w-full object-cover ${p.banner ? "object-right" : ""} ${p.flagship ? "aspect-[16/7]" : "aspect-[16/6]"}`}
                      />
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    {p.flagship && (
                      <span className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em]" style={{ color: mark }}>
                        Flagship
                      </span>
                    )}
                    <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-paper md:text-3xl">
                      {p.name}
                    </h3>
                    <p className="mt-2 text-base text-paper/85">{p.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-paper/65">{p.positioning}</p>
                    <ul className="mt-5 grid gap-2 text-sm text-paper/80 sm:grid-cols-2">
                      {p.capabilities.map((c) => (
                        <li key={c} className="flex gap-2.5">
                          <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0" style={{ backgroundColor: mark }} />
                          {c}
                        </li>
                      ))}
                    </ul>
                    {p.proof && (
                      <p className="mt-5 text-sm font-medium" style={{ color: mark }}>
                        {p.proof}
                      </p>
                    )}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.serviceIds.map((id) => {
                        const slug = servicePageSlug(id);
                        const s = services.find((x) => x.id === id);
                        if (!slug || !s) return null;
                        return (
                          <Link
                            key={id}
                            href={`/services/${slug}`}
                            className="rounded-full border px-3 py-1.5 text-xs text-paper/75 transition-colors hover:text-paper"
                            style={{ borderColor: `${s.mark}55` }}
                          >
                            {s.title}
                          </Link>
                        );
                      })}
                    </div>
                    <Link
                      href={`/services/${p.slug}`}
                      className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-medium"
                      style={{ color: mark }}
                    >
                      Explore services <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              );
            })}
        </ul>

        <div className="mt-12 flex flex-wrap gap-4">
          <Button href="/#contact" size="lg">
            Discuss your project
          </Button>
          <Button href="/work" size="lg" variant="ghost">
            Explore our work
          </Button>
        </div>
      </div>
    </section>
  );
}
