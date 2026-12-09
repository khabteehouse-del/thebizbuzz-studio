import { createHmac, timingSafeEqual, createHash } from "node:crypto";
import { cookies } from "next/headers";

/*
  Console gate. One shared passcode, set by Faraz as ACADEMY_ADMIN_PASSCODE
  in Vercel. A correct passcode sets a signed, httpOnly cookie for 7 days.
*/

export const COOKIE = "academy_console";
const DAYS = 7;

function secret() {
  return process.env.ACADEMY_ADMIN_PASSCODE ?? "";
}

function sign(exp: string) {
  return createHmac("sha256", secret()).update(`academy|${exp}`).digest("hex");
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

export async function isAdmin() {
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
