import Image from "next/image";
import type { ReactNode } from "react";

/*
  Page banner with a clean photo (no tint, sweep or specks) and a dark fade on
  the left edge only, so the heading stays readable and the picture stays
  vivid. Without a picture it shows a drawn navy-to-cyan banner, so a page can
  go live before its photo is ready: add src later.
*/
export function PhotoBanner({
  label,
  title,
  text,
  src,
  alt = "",
  position = "100% 50%",
  priority = true,
  heading = "h1",
  children,
}: {
  label: string;
  title: string;
  text: string;
  src?: string;
  alt?: string;
  position?: string;
  priority?: boolean;
  /* h2 when the banner sits inside a page that already has its own h1 */
  heading?: "h1" | "h2";
  children?: ReactNode;
}) {
  const Heading = heading;
  return (
    <div className="relative isolate overflow-hidden rounded-3xl border border-line md:flex md:min-h-[26rem] md:items-center md:p-14">
      {src ? (
        <>
          {/* Phone: the whole wide picture (every person in it), text beneath */}
          <div className="relative aspect-[3/1] w-full md:hidden">
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <Image
            src={src}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1280px) 1240px, 100vw"
            className="-z-20 hidden object-cover md:block"
            style={{ objectPosition: position }}
          />
          <div
            className="absolute inset-y-0 left-0 -z-10 hidden w-[42%] bg-gradient-to-r from-[#060c1a]/90 via-[#060c1a]/50 to-transparent md:block"
            aria-hidden
          />
        </>
      ) : (
        <div
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_40%,rgba(31,195,255,0.28),transparent_60%),linear-gradient(135deg,#0a0e1a_0%,#0b2236_55%,#0e4a63_100%)]"
          aria-hidden
        />
      )}
      <div
        className={`hero-seq relative p-6 sm:p-10 md:p-0 ${src ? "md:max-w-[34%]" : "md:max-w-xl"}`}
      >
        <p className="section-label">{label}</p>
        <Heading className="mt-7 font-display text-3xl font-medium leading-[1.08] tracking-[-0.035em] text-paper sm:text-4xl md:text-5xl">
          {title}
        </Heading>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">{text}</p>
        {children}
      </div>
    </div>
  );
}
