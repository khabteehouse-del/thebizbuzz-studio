import type { Metadata } from "next";
import { Services } from "@/components/sections/services";
import { PhotoBanner } from "@/components/shared/photo-banner";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Everything BizBuzz offers: local search and Google Business Profile, websites, design, social media, AI solutions and the Mizar voice assistant.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="blog-cyan relative pt-32 md:pt-48">
      <BreadcrumbSchema items={[{ name: "Services", path: "/services" }]} />
      <div className="shell relative z-10 pb-14 md:pb-20">
        <PhotoBanner
          src="/images/banners/services-banner.jpg"
          mobileSrc="/images/banners/services-banner-mobile.jpg"
          alt="Three confident professionals in a dark modern hall with glowing light ribbons"
          label="Services"
          title="Everything we build for you"
          text="Local search, websites, design, social media and AI solutions. Point at a tile for the detail, or open it for the full page."
        />
      </div>
      <Services />
    </div>
  );
}
