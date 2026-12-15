"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { VoyagerTileArt } from "@/components/sections/voyager-tile-art";

/*
  Selected work as one compact HUD console.

  Left rail: two categories (Client work, Own products) and small
  thumbnails. Pressing a thumbnail opens that project in the stage on the
  right, inline, no popup. On phones the rail becomes a category switch and
  a swipeable thumbnail strip above the stage.

  Every project's text stays in the page (inactive stages are only hidden),
  so nothing is lost to search. The home page shows only the lead three of
  each category; "See all" goes to /work. Demo sites are not here, they have
  their own home section and the /demos page.
  Styles: .wc-* at the end of app/globals.css.
*/

type Item = {
  id: string;
  name: string;
  category: string;
  tag: string;
  badges: string[];
  paragraphs: string[];
  stack: string[];
  stats: { label: string; value: string }[];
  image: string | null;
  fit: string;
  voyager: boolean;
  href: string | null;
  cta: string;
  repo: string | null;
};

function fromProject(p: Project): Item {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    tag: p.kind === "client" ? "Client work" : "Own product",
    badges: [p.isNew ? "New" : "", p.featured ? "Featured" : ""].filter(Boolean),
    paragraphs: [p.problem, p.solution],
    stack: p.stack,
    stats: p.stats,
    image: p.image,
    fit:
      p.imageFit === "contain"
        ? "object-contain p-3"
        : p.imageFit === "fill-top"
          ? "object-cover object-[50%_30%]"
          : "object-cover object-top",
    voyager: p.id === "voyager",
    href: p.live,
    cta: "View live",
    repo: p.repo,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export function WorkConsole({
  client,
  product,
  totalClient,
  totalProduct,
}: {
  client: Project[];
  product: Project[];
  totalClient: number;
  totalProduct: number;
}) {
  const clientItems = client.map(fromProject);
  const productItems = product.map(fromProject);

  const [cat, setCat] = useState<"client" | "product">("client");
  const [clientId, setClientId] = useState(clientItems[0]?.id ?? "");
  const [productId, setProductId] = useState(productItems[0]?.id ?? "");
  const thumbRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const list = cat === "client" ? clientItems : productItems;
  const activeId = cat === "client" ? clientId : productId;
  const setActive = cat === "client" ? setClientId : setProductId;
  const activeIndex = Math.max(0, list.findIndex((i) => i.id === activeId));

  const onRailKey = (e: KeyboardEvent<HTMLUListElement>) => {
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? Math.min(list.length - 1, activeIndex + 1)
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? Math.max(0, activeIndex - 1)
          : -1;
    if (next < 0 || next === activeIndex) return;
    e.preventDefault();
    const id = list[next].id;
    setActive(id);
    thumbRefs.current[id]?.focus();
  };

  const catButton = (key: "client" | "product", label: string, count: number, n: string) => (
    <button
      type="button"
      role="tab"
      aria-selected={cat === key}
      onClick={() => setCat(key)}
      className="wc-cat"
      data-on={cat === key ? "true" : "false"}
    >
      <span className="wc-cat-n">{n}</span>
      <span className="wc-cat-t">{label}</span>
      <span className="wc-cat-c">{pad(count)}</span>
    </button>
  );

  return (
    <div className="wc-frame">
      <span className="wc-c wc-c-tl" aria-hidden="true" />
      <span className="wc-c wc-c-tr" aria-hidden="true" />
      <span className="wc-c wc-c-bl" aria-hidden="true" />
      <span className="wc-c wc-c-br" aria-hidden="true" />

      <div className="wc-bar">
        <span className="wc-bar-l">
          <span className="wc-dot" aria-hidden="true" />
          BizBuzz // Work index
        </span>
        <span className="wc-bar-r">
          <span className="wc-count">
            {pad(activeIndex + 1)} / {pad(list.length)}
          </span>
          <Link href="/work" className="wc-all">
            All work
          </Link>
        </span>
      </div>

      <div className="wc-body">
        <nav className="wc-rail" aria-label="Work navigation">
          <div role="tablist" aria-label="Work category" className="wc-cats">
            {catButton("client", "Client work", totalClient, "01")}
            {catButton("product", "Own products", totalProduct, "02")}
          </div>

          <ul className="wc-thumbs" onKeyDown={onRailKey} aria-label="Projects">
            {list.map((it, i) => (
              <li key={it.id}>
                <button
                  type="button"
                  ref={(el) => {
                    thumbRefs.current[it.id] = el;
                  }}
                  onClick={() => setActive(it.id)}
                  aria-pressed={it.id === activeId}
                  className="wc-th"
                  data-on={it.id === activeId ? "true" : "false"}
                >
                  <span className="wc-th-img">
                    {it.image ? (
                      <Image
                        src={it.image}
                        alt=""
                        fill
                        unoptimized
                        sizes="64px"
                        className="object-cover object-top"
                      />
                    ) : null}
                  </span>
                  <span className="wc-th-txt">
                    <span className="wc-th-i">{pad(i + 1)}</span>
                    <span className="wc-th-n">{it.name}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <Link href="/work" className="wc-more">
            See all {cat === "client" ? totalClient : totalProduct} {cat === "client" ? "client projects" : "products"}
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </nav>

        <div className="wc-stage">
          {[...clientItems, ...productItems].map((it) => {
            const on = it.id === activeId;
            return (
              <article key={it.id} hidden={!on} className="wc-panel" aria-label={it.name}>
                <div className="wc-shot" data-art={it.voyager ? "voyager" : undefined}>
                  {on && it.voyager ? (
                    <VoyagerTileArt />
                  ) : it.image ? (
                    <Image
                      src={it.image}
                      alt={`${it.name} preview`}
                      fill
                      unoptimized
                      sizes="(min-width: 1024px) 520px, 92vw"
                      className={it.fit}
                    />
                  ) : null}
                  <span className="wc-shot-tag">{it.tag}</span>
                  <span className="wc-sweep" aria-hidden="true" />
                </div>

                <div className="wc-read">
                  <div className="wc-main">
                    <p className="section-label wc-in" style={{ "--i": 0 } as CSSProperties}>
                      {it.category}
                    </p>
                    <h3 className="wc-name wc-in" style={{ "--i": 1 } as CSSProperties}>
                      {it.name}
                      {it.badges.map((b) => (
                        <span key={b} className="wc-badge">
                          {b}
                        </span>
                      ))}
                    </h3>
                    {it.paragraphs.map((t, n) => (
                      <p key={n} className="wc-p wc-in" style={{ "--i": 2 + n } as CSSProperties}>
                        {t}
                      </p>
                    ))}
                  </div>

                  <div className="wc-side">
                    <ul className="wc-chips wc-in" style={{ "--i": 4 } as CSSProperties}>
                      {it.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>

                    {it.stats.length > 0 && (
                      <dl className="wc-stats wc-in" style={{ "--i": 5 } as CSSProperties}>
                        {it.stats.map((s) => (
                          <div key={s.label}>
                            <dt>{s.label}</dt>
                            <dd>{s.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    <div className="wc-actions wc-in" style={{ "--i": 6 } as CSSProperties}>
                      {it.href && (
                        <a href={it.href} target="_blank" rel="noopener noreferrer" className="wc-btn">
                          {it.cta}
                          <span aria-hidden="true">&rarr;</span>
                        </a>
                      )}
                      {it.repo && (
                        <a href={it.repo} target="_blank" rel="noopener noreferrer" className="wc-src">
                          Source code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
