"use server";

import { cookies, headers } from "next/headers";
import { db } from "@/lib/academy/db";
import {
  COOKIE,
  cookieMaxAge,
  isAdmin,
  makeToken,
  passcodeOk,
} from "@/lib/academy/auth";
import { CLASS_TIMES, LEVELS, PLANS } from "@/lib/academy/plans";
import { normalizePhone } from "@/lib/academy/phone";
import { STATUSES, type Student } from "@/lib/academy/types";

export type Result<T = object> = ({ ok: true } & T) | { ok: false; error: string };

const hits = new Map<string, number[]>();
function tooMany(bucket: string, ip: string, max: number) {
  const now = Date.now();
  const k = `${bucket}:${ip}`;
  const recent = (hits.get(k) ?? []).filter((t) => now - t < 3600000);
  recent.push(now);
  hits.set(k, recent);
  if (hits.size > 3000) hits.clear();
  return recent.length > max;
}

async function ip() {
  const h = await headers();
  return (h.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
}

function text(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, max) : "";
}
function whole(v: unknown) {
  return Math.min(10000000, Math.max(0, Math.floor(Number(v) || 0)));
}

/* ---------- public enrolment ---------- */

export type EnrollInput = {
  name: string;
  whatsapp: string;
  city: string;
  plan: string;
  level: string;
  laptop: string;
  classTime: string;
  company: string; /* honeypot */
};

export async function enrollStudent(i: EnrollInput): Promise<Result> {
  if (text(i.company, 100)) return { ok: true };
  if (tooMany("enroll", await ip(), 6)) {
    return { ok: false, error: "Too many tries. Please wait a while and try again." };
  }
  const name = text(i.name, 120);
  if (name.length < 2) return { ok: false, error: "Please enter your full name." };
  const whatsapp = normalizePhone(typeof i.whatsapp === "string" ? i.whatsapp : "");
  if (!whatsapp) return { ok: false, error: "Please enter a valid WhatsApp number." };

  const plan = PLANS.some((p) => p.id === i.plan) ? i.plan : "undecided";
  const level = LEVELS.includes(i.level) ? i.level : "";
  const class_time = CLASS_TIMES.includes(i.classTime) ? i.classTime : "";
  const has_laptop = i.laptop === "yes" || i.laptop === "no" ? i.laptop : "";

  try {
    await db(
      "POST",
      "",
      { name, whatsapp, city: text(i.city, 80), plan, level, has_laptop, class_time, source: "form" },
      false,
    );
    return { ok: true };
  } catch {
    return { ok: false, error: "We could not save your details. Please try again in a moment." };
  }
}

/* ---------- private console ---------- */

export async function consoleLogin(pass: string): Promise<Result> {
  if (tooMany("login", await ip(), 8)) {
    return { ok: false, error: "Too many tries. Please wait an hour." };
  }
  if (!process.env.ACADEMY_ADMIN_PASSCODE) {
    return { ok: false, error: "The console passcode has not been set yet." };
  }
  if (!passcodeOk(typeof pass === "string" ? pass : "")) {
    return { ok: false, error: "That passcode is not right." };
  }
  const jar = await cookies();
  jar.set(COOKIE, makeToken(), {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/academy",
    maxAge: cookieMaxAge,
  });
  return { ok: true };
}

export async function consoleLogout(): Promise<Result> {
  const jar = await cookies();
  jar.delete({ name: COOKIE, path: "/academy" });
  return { ok: true };
}

export async function listStudents(): Promise<Result<{ rows: Student[] }>> {
  if (!(await isAdmin())) return { ok: false, error: "Please sign in again." };
  try {
    const rows = (await db("GET", "?select=*&order=created.desc&limit=3000")) as Student[];
    return { ok: true, rows };
  } catch {
    return { ok: false, error: "Could not load students." };
  }
}

export type StudentPatch = {
  status: string;
  plan: string;
  batch: string;
  fee: number;
  discount: number;
  paid: number;
  notes: string;
};

export async function updateStudent(id: number, p: StudentPatch): Promise<Result<{ row: Student }>> {
  if (!(await isAdmin())) return { ok: false, error: "Please sign in again." };
  const status = STATUSES.some((s) => s.id === p.status) ? p.status : "interested";
  const plan = PLANS.some((x) => x.id === p.plan) ? p.plan : "undecided";
  try {
    const rows = (await db("PATCH", `?id=eq.${Math.floor(Number(id))}`, {
      status,
      plan,
      batch: text(p.batch, 60),
      fee: whole(p.fee),
      discount: whole(p.discount),
      paid: whole(p.paid),
      notes: typeof p.notes === "string" ? p.notes.slice(0, 2000) : "",
      updated: new Date().toISOString(),
    })) as Student[];
    if (!rows[0]) return { ok: false, error: "Student not found." };
    return { ok: true, row: rows[0] };
  } catch {
    return { ok: false, error: "Not saved. Please try again." };
  }
}

export async function addStudent(i: {
  name: string;
  whatsapp: string;
  city: string;
  plan: string;
}): Promise<Result<{ row: Student }>> {
  if (!(await isAdmin())) return { ok: false, error: "Please sign in again." };
  const name = text(i.name, 120);
  const whatsapp = normalizePhone(typeof i.whatsapp === "string" ? i.whatsapp : "");
  if (name.length < 2) return { ok: false, error: "Enter a name." };
  if (!whatsapp) return { ok: false, error: "Enter a valid WhatsApp number." };
  const plan = PLANS.some((p) => p.id === i.plan) ? i.plan : "undecided";
  try {
    const rows = (await db("POST", "", {
      name,
      whatsapp,
      city: text(i.city, 80),
      plan,
      source: "manual",
    })) as Student[];
    return { ok: true, row: rows[0] };
  } catch {
    return { ok: false, error: "Not added. Please try again." };
  }
}

export async function deleteStudent(id: number): Promise<Result> {
  if (!(await isAdmin())) return { ok: false, error: "Please sign in again." };
  const n = Math.floor(Number(id));
  if (!Number.isFinite(n) || n < 1) return { ok: false, error: "Student not found." };
  try {
    const rows = (await db("DELETE", `?id=eq.${n}`)) as Student[];
    if (!rows[0]) return { ok: false, error: "Student not found." };
    return { ok: true };
  } catch {
    return { ok: false, error: "Not deleted. Please try again." };
  }
}
