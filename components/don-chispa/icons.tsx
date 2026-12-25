export function CallIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
      <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.400.6 3.600.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.200.2 2.400.6 3.600.1.3 0 .7-.2 1z" />
    </svg>
  );
}
export function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
      <path d="M12 3a9 9 0 0 0-7.700 13.600L3 21l4.500-1.200A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinejoin="round" />
      <path d="M8 10h8M8 13.500h5" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" />
    </svg>
  );
}
export function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
      <path d="M3 8l2-4h14l2 4M3 8h18M5 8v8h14V8" />
      <circle cx="8.500" cy="18.500" r="2" />
      <circle cx="15.500" cy="18.500" r="2" />
    </svg>
  );
}
export function Heat({ n }: { n: number }) {
  return (
    <span className="dc-heat" aria-label={n ? `Heat ${n} out of 3` : "Not spicy"}>
      {n === 0 ? "Mild" : Array.from({ length: n }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" width="17" height="17" aria-hidden>
          <path d="M15 7c4 3 2 11-11 14 6-5 5-9 6-12 1-2 3-3 5-2z" fill="#e30b1c" />
          <path d="M13 7c0-3 2-4 4-5l1 1c-1 1-2 2-1.500 4.500z" fill="#2c8a1e" />
        </svg>
      ))}
    </span>
  );
}
