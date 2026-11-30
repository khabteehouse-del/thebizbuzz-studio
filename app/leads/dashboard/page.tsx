import Image from "next/image";
import Link from "next/link";
import { client, leads } from "@/components/leads/data";

function scoreTone(score: number) {
  if (score >= 85) return "bg-accent text-paper";
  if (score >= 70) return "bg-hover text-accent-soft";
  return "bg-ink-raised text-muted";
}

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <header className="flex items-center justify-between">
        <Image
          src="/images/logo/logo.png"
          alt="BizBuzz"
          width={128}
        height={34}
        style={{ width: 128, height: 34 }}
        className="shrink-0"
        />
        <Link href="/leads" className="text-sm text-muted hover:text-paper">
          Sign out
        </Link>
      </header>

      <section className="mt-8">
        <p className="text-label uppercase tracking-[0.14em] text-accent-soft">
          Today&apos;s leads
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl">{client.business}</h1>
        <p className="mt-1 text-sm text-muted">
          {client.niche} · {client.area}
        </p>
      </section>

      <section className="mt-6 grid grid-cols-3 gap-3">
        {[
          ["New today", `${client.perDay}`],
          ["Hot (85+)", "6"],
          ["Contacted", "0"],
        ].map(([label, value]) => (
          <div key={label} className="rounded border border-line bg-ink-raised p-4">
            <p className="text-xs text-muted">{label}</p>
            <p className="mt-1 font-display text-3xl">{value}</p>
          </div>
        ))}
      </section>

      <ul className="mt-6 space-y-3">
        {leads.map((l) => (
          <li key={l.id} className="rounded border border-line bg-ink-raised p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-medium">{l.name}</h2>
                <p className="text-sm text-muted">
                  {l.category} · {l.city} · {l.rating} stars ({l.reviews})
                </p>
              </div>
              <span
                className={`shrink-0 rounded px-2.5 py-1 text-sm font-medium ${scoreTone(l.score)}`}
              >
                {l.score}
              </span>
            </div>
            <p className="mt-3 text-sm">{l.reason}</p>
            <p className="mt-2 break-all text-xs text-muted">
              {l.email} · {l.phone}
            </p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm text-accent-soft">
                Message draft
              </summary>
              <p className="mt-2 rounded bg-ink p-3 text-sm text-paper/90">
                {l.draft}
              </p>
            </details>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-xs text-muted">
        Drafts are suggestions. You review and send them yourself.
      </p>
    </div>
  );
}
