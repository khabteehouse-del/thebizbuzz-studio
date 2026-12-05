"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Eye, Play } from "lucide-react";
import type { Service } from "@/data/services";
import { localServices, studioServices } from "@/data/services";
import { Reveal } from "@/components/shared/reveal";
import { LineReveal } from "@/components/shared/line-reveal";
import { Orbs } from "@/components/shared/orbs";
import { MizarLogo } from "@/components/shared/mizar-logo";
import dynamic from "next/dynamic";

/* The two players load only when a visitor first opens one, so they stay out of the first page load. */
const VideoModal = dynamic(
  () => import("@/components/shared/video-modal").then((m) => m.VideoModal),
  { ssr: false }
);
const PreviewModal = dynamic(
  () => import("@/components/shared/preview-modal").then((m) => m.PreviewModal),
  { ssr: false }
);
import { PoweredStars } from "@/components/shared/review-card";
import { ServicesDial } from "@/components/shared/services-dial";
import { TileArt } from "@/components/shared/tile-art";
import { servicePageSlug } from "@/data/service-pages";

function Tile({
  service,
  index,
  half,
}: {
  service: Service;
  index: number;
  /* True for the last two tiles of a group: each takes half a row, so the
     final row has no gap. */
  half?: boolean;
}) {
  /* Touch devices have no hover, so a tap flips the tile. On devices that
     hover, the flip follows the pointer and a click does nothing extra.
     Nothing flips by itself on touch: a tile used to flip when it rested under
     the middle of the screen, but that was too easy to miss or trigger by
     accident. A pulsing hand and "Tap to flip" on the front now invite the tap.
     The cue stays on every tile and shows again when a tile flips back. */
  const [flipped, setFlipped] = useState(false);
  const [playerOpen, setPlayerOpen] = useState(false);
  const [playerLoaded, setPlayerLoaded] = useState(false);
  const tileRef = useRef<HTMLDivElement>(null);
  const gallery = service.gallery;
  const link = service.link;
  /* A tile back can be a full picture: the design gallery, or a product shot. */
  const art = gallery
    ? { image: gallery.image, alt: gallery.alt, width: gallery.width, height: gallery.height, fit: "cover" as const, background: "#12030a", position: undefined, bullets: undefined }
    : service.backImage;
  const artCta = gallery?.cta ?? link?.cta;

  const toggle = () => {
    if (window.matchMedia("(hover: hover)").matches) return;
    setFlipped((v) => !v);
  };

  /* A tile with a gallery or a link is a real link. On a device that hovers, a click
     goes straight to the page. On touch, a tap on a tile that has not
     flipped yet flips it first, and the next tap goes in. */
  const onLinkClick = (event: React.MouseEvent) => {
    if (window.matchMedia("(hover: hover)").matches) return;
    if (!flipped) {
      event.preventDefault();
      setFlipped(true);
    }
  };

  const tileClass = `group block h-[17rem] w-full rounded-2xl text-left focus-visible:outline-none ${
    half ? "[perspective:2000px]" : "[perspective:1400px]"
  }`;

  const glow = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-[70px]"
      style={{
        background: `radial-gradient(circle, ${service.mark} 0%, transparent 70%)`,
        opacity: 0.16,
      }}
    />
  );

  const faces = (
    <span className="pointer-events-none relative block h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus-visible:[transform:rotateY(180deg)] group-data-[flipped=true]:[transform:rotateY(180deg)] motion-reduce:[transform:none]! motion-reduce:transition-none">
      {/* Front */}
      <span
        className="absolute inset-0 flex overflow-hidden rounded-2xl p-7 [backface-visibility:hidden] motion-reduce:transition-opacity motion-reduce:group-hover:opacity-0 motion-reduce:group-focus-visible:opacity-0 motion-reduce:group-data-[flipped=true]:opacity-0 md:p-8"
        style={{ backgroundColor: service.tint }}
      >
        {glow}
        <span className="relative flex w-full flex-col">
          <span className="flex items-center justify-between gap-4">
            <span
              className="svc-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] border"
              style={
                {
                  borderColor: `${service.mark}55`,
                  color: service.mark,
                  "--mark": service.mark,
                  "--i": index,
                } as React.CSSProperties
              }
            >
              <service.icon size={18} strokeWidth={1.6} />
            </span>
            <span className="flex shrink-0 items-center gap-3">
              {service.badge && (
                <span
                  className="rounded-full border px-2.5 py-0.5 font-display text-[10px] uppercase tracking-[0.14em]"
                  style={{
                    color: service.mark,
                    borderColor: `${service.mark}66`,
                  }}
                >
                  {service.badge}
                </span>
              )}
              <span
                className="font-display text-xs"
                style={{ color: service.mark, opacity: 0.75 }}
              >
                0{index + 1}
              </span>
            </span>
          </span>
          {service.logo ? (
            <span className="mt-2 flex min-h-0 flex-1 items-center">
              {service.logo.animated ? (
                <MizarLogo className="h-auto w-[60%] max-w-[13.5rem]" />
              ) : (
                <Image
                  src={service.logo.src}
                  alt={service.logo.alt}
                  width={service.logo.width}
                  height={service.logo.height}
                  sizes="(min-width: 1024px) 24vw, 70vw"
                  className="h-auto w-[60%] max-w-[13.5rem]"
                />
              )}
            </span>
          ) : (
            <>
              <span className="mt-5 block font-display text-xl font-medium tracking-[-0.02em] text-paper md:text-2xl">
                {service.title}
              </span>
              <span
                aria-hidden="true"
                className="mt-4 block h-px w-10"
                style={{ backgroundColor: service.mark, opacity: 0.6 }}
              />
            </>
          )}
          <span
            className={`block text-paper/65 ${service.logo ? "mt-2 line-clamp-3 text-[13px] leading-snug" : "mt-4 line-clamp-4 text-sm leading-relaxed"}`}
          >
            {service.summary}
          </span>
          <span className="mt-auto flex items-end justify-between gap-3 pt-4">
            <span
              className="font-display text-[11px] uppercase tracking-[0.18em]"
              style={{ color: service.mark }}
            >
              {gallery
                ? "See our work +"
                : link
                  ? "What it does +"
                  : "What is included +"}
            </span>
            {/* Touch screens only (see .tile-cue in globals.css). */}
            <span
              aria-hidden="true"
              className="tile-cue"
              style={{ "--cue": service.mark } as React.CSSProperties}
            >
              <svg
                className="tile-cue-hand"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 14a8 8 0 0 1-8 8" />
                <path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
                <path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1" />
                <path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10" />
                <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
              </svg>
              Tap to flip
            </span>
          </span>
        </span>
      </span>

      {/* Back */}
      {art ? (
        <span
          className="absolute inset-0 overflow-hidden rounded-2xl border [backface-visibility:hidden] [transform:rotateY(180deg)] motion-reduce:opacity-0 motion-reduce:transition-opacity motion-reduce:[transform:none] motion-reduce:group-hover:opacity-100 motion-reduce:group-focus-visible:opacity-100 motion-reduce:group-data-[flipped=true]:opacity-100"
          style={{
            backgroundColor: art.background ?? "#12030a",
            borderColor: `${service.mark}66`,
          }}
        >
          <Image
            src={art.image}
            alt={art.alt}
            width={art.width}
            height={art.height}
            sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw"
            className={`h-full w-full ${art.fit === "contain" ? "object-contain" : "object-cover"}`}
            style={art.position ? { objectPosition: art.position } : undefined}
          />
          {art.bullets && (
            <>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[62%]"
                style={{
                  background: `linear-gradient(180deg, ${art.background ?? "#090f1e"} 0%, ${art.background ?? "#090f1e"}f2 38%, transparent 100%)`,
                }}
              />
              <span className="absolute inset-x-5 top-5 block space-y-2">
                {art.bullets.map((item) => (
                  <span
                    key={item}
                    className="flex items-start gap-3 text-[13px] leading-snug text-paper/90"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.6em] h-px w-3 shrink-0"
                      style={{ backgroundColor: service.mark }}
                    />
                    {item}
                  </span>
                ))}
              </span>
            </>
          )}
          <span
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(18,3,10,0) 50%, rgba(18,3,10,0.88) 100%)",
            }}
          />
          <span
            className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 overflow-hidden rounded-xl border px-4 py-3"
            style={
              gallery
                ? {
                    backgroundColor: "rgba(18,3,10,0.82)",
                    borderColor: "rgba(255,196,204,0.22)",
                  }
                : {
                    /* A solid dark base under the tint. No blur here: backdrop filters
                       make a flipped face show through its own back. */
                    backgroundColor: "rgba(9,15,30,0.92)",
                    backgroundImage: `linear-gradient(${service.mark}38, ${service.mark}38)`,
                    borderColor: `${service.mark}99`,
                  }
            }
          >
            <span
              aria-hidden="true"
              className="cta-sweep"
              style={
                gallery
                  ? undefined
                  : ({ "--sweep": `${service.mark}4d` } as React.CSSProperties)
              }
            />
            <span className="font-display relative text-sm font-medium text-paper">
              {artCta}
            </span>
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className={gallery ? "cta-nudge relative" : "relative"}
              style={{ color: gallery ? "#ff7a8a" : service.mark }}
            />
          </span>
        </span>
      ) : (
        <span
          className="@container absolute inset-0 flex overflow-hidden rounded-2xl border p-7 [backface-visibility:hidden] [transform:rotateY(180deg)] motion-reduce:opacity-0 motion-reduce:transition-opacity motion-reduce:[transform:none] motion-reduce:group-hover:opacity-100 motion-reduce:group-focus-visible:opacity-100 motion-reduce:group-data-[flipped=true]:opacity-100 md:p-8"
          style={{
            backgroundColor: service.tintHover,
            borderColor: `${service.mark}66`,
          }}
        >
          {glow}
          {service.backArt && (
            <TileArt
              id={service.backArt}
              color={service.mark}
              className={`pointer-events-none absolute ${
                service.samples || service.review || service.previews
                  ? /* Beside the list: right side, level with the text, clear of the samples strip. */
                    `right-5 top-[3.4rem] w-[40%] opacity-30 @[22rem]:opacity-100 md:right-7 ${
                      service.review
                        ? "bottom-[7.45rem] md:bottom-[7.75rem]"
                        : "bottom-[5.25rem] md:bottom-[5.5rem]"
                    } [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_22%)] [mask-image:linear-gradient(to_right,transparent_0%,black_22%)]`
                  : "inset-x-0 bottom-0 h-[41%] w-full [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_18%)] [mask-image:linear-gradient(to_bottom,transparent_0%,black_18%)]"
              }`}
            />
          )}
          <span className="relative flex w-full flex-col">
            <span
              className="font-display text-sm font-medium"
              style={{ color: service.mark }}
            >
              {service.title}
            </span>
            {/* A tile with a drawn picture gets a slightly tighter list, so the picture has room. */}
            <span
              className={`block ${service.backArt ? (service.review ? "mt-3 space-y-1.5" : "mt-3 space-y-2") : "mt-4 space-y-2.5"}`}
            >
              {service.capabilities.map((item) => (
                <span
                  key={item}
                  className={`flex items-start gap-3 text-paper/85 ${service.backArt ? "text-[13px] leading-[18px]" : "text-sm"}`}
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-px w-3 shrink-0"
                    style={{ backgroundColor: service.mark }}
                  />
                  {item}
                </span>
              ))}
            </span>
            {(service.samples || service.previews) && (
              <span
                className="relative mt-auto flex h-[2.9rem] items-center justify-between gap-3 overflow-hidden rounded-xl border px-4"
                style={{
                  borderColor: `${service.mark}88`,
                  backgroundColor: `${service.mark}26`,
                }}
              >
                <span
                  aria-hidden="true"
                  className="cta-sweep"
                  style={{ "--sweep": `${service.mark}4d` } as React.CSSProperties}
                />
                <span className="relative font-display text-sm font-medium text-paper">
                  {(service.samples ?? service.previews)!.cta}
                </span>
                {service.samples ? (
                  <Play size={16} aria-hidden="true" className="relative" style={{ color: service.mark }} />
                ) : (
                  <Eye size={16} aria-hidden="true" className="relative" style={{ color: service.mark }} />
                )}
              </span>
            )}
            {service.review && (
              <span
                className="relative -mb-2 mt-auto flex h-[5.1rem] flex-col justify-center overflow-hidden rounded-xl border px-4"
                style={{
                  borderColor: "rgba(251,191,36,0.35)",
                  backgroundColor: "rgba(251,191,36,0.08)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="cta-sweep"
                  style={{ "--sweep": "rgba(251,191,36,0.24)" } as React.CSSProperties}
                />
                <span className="relative flex items-center gap-1 whitespace-nowrap">
                  <PoweredStars starClass="text-sm" />
                  <span className="ml-1 text-sm font-medium text-paper">
                    {service.review.rating}
                  </span>
                  <span className="text-[11px] text-paper/60">
                    ({service.review.count} reviews
                    <span className="hidden @[21rem]:inline"> on Google</span>)
                  </span>
                </span>
                <span className="relative mt-1 line-clamp-2 text-xs italic leading-snug text-paper/70">
                  &ldquo;{service.review.quote}&rdquo;
                </span>
                <span className="relative mt-1 truncate text-[9px] uppercase tracking-[0.03em] text-paper/60 @[21rem]:text-[10px] @[21rem]:tracking-[0.08em]">
                  {service.review.client}
                </span>
              </span>
            )}
            {link && (
              <span
                className="relative mt-auto flex items-center justify-between gap-3 overflow-hidden rounded-xl border px-4 py-2.5"
                style={{
                  borderColor: `${service.mark}55`,
                  backgroundColor: "rgba(0,0,0,0.25)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="cta-sweep"
                  style={{ "--sweep": `${service.mark}4d` } as React.CSSProperties}
                />
                <span className="relative font-display text-sm font-medium text-paper">
                  {link.cta}
                </span>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="relative"
                  style={{ color: service.mark }}
                />
              </span>
            )}
          </span>
        </span>
      )}
    </span>
  );

  return (
    <div className={half ? "lg:col-span-3" : "lg:col-span-2"}>
      {/* The wrapper is a hover group too, so a link laid over the tile
            (the Mizar strip) does not end the hover and flip the tile back. */}
      <div
        ref={tileRef}
        data-flipped={flipped}
        className="group group/tile"
      >
        {/* The hover layers below are positioned against the tile only, so the
            Learn more link under it cannot push them out of line with the buttons. */}
        <div className="relative">
        {gallery ? (
          <Link
            href={gallery.href}
            onClick={onLinkClick}
            data-flipped={flipped}
            aria-label={`${service.title}. Opens the brand page and design gallery.`}
            className={tileClass}
          >
            {faces}
          </Link>
        ) : (
          <button
            type="button"
            onClick={toggle}
            aria-pressed={flipped}
            aria-label={`${service.title}. Shows what is included.`}
            data-flipped={flipped}
            className={tileClass}
          >
            {faces}
          </button>
        )}

        {/* Only the strip on the back opens the player, so the rest of the tile just flips. */}
        {service.samples && (
          <>
            <button
              type="button"
              onClick={() => {
                setPlayerLoaded(true);
                setPlayerOpen(true);
              }}
              aria-label={`${service.samples.cta}: play ${service.title} videos`}
              className={`absolute z-10 h-[2.9rem] cursor-pointer rounded-xl border border-transparent transition-[visibility,background-color,box-shadow] [transition-duration:0s,200ms,200ms] hover:bg-[#e085d9]/20 hover:shadow-[0_0_26px_-2px_#e085d9] focus-visible:outline focus-visible:outline-2 ${
                flipped
                  ? "visible [transition-delay:700ms,0s,0s]"
                  : "invisible group-hover/tile:visible group-hover/tile:[transition-delay:700ms,0s,0s]"
              } inset-x-7 bottom-7 md:inset-x-8 md:bottom-8`}
            />
            {playerLoaded && (
            <VideoModal
              open={playerOpen}
              onClose={() => setPlayerOpen(false)}
              videos={service.samples.videos}
              heading={service.samples.heading}
              accent="#7cc4ff"
            />
            )}
          </>
        )}
        {service.previews && (
          <>
            <button
              type="button"
              onClick={() => {
                setPlayerLoaded(true);
                setPlayerOpen(true);
              }}
              aria-label={`${service.previews.cta}: ${service.title}`}
              style={{ "--c": service.mark } as React.CSSProperties}
              className={`absolute z-10 h-[2.9rem] cursor-pointer rounded-xl border border-transparent transition-[visibility,background-color,box-shadow] [transition-duration:0s,200ms,200ms] hover:bg-[color-mix(in_srgb,var(--c)_28%,transparent)] hover:shadow-[0_0_26px_-2px_var(--c)] focus-visible:outline focus-visible:outline-2 ${
                flipped
                  ? "visible [transition-delay:700ms,0s,0s]"
                  : "invisible group-hover/tile:visible group-hover/tile:[transition-delay:700ms,0s,0s]"
              } inset-x-7 bottom-7 md:inset-x-8 md:bottom-8`}
            />
            {playerLoaded && (
            <PreviewModal
              open={playerOpen}
              onClose={() => setPlayerOpen(false)}
              previews={service.previews.items}
              heading={service.previews.heading}
              accent={service.mark}
            />
            )}
          </>
        )}
        {/* Only the strip on the back is a link, so the rest of the tile just flips. */}
        {link && (
          <a
            href={link.href}
            aria-label={`${link.cta} on WhatsApp`}
            style={{ "--c": service.mark } as React.CSSProperties}
            className={`absolute z-10 h-[2.9rem] cursor-pointer rounded-xl border border-transparent transition-[visibility,background-color,border-color,box-shadow] [transition-duration:0s,200ms,200ms,200ms] hover:border-[var(--c)] hover:bg-[color-mix(in_srgb,var(--c)_28%,transparent)] hover:shadow-[0_0_26px_-2px_var(--c)] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 ${
              art ? "inset-x-3 bottom-3" : "inset-x-7 bottom-7 md:inset-x-8 md:bottom-8"
            } ${
              flipped
                ? "visible [transition-delay:700ms,0s,0s,0s]"
                : "invisible group-hover/tile:visible group-hover/tile:[transition-delay:700ms,0s,0s,0s]"
            }`}
            {...(link.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          />
        )}
        {service.review && (
          <a
            href={service.review.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Read the Google reviews for ${service.review.client}`}
            className={`absolute z-10 h-[5.1rem] cursor-pointer rounded-xl border border-transparent transition-[visibility,background-color,box-shadow] [transition-duration:0s,200ms,200ms] hover:bg-[#fbbf24]/10 hover:shadow-[0_0_26px_-2px_#fbbf24] focus-visible:outline focus-visible:outline-2 ${
              flipped
                ? "visible [transition-delay:700ms,0s,0s]"
                : "invisible group-hover/tile:visible group-hover/tile:[transition-delay:700ms,0s,0s]"
            } inset-x-7 bottom-5 md:inset-x-8 md:bottom-6`}
          />
        )}
        </div>
        {servicePageSlug(service.id) && !gallery && (
          <div className="mt-2 flex justify-end">
            <Link
              href={`/services/${servicePageSlug(service.id)}`}
              aria-label={`Learn more about ${service.title}`}
              style={{ "--mark": service.mark } as React.CSSProperties}
              className="learn-link inline-flex items-center gap-3 py-0.5 pl-2 font-display text-[11px] font-semibold uppercase tracking-[0.18em] focus-visible:outline focus-visible:outline-2"
            >
              Learn more
              <span className="learn-dot flex h-[30px] w-[30px] items-center justify-center rounded-full">
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

/* Rows hold three tiles. A leftover of one or two tiles is widened to halves so the last row has no gap. */
const studioRemainder = studioServices.length % 3;
const halfCount = studioRemainder === 0 ? 0 : studioRemainder === 1 ? 4 : 2;

/* Phones: each track is one swipe row. Large screens: a tab picks one track, so the page is not twice as long. */
const scrollerClass =
  "relative flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 scroll-px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:snap-none md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-6";
const slotClass = "w-[82%] shrink-0 snap-center sm:w-[60%] md:contents";

/* Phone swipe row with soft glowing chevrons. They sit in the gap beside the tile you are on, centered top to bottom:
   right shows when more tiles wait, left once you have moved. Tap scrolls one tile. */
function SwipeRow({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState({ left: false, right: true, xl: 0, xr: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const slots = Array.from(el.children) as HTMLElement[];
      if (!slots.length) return;
      const half = el.clientWidth / 2;
      let k = 0;
      let best = Infinity;
      slots.forEach((c, i) => {
        const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - el.scrollLeft - half);
        if (d < best) {
          best = d;
          k = i;
        }
      });
      const c = slots[k];
      /* Where the tile will rest after the snap, so the arrows do not slide while swiping. */
      const rest = Math.min(
        Math.max(c.offsetLeft + c.offsetWidth / 2 - half, 0),
        Math.max(el.scrollWidth - el.clientWidth, 0),
      );
      setSt({
        left: el.scrollLeft > 12,
        right: el.scrollLeft + el.clientWidth < el.scrollWidth - 12,
        xl: c.offsetLeft - 8 - rest,
        xr: c.offsetLeft + c.offsetWidth + 8 - rest,
        y: c.offsetTop + c.offsetHeight / 2,
      });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const ro = new ResizeObserver(update);
    ro.observe(el);
    Array.from(el.children).forEach((c) => ro.observe(c));
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      ro.disconnect();
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const chev =
    "bb-chev absolute z-10 grid h-12 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center text-cyan-200 transition-[opacity,left,top] duration-300 md:hidden";

  return (
    <div className="relative -mx-6 mt-6 md:mx-0">
      <div ref={ref} className={scrollerClass}>
        {children}
      </div>
      <button
        type="button"
        aria-label="Previous services"
        onClick={() => go(-1)}
        tabIndex={st.left ? 0 : -1}
        style={{ left: st.xl, top: st.y }}
        className={`${chev} ${st.left ? "" : "pointer-events-none !opacity-0"}`}
      >
        <ChevronLeft className="h-8 w-8" strokeWidth={1.6} />
      </button>
      <button
        type="button"
        aria-label="Next services"
        onClick={() => go(1)}
        tabIndex={st.right ? 0 : -1}
        style={{ left: st.xr, top: st.y }}
        className={`${chev} ${st.right ? "" : "pointer-events-none !opacity-0"}`}
      >
        <ChevronRight className="h-8 w-8" strokeWidth={1.6} />
      </button>
    </div>
  );
}

export function Services() {
  const [track, setTrack] = useState<"studio" | "local">("studio");

  /* Links like /#local-services must open the right tab, then scroll to it. */
  useEffect(() => {
    const open = () => {
      const hash = window.location.hash;
      if (hash !== "#studio-services" && hash !== "#local-services") return;
      setTrack(hash === "#local-services" ? "local" : "studio");
      window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  const tab = (id: "studio" | "local", label: string, count: number) => {
    const on = track === id;
    return (
      <button
        type="button"
        onClick={() => setTrack(id)}
        aria-pressed={on}
        className={`rounded-sm border px-5 py-3 text-sm transition-colors duration-200 ${
          on
            ? "border-accent bg-accent/10 text-paper"
            : "border-line text-paper/60 hover:border-paper/30 hover:text-paper"
        }`}
      >
        {label} <span className="text-paper/40">{count}</span>
      </button>
    );
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-ocean py-20 md:py-36"
    >
      <Orbs tone="navy" intensity={1.15} />

      <div className="shell relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)]">
          <Reveal>
            <p className="section-label">What we do</p>
            <h2 className="mt-7 max-w-2xl font-display text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-paper sm:text-4xl md:text-6xl">
              <LineReveal text="Thirteen services, one team, built to ship" />
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
              Most agencies hand you off between departments. Here the people
              who build the brand talk to the people who build the system,
              because they sit in the same room.
            </p>
          </Reveal>

          {/* Small and centered on phones, full column beside the heading on large screens. */}
          <Reveal delay={0.15}>
            <ServicesDial className="mx-auto w-[16.5rem] max-w-full lg:w-full lg:translate-y-6" />
          </Reveal>
        </div>

        {/* Track tabs: large screens only */}
        <div className="mt-14 hidden gap-3 lg:flex" role="group" aria-label="Choose a service track">
          {tab("studio", "For growing brands", studioServices.length)}
          {tab("local", "For local businesses", localServices.length)}
        </div>

        {/* Studio track */}
        <div
          id="studio-services"
          className={`mt-14 scroll-mt-28 lg:mt-8 ${track === "studio" ? "" : "lg:hidden"}`}
        >
          <Reveal>
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2 border-b border-line pb-5">
              <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-paper md:text-3xl">
                For growing brands
              </h3>
              <p className="text-sm text-muted">
                Startups and companies scaling up
              </p>
            </div>
          </Reveal>

          <SwipeRow>
            {studioServices.map((service, index) => (
              <div key={service.id} className={slotClass}>
                <Tile
                  service={service}
                  index={index}
                  half={index >= studioServices.length - halfCount}
                />
              </div>
            ))}
          </SwipeRow>
          <p className="mt-1 text-center text-xs text-paper/40 md:hidden">Swipe to see all {studioServices.length}</p>
        </div>

        {/* Local track */}
        <div
          id="local-services"
          className={`mt-14 scroll-mt-28 lg:mt-8 ${track === "local" ? "" : "lg:hidden"}`}
        >
          <Reveal>
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2 border-b border-line pb-5">
              <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-paper md:text-3xl">
                For local businesses
              </h3>
              <p className="text-sm text-muted">
                Clinics, salons, restaurants, showrooms, shops
              </p>
            </div>
          </Reveal>

          <SwipeRow>
            {localServices.map((service, index) => (
              <div key={service.id} className={slotClass}>
                <Tile service={service} index={index} />
              </div>
            ))}
          </SwipeRow>
          <p className="mt-1 text-center text-xs text-paper/40 md:hidden">Swipe to see all {localServices.length}</p>
        </div>
      </div>
    </section>
  );
}
