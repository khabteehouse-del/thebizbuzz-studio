import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { ScholarArt } from "@/components/shared/scholar-art";

/*
  A slim "latest posts" strip. Kept short on purpose: one row of three
  compact cards (small thumbnail, date, two-line title) so it adds very
  little page length. It reads the newest posts from the blog data, so a
  new post shows up here with no edit to the homepage.
*/
export function BlogStrip() {
  const sorted = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const today = new Date().toISOString().slice(0, 10);
  const featured = sorted.find((p) => p.featuredUntil && p.featuredUntil >= today);
  const latest = sorted.filter((p) => p.slug !== featured?.slug).slice(0, 5);
  /* The newest post gets a flashing NEW badge and glow for 3 days after its date. */
  const newSlug =
    latest[0] && Date.now() - new Date(latest[0].date).getTime() < 4 * 86400000
      ? latest[0].slug
      : null;

  return (
    <section id="blog" className="blog-cyan py-12 md:py-16">
      <div className="shell">
        <div className="flex flex-col items-center gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="flex w-full items-baseline justify-between gap-4 md:w-auto md:flex-col md:items-start md:gap-4">
            <p className="section-label">Latest from the blog</p>
            <Link
              href="/blog"
              className="text-sm text-paper/70 transition-colors duration-200 hover:text-accent-soft"
            >
              View all posts
            </Link>
          </div>
          <ScholarArt className="scholar-art h-auto w-48 shrink-0 sm:w-56 md:w-80" />
        </div>

        <div
          className={
            featured
              ? "mt-6 grid gap-4 md:grid-cols-[1fr_1.15fr] md:items-stretch md:gap-6"
              : "mt-6"
          }
        >
        {featured && (
          <Link
            href={`/blog/${featured.slug}`}
            className="featured-border group relative order-first overflow-hidden rounded-xl border border-accent/40 blog-card transition-colors duration-500 hover:border-accent/70 md:order-last"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="featured-star right-4 top-4 h-6 w-6" fill="currentColor">
              <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="featured-star s2 bottom-5 left-5 h-4 w-4" fill="currentColor">
              <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
            </svg>
            {featured.image && (
              <div className="relative aspect-[16/9] overflow-hidden">
                <>
                  <Image
                    src={featured.image}
                    alt=""
                    fill
                    unoptimized
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  {featured.heroMotion && (
                  <Image
                    src={featured.heroMotion}
                    alt=""
                    fill
                    unoptimized
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  )}
                </>
              </div>
            )}
            <div className="p-5 md:p-6">
              <span className="inline-flex rounded-sm border border-accent bg-accent/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-accent-soft">
                Featured
              </span>
              <h3 className="mt-3 font-display text-lg font-medium leading-snug tracking-[-0.02em] text-paper transition-colors duration-300 group-hover:text-accent-soft md:text-xl">
                {featured.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-paper/60">
                {featured.description}
              </p>
            </div>
          </Link>
        )}
        <div className={featured ? "grid content-between gap-3" : "grid gap-3 md:grid-cols-3 md:gap-4"}>
          {latest.map((post, i) => {
            /* The newest post sits between the featured tile and the older cards in size. */
            const lead = i === 0;
            return (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={`group relative items-center gap-4 rounded-xl border border-line blog-card transition-colors duration-300 hover:border-paper/20 ${post.slug === newSlug ? "new-post-glow" : ""} ${lead ? "p-3 md:p-4" : "p-3"} ${i >= 2 ? "hidden md:flex" : "flex"}`}
            >
              {post.slug === newSlug && (
                <span className="new-post-badge" aria-label="New post">
                  <span aria-hidden="true" className="new-post-dot" />
                  New
                </span>
              )}
              {post.image && (
                <div className={`relative shrink-0 overflow-hidden rounded-md border border-line ${lead ? "aspect-[4/3] w-32 sm:aspect-[16/10] sm:w-40 lg:w-44" : "aspect-[16/10] w-24 sm:w-28"}`}>
                  <>
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      unoptimized
                      sizes={lead ? "(min-width: 1024px) 176px, 160px" : "112px"}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                    />
                    {post.heroMotion && (
                    <Image
                      src={post.heroMotion}
                      alt=""
                      fill
                      unoptimized
                      sizes={lead ? "(min-width: 1024px) 176px, 160px" : "112px"}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                    />
                    )}
                  </>
                </div>
              )}
              <div className="min-w-0">
                <time dateTime={post.date} className="text-xs text-muted">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
                <h3 className={`mt-1 font-medium leading-snug text-paper transition-colors duration-300 group-hover:text-accent-soft ${lead ? "line-clamp-3 text-base" : "line-clamp-2 text-sm"}`}>
                  {post.title}
                </h3>
              </div>
            </Link>
            );
          })}
        </div>
        </div>
        <div className="mt-8 flex justify-center">
          <Link
            href="/blog"
            className="inline-flex w-full items-center justify-center gap-2 rounded-[3px] border border-accent-soft/60 bg-accent/10 px-6 py-3.5 text-sm font-medium text-paper transition-colors duration-200 hover:bg-accent/20 sm:w-auto"
          >
            View all posts
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
