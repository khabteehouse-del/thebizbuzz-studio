/*
  Opening screen for the home page. Pure CSS, no script, no animation
  library: it paints with the first frame, plays for about 1.3 seconds, then
  fades itself out and stops catching clicks (see .bb-open in globals.css).
  The page underneath keeps loading the whole time, so it never delays the
  site. The logo is a 30 KB WebP made for this screen, preloaded by the
  browser as soon as the HTML arrives. Skipped for visitors who asked for
  reduced motion. Hidden from screen readers.
*/
export function OpeningScreen() {
  return (
    <div className="bb-open" aria-hidden="true">
      <div className="bb-open-glow" />
      <div className="bb-open-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo/logo-load.webp" alt="" width={640} height={170} fetchPriority="high" decoding="async" />
        <span className="bb-open-sweep" />
        <span className="bb-open-line" />
      </div>
    </div>
  );
}
