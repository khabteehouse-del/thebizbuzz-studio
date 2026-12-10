"use client";

import Image from "next/image";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { addStudent, consoleLogout, deleteStudent, listStudents, updateStudent } from "@/app/actions/academy";
import { PLANS, planName, planOffer } from "@/lib/academy/plans";
import { STATUSES, type Status, type Student } from "@/lib/academy/types";

const money = (n: number) => `PKR ${n.toLocaleString("en-US")}`;
const due = (s: Student) => Math.max(s.fee - s.discount - s.paid, 0);
const statusLabel = (id: string) => STATUSES.find((s) => s.id === id)?.label ?? id;
const dateLabel = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const whole = (v: string) => Math.max(0, Math.floor(Number(v) || 0));

// Spreadsheet programs run text that starts with these as a formula. Names come from a public form.
function cell(v: string | number): string {
  let t = String(v);
  if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`;
  return `"${t.replace(/"/g, '""')}"`;
}

function exportCsv(rows: Student[]) {
  const head = ["Name", "WhatsApp", "City", "Masterclass", "AI experience", "Laptop", "Class time", "Status", "Batch", "Fee", "Discount", "Paid", "Due", "Source", "Notes", "Signed up"];
  const lines = rows.map((s) =>
    [s.name, `+${s.whatsapp}`, s.city, planName(s.plan), s.level, s.has_laptop, s.class_time, statusLabel(s.status), s.batch, s.fee, s.discount, s.paid, due(s), s.source, s.notes, dateLabel(s.created)]
      .map(cell)
      .join(","),
  );
  const blob = new Blob(["﻿" + [head.map(cell).join(","), ...lines].join("\r\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `academy-students-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function StudentCard({ s, open, onToggle, onSaved, onDeleted }: { s: Student; open: boolean; onToggle: () => void; onSaved: (row: Student) => void; onDeleted: (id: number) => void }) {
  const [status, setStatus] = useState<Status>(s.status);
  const [plan, setPlan] = useState(s.plan);
  const [batch, setBatch] = useState(s.batch);
  const [fee, setFee] = useState(String(s.fee));
  const [discount, setDiscount] = useState(String(s.discount));
  const [paid, setPaid] = useState(String(s.paid));
  const [notes, setNotes] = useState(s.notes);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [confirming, setConfirming] = useState(false);

  async function remove() {
    setBusy(true);
    setMsg("");
    const res = await deleteStudent(s.id);
    setBusy(false);
    if (!res.ok) return setMsg(res.error);
    onDeleted(s.id);
  }

  async function save() {
    setBusy(true);
    setMsg("");
    const res = await updateStudent(s.id, {
      status,
      plan,
      batch,
      fee: whole(fee),
      discount: whole(discount),
      paid: whole(paid),
      notes,
    });
    setBusy(false);
    if (!res.ok) return setMsg(res.error);
    onSaved(res.row);
    setMsg("Saved.");
  }

  const owed = due(s);

  return (
    <article className={`stu${open ? " open" : ""}`}>
      <button className="stu-head" onClick={onToggle} aria-expanded={open}>
        <span className="stu-name">{s.name}</span>
        <span className={`badge st-${s.status}`}>{statusLabel(s.status)}</span>
        <span className="stu-sub">
          {planName(s.plan)} &middot; {s.city || "No city"} &middot; {dateLabel(s.created)}
        </span>
        <span className="stu-sub">
          WhatsApp +{s.whatsapp} &middot; {s.level || "Experience not given"} &middot; Laptop: {s.has_laptop || "not given"} &middot; Time: {s.class_time || "any"} &middot; via {s.source}
        </span>
        {s.fee > 0 ? (
          <span className="stu-sub">
            Paid {money(s.paid)}
            {owed > 0 ? ` · Due ${money(owed)}` : " · Settled"}
          </span>
        ) : null}
      </button>

      {open ? (
        <div className="stu-body">
          <div className="row2">
            <a className="wa" href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener noreferrer">
              WhatsApp +{s.whatsapp}
            </a>
            <span className="mut">
              {s.level || "Experience not given"} &middot; Laptop: {s.has_laptop || "not given"} &middot; Time: {s.class_time || "any"} &middot; via {s.source}
            </span>
          </div>

          <div className="grid">
            <label className="field">
              <span>Status</span>
              <select value={status} onChange={(e) => setStatus(e.target.value as Status)}>
                {STATUSES.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Masterclass</span>
              <select value={plan} onChange={(e) => setPlan(e.target.value)}>
                {PLANS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
                <option value="undecided">Not sure yet</option>
              </select>
            </label>
            <label className="field">
              <span>Batch</span>
              <input type="text" value={batch} onChange={(e) => setBatch(e.target.value)} placeholder="e.g. January 2027" maxLength={60} />
            </label>
            <label className="field">
              <span>Fee (PKR)</span>
              <input type="number" inputMode="numeric" min={0} value={fee} onChange={(e) => setFee(e.target.value)} />
            </label>
            <label className="field">
              <span>Discount (PKR)</span>
              <input type="number" inputMode="numeric" min={0} value={discount} onChange={(e) => setDiscount(e.target.value)} />
            </label>
            <label className="field">
              <span>Paid so far (PKR)</span>
              <input type="number" inputMode="numeric" min={0} value={paid} onChange={(e) => setPaid(e.target.value)} />
            </label>
          </div>

          {planOffer(plan) > 0 ? (
            <button type="button" className="chip" onClick={() => setFee(String(planOffer(plan)))}>
              Use launch price {money(planOffer(plan))}
            </button>
          ) : null}

          <label className="field">
            <span>Notes</span>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={2000} />
          </label>

          <div className="row2">
            <button className="go small" onClick={save} disabled={busy}>
              {busy ? "Saving..." : "Save"}
            </button>
            {msg ? <span className={msg === "Saved." ? "ok" : "err"}>{msg}</span> : null}
            <span style={{ flex: 1 }} />
            {!confirming ? (
              <button type="button" className="chip" onClick={() => setConfirming(true)} disabled={busy}>
                Delete student
              </button>
            ) : null}
          </div>

          {confirming ? (
            <div className="row2" style={{ border: "1px solid var(--bad)", borderRadius: 12, padding: "12px 14px" }}>
              <span className="err">
                Delete {s.name} permanently? This cannot be undone.
              </span>
              <button type="button" className="chip" onClick={remove} disabled={busy} style={{ borderColor: "var(--bad)", color: "var(--bad)" }}>
                {busy ? "Deleting..." : "Yes, delete"}
              </button>
              <button type="button" className="chip" onClick={() => setConfirming(false)} disabled={busy}>
                Cancel
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

export function AdminConsole() {
  const [rows, setRows] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<Status | "all">("all");
  const [planFilter, setPlanFilter] = useState("all");
  const [openId, setOpenId] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    let alive = true;
    listStudents().then((res) => {
      if (!alive) return;
      if (res.ok) setRows(res.rows);
      else setError(res.error);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, []);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    rows.forEach((r) => {
      c[r.status] = (c[r.status] ?? 0) + 1;
    });
    return c;
  }, [rows]);

  const totals = useMemo(() => {
    const live = rows.filter((r) => r.status !== "dropped");
    return {
      collected: live.reduce((a, r) => a + r.paid, 0),
      owed: live.reduce((a, r) => a + due(r), 0),
    };
  }, [rows]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const digits = q.replace(/\D/g, "");
    return rows.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (planFilter !== "all" && r.plan !== planFilter) return false;
      if (!q) return true;
      return r.name.toLowerCase().includes(q) || r.city.toLowerCase().includes(q) || (digits.length > 2 && r.whatsapp.includes(digits));
    });
  }, [rows, query, statusFilter, planFilter]);

  async function signOut() {
    await consoleLogout();
    window.location.reload();
  }

  return (
    <main className="shell wide">
      <header className="top">
        <Image src="/images/logo/logo.png" alt="BizBuzz" width={158} height={42} priority />
        <span className="tag">AI Academy console</span>
        <span style={{ flex: 1 }} />
        <button className="chip" onClick={signOut}>
          Sign out
        </button>
      </header>

      <section className="tiles">
        <div className="tile">
          <b>{rows.length}</b>
          <span>Total</span>
        </div>
        {STATUSES.map((s) => (
          <div className="tile" key={s.id}>
            <b>{counts[s.id] ?? 0}</b>
            <span>{s.label}</span>
          </div>
        ))}
        <div className="tile wide2">
          <b>{money(totals.collected)}</b>
          <span>Collected</span>
        </div>
        <div className="tile wide2">
          <b>{money(totals.owed)}</b>
          <span>Still due</span>
        </div>
      </section>

      <section className="bar">
        <input
          type="search"
          placeholder="Search name, city or number"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select value={planFilter} onChange={(e) => setPlanFilter(e.target.value)} aria-label="Masterclass">
          <option value="all">All masterclasses</option>
          {PLANS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
          <option value="undecided">Not sure yet</option>
        </select>
        <button className="chip" onClick={() => setAdding((v) => !v)}>
          {adding ? "Close" : "Add a student"}
        </button>
        <button className="chip" onClick={() => exportCsv(shown)} disabled={!shown.length}>
          Export Excel (CSV)
        </button>
      </section>

      <div className="chips">
        <button className={`chip${statusFilter === "all" ? " on" : ""}`} onClick={() => setStatusFilter("all")}>
          All ({rows.length})
        </button>
        {STATUSES.map((s) => (
          <button key={s.id} className={`chip${statusFilter === s.id ? " on" : ""}`} onClick={() => setStatusFilter(s.id)}>
            {s.label} ({counts[s.id] ?? 0})
          </button>
        ))}
      </div>

      {adding ? (
        <AddStudent
          onAdded={(row) => {
            setRows((r) => [row, ...r]);
            setAdding(false);
            setOpenId(row.id);
          }}
        />
      ) : null}

      {error ? <p className="err">Could not load students: {error}</p> : null}
      {loading ? <p className="mut">Loading...</p> : null}
      {!loading && !error && !shown.length ? <p className="mut">No students match.</p> : null}

      <div className="list">
        {shown.map((s) => (
          <StudentCard
            key={`${s.id}-${s.updated}`}
            s={s}
            open={openId === s.id}
            onToggle={() => setOpenId(openId === s.id ? null : s.id)}
            onSaved={(row) => setRows((r) => r.map((x) => (x.id === row.id ? row : x)))}
            onDeleted={(id) => {
              setRows((r) => r.filter((x) => x.id !== id));
              setOpenId(null);
            }}
          />
        ))}
      </div>
    </main>
  );
}

function AddStudent({ onAdded }: { onAdded: (row: Student) => void }) {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [city, setCity] = useState("");
  const [plan, setPlan] = useState("undecided");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function add(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    const res = await addStudent({ name, whatsapp, city, plan });
    setBusy(false);
    if (!res.ok) return setMsg(res.error);
    onAdded(res.row);

  }

  return (
    <form className="card add" onSubmit={add}>
      <h2>Add a student</h2>
      <p className="mut">For people who message you on WhatsApp instead of using the form.</p>
      <div className="grid">
        <label className="field">
          <span>Full name</span>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} maxLength={120} />
        </label>
        <label className="field">
          <span>WhatsApp number</span>
          <input type="tel" inputMode="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} maxLength={25} />
        </label>
        <label className="field">
          <span>City</span>
          <input type="text" value={city} onChange={(e) => setCity(e.target.value)} maxLength={80} />
        </label>
        <label className="field">
          <span>Masterclass</span>
          <select value={plan} onChange={(e) => setPlan(e.target.value)}>
            {PLANS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
            <option value="undecided">Not sure yet</option>
          </select>
        </label>
      </div>
      <div className="row2">
        <button className="go small" disabled={busy}>
          {busy ? "Adding..." : "Add student"}
        </button>
        {msg ? <span className="err">{msg}</span> : null}
      </div>
    </form>
  );
}
