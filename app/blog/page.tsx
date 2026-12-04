import type { Metadata } from "next";
import { blogPosts } from "@/data/blog";
import { site } from "@/data/site";
import { BlogList } from "@/components/blog/blog-list";
import Image from "next/image";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Technology stories from across the globe, from the BizBuzz team: AI, big tech, cybersecurity and more, each sourced, with what it means for your business.",
  alternates: {
    canonical: `${site.url}/blog`,
  },
};

/* Re-check hourly so a featured tile expires on time without a redeploy. */
export const revalidate = 3600;

export default function BlogPage() {
  const sorted = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const today = new Date().toISOString().slice(0, 10);
  const featured = sorted.find((p) => p.featuredUntil && p.featuredUntil >= today);
  const rest = featured ? sorted.filter((p) => p.slug !== featured.slug) : sorted;

  return (
    <section className="blog-cyan py-20 md:py-36">
      <BreadcrumbSchema items={[{ name: "Blog", path: "/blog" }]} />
      <div className="shell">
        <div className="relative isolate overflow-hidden rounded-3xl border border-line p-6 sm:p-10 md:flex md:min-h-[26rem] md:items-center md:p-14">
          <Image
            src="/images/banners/blog-banner-mobile.jpg"
            alt="A team of four creatives sharing ideas around a laptop in a night-lit studio"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover md:hidden"
          />
          <Image
            src="/images/banners/blog-banner.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1280px) 1240px, 100vw"
            className="-z-20 hidden object-cover md:block"
            style={{ objectPosition: "100% 50%" }}
          />
          {/* Dark fade on the left edge only, so the photo on the right stays untinted */}
          <div
            className="absolute inset-y-0 left-0 -z-10 hidden w-[48%] bg-gradient-to-r from-[#060c1a]/90 via-[#060c1a]/55 to-transparent md:block"
            aria-hidden
          />
          <div className="hero-seq relative max-md:rounded-2xl max-md:bg-[#060c1a]/65 max-md:p-4 md:max-w-[44%]">
            <p className="section-label">Blog</p>
            <h1 className="mt-7 font-display text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-paper sm:text-4xl md:text-5xl">
              Technology stories from across the globe
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
              The stories shaping technology, each one sourced, with what it means for your business.
            </p>
          </div>
        </div>

        <div className="mt-14 md:mt-20"><BlogList posts={rest} featured={featured} /></div>
      </div>
    </section>
  );
}