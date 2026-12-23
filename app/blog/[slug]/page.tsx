import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blog";
import { site } from "@/data/site";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `${site.url}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      url: `${site.url}/blog/${post.slug}`,
      images: post.image ? [`${site.url}${post.image}`] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    image: post.image ? `${site.url}${post.image}` : undefined,
    author: {
      "@type": "Organization",
      name: "BizBuzz",
    },
    publisher: {
      "@type": "Organization",
      name: "The Biz Buzz",
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/images/logo/logo.png`,
      },
    },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <article className="blog-cyan py-20 md:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BreadcrumbSchema
        items={[
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />

      <div className="shell max-w-3xl">
        <Link
          href="/blog"
          className="text-sm text-muted transition-colors duration-200 hover:text-paper"
        >
          Back to blog
        </Link>

        <div className="mt-8 flex items-center gap-3 text-xs text-muted">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>

        <h1 className="mt-5 font-display text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-paper sm:text-4xl md:text-5xl">
          {post.title}
        </h1>

        <div className="mt-6 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-sm border border-line px-3 py-1.5 text-xs text-paper/60"
            >
              {tag}
            </span>
          ))}
        </div>

        {post.image && (
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-xl border border-accent/40 md:left-1/2 md:w-[min(1200px,calc(100vw-4rem))] md:-translate-x-1/2">
            <>
              <Image
                src={post.image}
                alt={post.title}
                fill
                unoptimized
                sizes="(min-width: 1264px) 1200px, (min-width: 768px) 92vw, 92vw"
                className="object-cover"
                priority
              />
              {post.heroMotion && (
<>
<Image
                src={post.heroMotion}
                alt=""
                fill
                unoptimized
                sizes="(min-width: 1264px) 1200px, (min-width: 768px) 92vw, 92vw"
                className="hidden object-cover md:block"
              />
<Image
                src={post.heroThumb ?? post.heroMotion}
                alt=""
                fill
                unoptimized
                sizes="(min-width: 1264px) 1200px, (min-width: 768px) 92vw, 92vw"
                className="object-cover md:hidden"
              />
</>
)}
            </>
          </div>
        )}

        <div className="mt-12 space-y-6">
          {post.body.map((paragraph, i) => (
            <p key={i} className="text-base leading-relaxed text-paper/75">
              {paragraph}
            </p>
          ))}
        </div>

        {post.sources && post.sources.length > 0 && (
          <p className="mt-10 border-t border-line pt-6 text-sm leading-relaxed text-paper/55">
            <span className="text-paper/75">Sources: </span>
            {post.sources.map((src, i) => (
              <span key={src.url}>
                {i > 0 && ", "}
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-paper/30 underline-offset-4 transition-colors hover:text-paper"
                >
                  {src.label}
                </a>
              </span>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}