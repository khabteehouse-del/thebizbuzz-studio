import type { Metadata } from "next";
import { blogPosts } from "@/data/blog";
import { site } from "@/data/site";
import { BlogList } from "@/components/blog/blog-list";
import { PhotoBanner } from "@/components/shared/photo-banner";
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
        <PhotoBanner
          label="Blog"
          title="Technology stories from across the globe"
          text="The stories shaping technology, each one sourced, with what it means for your business."
          src="/images/banners/blog-banner.jpg"
          alt="A team of four creatives sharing ideas around a laptop in a night-lit studio"
        />

        <div className="mt-14 md:mt-20"><BlogList posts={rest} featured={featured} /></div>
      </div>
    </section>
  );
}