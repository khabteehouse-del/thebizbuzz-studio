"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { listPeople, setPersonStatus, teamLogout, type Person } from "@/app/actions/team-admin";

const STATUSES = [
  { id: "new", label: "New" },
  { id: "contacted", label: "Contacted" },
  { id: "onboarded", label: "Onboarded" },
];

function waLink(phone: string) {
  const d = phone.replace(/\D/g, "");
  return d.length > 6 ? `https://wa.me/${d}` : "";
}

function when(iso: string) {
  const d = new Date(iso);
  return isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function Dashboard() {
  const [rows, setRows] = useState<Person[] | null>(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [spec, setSpec] = useState("all");
  const [status, setStatus] = useState("all");
  const [open, setOpen] = useState<string>("");
  const [note, setNote] = useState("");

  useEffect(() => {
    listPeople().then((r) => {
      if (r.ok) setRows(r.rows);
      else setError(r.error);
    });
  }, []);

  const all = rows ?? [];
  const specs = useMemo(() => {
    const m = new Map<string, number>();
    all.forEach((p) => m.set(p.speciality || "Not stated", (m.get(p.speciality || "Not stated") ?? 0) + 1));
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [all]);

  const shown = all.filter((p) => {
    if (status !== "all" && p.status !== status) return false;
    if (spec !== "all" && (p.speciality || "Not stated") !== spec) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return [p.name, p.email, p.phone, p.speciality, p.intro, p.portfolio].some((v) => v.toLowerCase().includes(q));
  });

  async function change(p: Person, s: string) {
    setNote("");
    const before = p.status;
    setRows((cur) => (cur ?? []).map((x) => (x === p ? { ...x, status: s } : x)));
    const res = await setPersonStatus(p.id, s);
    if (!res.ok) {
      setRows((cur) => (cur ?? []).map((x) => (x.id === p.id ? { ...x, status: before } : x)));
      setNote(res.error);
    }
  }

  async function signOut() {
    await teamLogout();
    window.location.reload();
  }

  return (
    <main className="shell wide">
      <header className="top">
        <Image src="/images/logo/logo.png" alt="BizBuzz" width={158} height={42} priority />
        <span className="tag">Talent admin</span>
        <span style={{ flex: 1 }} />
        <button className="chip" onClick={signOut}>
          Sign out
        </button>
      </header>

      {error ? <p className="err">{error}</p> : null}
      {!rows && !error ? <p className="mut">Loading...</p> : null}

      {rows ? (
        <>
          <section className="tiles">
            <div className="tile">
              <b>{all.length}</b>
              <span>Total</span>
            </div>
            {STATUSES.map((s) => (
              <div className="tile" key={s.id}>
                <b>{all.filter((p) => p.status === s.id).length}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </section>

          <section className="ta-specs" aria-label="By speciality">
            {specs.map(([name, n]) => (
              <button
                key={name}
                className={`chip${spec === name ? " on" : ""}`}
                onClick={() => setSpec(spec === name ? "all" : name)}
              >
                {name} ({n})
              </button>
            ))}
          </section>

          <section className="bar">
            <input type="search" placeholder="Search name, email, number or speciality" value={query} onChange={(e) => setQuery(e.target.value)} />
            <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
              <option value="all">All statuses</option>
              {STATUSES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </section>

          {note ? <p className="err">{note}</p> : null}
          <p className="mut">{shown.length} shown</p>

          {shown.map((p) => {
            const key = String(p.id) + p.email;
            const isOpen = open === key;
            const wa = waLink(p.phone);
            return (
              <article className={`stu${isOpen ? " open" : ""}`} key={key}>
                <button className="stu-head" onClick={() => setOpen(isOpen ? "" : key)} aria-expanded={isOpen}>
                  <span className="stu-name">{p.name}</span>
                  <span className={`badge ta-${p.status}`}>{STATUSES.find((s) => s.id === p.status)?.label}</span>
                  <span className="stu-sub">
                    {p.speciality || "Not stated"} · {when(p.received_at)}
                  </span>
                </button>
                {isOpen ? (
                  <div className="stu-body">
                    <div className="row2">
                      {wa ? (
                        <a className="wa" href={wa} target="_blank" rel="noopener noreferrer">
                          WhatsApp {p.phone}
                        </a>
                      ) : (
                        <span className="mut">{p.phone}</span>
                      )}
                      {p.email ? <a href={`mailto:${p.email}`}>{p.email}</a> : null}
                    </div>
                    {p.portfolio ? (
                      <p>
                        <a href={/^https?:\/\//i.test(p.portfolio) ? p.portfolio : `https://${p.portfolio}`} target="_blank" rel="noopener noreferrer">
                          {p.portfolio}
                        </a>
                      </p>
                    ) : null}
                    {p.intro ? <p>{p.intro}</p> : null}
                    <div className="chips">
                      {STATUSES.map((s) => (
                        <button key={s.id} className={`chip${p.status === s.id ? " on" : ""}`} onClick={() => change(p, s.id)}>
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </article>
            );
          })}
        </>
      ) : null}
    </main>
  );
}
