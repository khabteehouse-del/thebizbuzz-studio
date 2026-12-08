import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";

/*
  Flagship AI products shown as proof of what we engineer. These are
  products, not services, so they sit in their own showcase on the AI &
  Business Automation page. FluxorX, PulsarIQ, VeriDoc and DentiVue read
  their picture, line and live link from data/projects.ts, so the Work
  page and this page never disagree.
*/
const IDS = ["fluxorx", "pulsariq", "veridoc", "dentivue"];
const MARK = "#4ea3ec";

export function AiShowcase() {
  const items = IDS.map((id) => projects.find((p) => p.id === id)).filter(Boolean) as typeof projects;

  return (
    <section className="mt-16 md:mt-24" aria-label="Flagship AI products">
      <p className="section-label" style={{ color: MARK }}>
        Flagship AI products
      </p>
      <h2 className="mt-4 font-display text-2xl font-medium leading-tight tracking-[-0.025em] text-paper md:text-4xl">
        Built by us, running in production
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-paper/65 md:text-base">
        Our own AI products show what we can engineer for your business: a voice assistant, an enterprise dashboard,
        a private knowledge system, a contract review agent and a clinical vision tool.
      </p>

      <ul className="mt-8 grid gap-5 md:grid-cols-2">
        <li className="md:col-span-2">
          <Link
            href="/services/mizar"
            className="group grid overflow-hidden rounded-2xl border transition-colors hover:bg-paper/[0.03] md:grid-cols-[1.2fr_1fr]"
            style={{ borderColor: `${MARK}55`, backgroundColor: "#0a1220" }}
          >
            <Image
              src="/images/mizar/banner.webp"
              alt="Mizar, the voice assistant that answers your calls and messages"
              width={1584}
              height={672}
              sizes="(min-width: 768px) 640px, 100vw"
              className="h-full w-full object-cover"
            />
            <div className="flex flex-col justify-center p-6 md:p-8">
              <span className="text-[10px] font-medium uppercase tracking-[0.2em]" style={{ color: MARK }}>
                Our flagship app
              </span>
              <span className="mt-2 font-display text-2xl text-paper">Mizar</span>
              <span className="mt-2 text-sm leading-relaxed text-paper/70">
                A voice assistant that answers calls and messages while you are on the job, so the next customer is
                not lost.
              </span>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium" style={{ color: MARK }}>
                Open Mizar <ArrowRight size={16} aria-hidden="true" />
              </span>
            </div>
          </Link>
        </li>

        {items.map((p) => (
          <li key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-paper/12">
            {p.image && (
              <Image
                src={p.image}
                alt={`${p.name} screenshot`}
                width={1600}
                height={900}
                sizes="(min-width: 768px) 560px, 100vw"
                className="aspect-[16/9] w-full object-cover object-top"
              />
            )}
            <div className="flex flex-1 flex-col p-6">
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-paper/50">{p.category}</span>
              <span className="mt-1 font-display text-xl text-paper">{p.name}</span>
              <span className="mt-2 text-sm leading-relaxed text-paper/70">{p.blurb}</span>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-5 text-sm font-medium">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5"
                    style={{ color: MARK }}
                  >
                    View live <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
                <Link href="/work" className="inline-flex items-center gap-1.5 text-paper/75 hover:text-paper">
                  Details on Work <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
