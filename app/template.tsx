/* Soft fade between pages. Opacity only, so fixed and sticky parts of a page
   (headers, pinned scrollers) are never moved while it plays. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
