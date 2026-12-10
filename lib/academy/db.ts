
/*
  Server-only access to the academy_students table in the website's own
  Supabase project. Uses the service key, which never reaches the browser.
  The table has row level security on and no public policies, so nothing
  else can read it.
*/

function conf() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) throw new Error("Database is not configured");
  return { base: `${url.replace(/\/+$/, "")}/rest/v1/academy_students`, key };
}

export async function db(
  method: "GET" | "POST" | "PATCH" | "DELETE",
  query: string,
  body?: unknown,
  returning = true,
) {
  const { base, key } = conf();
  const res = await fetch(`${base}${query}`, {
    method,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: returning ? "return=representation" : "return=minimal",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error("[academy] db", method, res.status, detail.slice(0, 300));
    throw new Error(`Database error ${res.status}`);
  }
  return returning ? res.json() : null;
}
