import { createHmac, timingSafeEqual, createHash } from "node:crypto";
import { cookies } from "next/headers";

/*
  Team admin gate. Its own passcode, set as TEAM_ADMIN_PASSCODE in Vercel
  (at least 8 characters). A correct passcode sets a signed, httpOnly
  cookie for 7 days. Separate from the Academy console passcode.
*/

export const COOKIE = "team_admin";
const DAYS = 7;

function secret() {
  return process.env.TEAM_ADMIN_PASSCODE ?? "";
}

function sign(exp: string) {
  return createHmac("sha256", secret()).update(`team|${exp}`).digest("hex");
}

export function passcodeOk(input: string) {
  const s = secret();
  if (!s || s.length < 8) return false;
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(s).digest();
  return timingSafeEqual(a, b);
}

export function makeToken() {
  const exp = String(Date.now() + DAYS * 86400000);
  return `${exp}.${sign(exp)}`;
}

export const cookieMaxAge = DAYS * 86400;

export async function isTeamAdmin() {
  if (!secret()) return false;
  const jar = await cookies();
  const v = jar.get(COOKIE)?.value;
  if (!v) return false;
  const [exp, sig] = v.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const good = sign(exp);
  if (good.length !== sig.length) return false;
  return timingSafeEqual(Buffer.from(good), Buffer.from(sig));
}
