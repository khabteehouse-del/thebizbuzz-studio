import Image from "next/image";
import Link from "next/link";
import { clients, controls } from "@/components/leads/data";

export default function Admin() {
  const pct = Math.min(100, Math.round((controls.spentMonth / controls.monthlySpendCap) * 100));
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
      <p className="mt-8 text-label uppercase tracking-[0.14em] text-accent-soft">
        Admin
      </p>
      <h1 className="mt-2 font-display text-3xl sm:text-4xl">Clients and costs</h1>

      <section className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded border border-line bg-ink-raised p-4">
          <p className="text-xs text-muted">Spent this month</p>
          <p className="mt-1 font-display text-3xl">${controls.spentMonth.toFixed(2)}</p>
          <div className="mt-3 h-1.5 rounded bg-ink">
            <div className="h-1.5 rounded bg-accent" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1 text-xs text-muted">Cap ${controls.monthlySpendCap}</p>
        </div>
        <div className="rounded border border-line bg-ink-raised p-4">
          <p className="text-xs text-muted">Daily scrape cap</p>
          <p className="mt-1 font-display text-3xl">{controls.dailyScrapeCap}</p>
          <p className="mt-1 text-xs text-muted">businesses per day, all clients</p>
        </div>
        <div className="rounded border border-line bg-ink-raised p-4">
          <p className="text-xs text-muted">Active clients</p>
          <p className="mt-1 font-display text-3xl">{clients.length}</p>
        </div>
      </section>

      <ul className="mt-6 space-y-3">
        {clients.map((c) => (
          <li
            key={c.name}
            className="flex items-center justify-between gap-3 rounded border border-line bg-ink-raised p-4"
          >
            <div>
              <h2 className="font-medium">{c.name}</h2>
              <p className="text-sm text-muted">
                {c.plan} · {c.leadsToday} leads today
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-xl">${c.costMonth.toFixed(2)}</p>
              <p className="text-xs text-muted">{c.status}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-xs text-muted">Sample data for the design preview.</p>
    </div>
  );
}
