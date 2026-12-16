"use client";

import { usePathname } from "next/navigation";

/*
  Small ownership line at the very end of every demo site. Visible credit plus a copyright meta tag,
  so a copied design carries our name and we have a clear basis to ask for it to be taken down.
  Pass `paths` to limit it to certain routes (the main BizBuzz site has demo and non demo pages).
*/
export function DemoCredit({ brand, paths }: { brand: string; paths?: string[] }) {
  const pathname = usePathname() || "";
  if (paths && !paths.some((p) => pathname === p || pathname.startsWith(p.endsWith("/") ? p : p + "/") || (p.endsWith("/") && pathname.startsWith(p)))) {
    return null;
  }
  const line = `Concept design by ${brand}. © 2026 ${brand}. All rights reserved. This sample site and its images may not be copied or reused.`;
  return (
    <>
      <meta name="copyright" content={`© 2026 ${brand}. All rights reserved.`} />
      <p className="bb-credit" data-concept-design={brand}>
        {line}
      </p>
      <style>{`.bb-credit{margin:0;padding:18px 20px 22px;text-align:center;font:500 11px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;letter-spacing:.04em;color:#8d96a8;background:#0a0c11;border-top:1px solid rgba(255,255,255,.08)}@media(max-width:768px){.bb-credit{padding-bottom:96px}}`}</style>
    </>
  );
}
