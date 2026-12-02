import type { Metadata } from "next";
import { Team } from "@/components/sections/team";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";

export const metadata: Metadata = {
  title: "Our team",
  description:
    "The small team behind BizBuzz: partners who each run their own side of the work, and the specialists we bring in for the parts that need them.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Team", path: "/team" }]} />
      <Team page />
    </>
  );
}
