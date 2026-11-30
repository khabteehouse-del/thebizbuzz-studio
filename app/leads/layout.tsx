import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BizBuzz Lead Finder | Private preview",
  description: "Private preview of the BizBuzz AI lead finder.",
  robots: { index: false, follow: false, nocache: true },
};

export default function LeadsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="min-h-screen bg-ink text-paper">{children}</div>;
}
