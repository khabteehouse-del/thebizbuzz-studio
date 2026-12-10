"use server";

import { cookies, headers } from "next/headers";
import {
  COOKIE,
  cookieMaxAge,
  isTeamAdmin,
  makeToken,
  passcodeOk,
} from "@/lib/team-admin/auth";

export type Person = {
  id: string | number;
  name: string;
  email: string;
  phone: string;
  speciality: string;
  portfolio: string;
  intro: string;
  status: string;
  received_at: string;
};

type Result<T = object> = ({ ok: true } & T) | { ok: false; error: string };

const STATUSES = ["new", "contacted", "onboarded"];

const hits = new Map<string, number[]>();
function tooMany(ip: string, max: number) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3600000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 3000) hits.clear();
  return recent.length > max;
}

async function ip() {
  const h = await headers();
  return (h.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
}

function base() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) throw new Error("Supabase keys missing");
  return {
    url: `${url.replace(/\/+$/, "")}/rest/v1/specialists`,
    headers: {
      "Content-Type": "application/json",
      apikey: key,
      Authorization: `Bearer ${key}`,
    },
  };
}

export async function teamLogin(pass: string): Promise<Result> {
  if (tooMany(await ip(), 8)) {
    return { ok: false, error: "Too many tries. Please wait an hour." };
  }
  if (!process.env.TEAM_ADMIN_PASSCODE) {
    return { ok: false, error: "The admin passcode has not been set yet." };
  }
  if (!passcodeOk(typeof pass === "string" ? pass : "")) {
    return { ok: false, error: "That passcode is not right." };
  }
  const jar = await cookies();
  jar.set(COOKIE, makeToken(), {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/team/admin",
    maxAge: cookieMaxAge,
  });
  return { ok: true };
}

export async function teamLogout(): Promise<Result> {
  const jar = await cookies();
  jar.delete({ name: COOKIE, path: "/team/admin" });
  return { ok: true };
}

export async function listPeople(): Promise<Result<{ rows: Person[] }>> {
  if (!(await isTeamAdmin())) return { ok: false, error: "Please sign in again." };
  try {
    const b = base();
    const res = await fetch(`${b.url}?select=*&order=received_at.desc&limit=3000`, {
      headers: b.headers,
      cache: "no-store",
    });
    if (!res.ok) return { ok: false, error: "Could not load the list." };
    const raw = (await res.json()) as Record<string, unknown>[];
    const rows: Person[] = raw.map((r) => ({
      id: (r.id as string | number) ?? "",
      name: String(r.name ?? ""),
      email: String(r.email ?? ""),
      phone: String(r.phone ?? ""),
      speciality: String(r.speciality ?? ""),
      portfolio: String(r.portfolio ?? ""),
      intro: String(r.intro ?? ""),
      status: STATUSES.includes(String(r.status)) ? String(r.status) : "new",
      received_at: String(r.received_at ?? ""),
    }));
    return { ok: true, rows };
  } catch {
    return { ok: false, error: "Could not load the list." };
  }
}

export async function setPersonStatus(
  id: string | number,
  status: string
): Promise<Result> {
  if (!(await isTeamAdmin())) return { ok: false, error: "Please sign in again." };
  if (!STATUSES.includes(status) || id === "") return { ok: false, error: "Not saved." };
  try {
    const b = base();
    const res = await fetch(`${b.url}?id=eq.${encodeURIComponent(String(id))}`, {
      method: "PATCH",
      headers: { ...b.headers, Prefer: "return=minimal" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      return { ok: false, error: "Not saved. The status column may be missing in Supabase." };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Not saved." };
  }
}
