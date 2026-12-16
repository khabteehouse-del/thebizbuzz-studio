const crew = [
  { n: "Marcus Reyes", role: "Lead Detailer", line: "Runs every job start to finish.", img: "crew-1" },
  { n: "Sofia Reyes", role: "Paint Correction", line: "Polishes out swirls panel by panel.", img: "crew-2" },
  { n: "Elena Reyes", role: "Ceramic Coating", line: "Seals the shine for years.", img: "crew-3" },
  { n: "Diego Cruz", role: "Wheels and Interior", line: "Brake dust gone. Cabins spotless.", img: "crew-4" },
];

export function GwCrew() {
  return (
    <section className="gw-section gw-crew" id="crew">
      <div className="gw-wrap">
        <p className="gw-tag gw-reveal">
          <i>08</i> Meet the crew
        </p>
        <h2 className="gw-title gw-reveal">
          The team that <em>comes to you.</em>
        </h2>
        <div className="gw-crew-hero gw-reveal" data-gw-zoom>
          <img src="/images/glossworks/crew-group.webp" alt="The GLOSSWORKS crew in front of the van" loading="lazy" decoding="async" />
          <i className="gw-crew-sheen" aria-hidden />
        </div>
        <ul className="gw-crew-row">
          {crew.map((c, i) => (
            <li key={c.n} className="gw-crew-card gw-reveal" style={{ "--i": i } as React.CSSProperties}>
              <div className="gw-crew-ph" data-gw-zoom>
                <img src={`/images/glossworks/${c.img}.webp`} alt={`${c.n}, ${c.role}`} loading="lazy" decoding="async" />
              </div>
              <div className="gw-crew-tx">
                <b>{c.n}</b>
                <span>{c.role}</span>
                <small>{c.line}</small>
              </div>
            </li>
          ))}
        </ul>
        <p className="gw-sample gw-reveal">Sample crew created for this design demo.</p>
      </div>
    </section>
  );
}
