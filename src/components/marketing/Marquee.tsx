const ITEMS = [
  "Monthly bookkeeping",
  "Bank & card reconciliation",
  "Monthly financials",
  "Catch-up bookkeeping",
  "Invoicing",
  "CPA-ready books",
];

const Run = ({ hidden }: { hidden?: boolean }) => (
  <div className="flex shrink-0" aria-hidden={hidden || undefined}>
    {[0, 1].flatMap((n) =>
      ITEMS.map((item) => (
        <span key={`${n}-${item}`}>{item}</span>
      )),
    )}
  </div>
);

/** Slow infinite ticker; pauses on hover and stands still for reduced motion (see index.css). */
export const Marquee = () => (
  <div className="marquee" data-testid="hero-marquee">
    <div className="marquee-track">
      <Run />
      <Run hidden />
    </div>
  </div>
);

export default Marquee;
