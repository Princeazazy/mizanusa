import { motion, useInView } from "framer-motion";
import { Check, CheckCircle2 } from "lucide-react";
import { useEffect, useRef } from "react";
import { EASE_OUT_EXPO, useMotionPrefs } from "./prefs";
import { useTilt } from "./useTilt";

type SourceRow = {
  date: string;
  description: string;
  detail?: string;
  amount: string;
  positive?: boolean;
  match?: boolean;
};

type SourceDoc = {
  id: "card" | "bank" | "invoice";
  label: string;
  ref: string;
  heading: string;
  x: number;
  rot: number;
  rows: SourceRow[];
  ledger: { date: string; account: string; amount: string; match: string };
};

const DOCS: SourceDoc[] = [
  {
    id: "card",
    label: "Card statement",
    ref: "CARD 7781",
    heading: "Business card ••7781",
    x: 1,
    rot: -10,
    rows: [
      { date: "03/03", description: "Adobe", amount: "−54.99" },
      { date: "03/04", description: "Staples", detail: "Office supplies", amount: "−248.17", match: true },
      { date: "03/06", description: "Google Workspace", amount: "−72.00" },
      { date: "03/08", description: "Uber", amount: "−38.42" },
      { date: "03/10", description: "Home Depot", amount: "−186.35" },
      { date: "03/12", description: "Zoom", amount: "−15.99" },
    ],
    ledger: { date: "03/04", account: "6100 · Office supplies", amount: "−248.17", match: "Matched to CARD 7781" },
  },
  {
    id: "bank",
    label: "Bank statement",
    ref: "STMT 0412",
    heading: "Operating account ••4412",
    x: 34.5,
    rot: 0,
    rows: [
      { date: "03/02", description: "Deposit", detail: "Square Inc", amount: "+2,418.60", positive: true },
      { date: "03/04", description: "ACH Gusto Payroll", amount: "−6,842.15" },
      { date: "03/05", description: "Check 1043", detail: "Keystone Properties · Rent", amount: "−3,200.00", match: true },
      { date: "03/07", description: "Deposit", detail: "Stripe", amount: "+1,276.40", positive: true },
      { date: "03/09", description: "PECO Energy", amount: "−412.88" },
      { date: "03/11", description: "Transfer to savings", amount: "−1,000.00" },
    ],
    ledger: { date: "03/05", account: "5200 · Rent", amount: "−3,200.00", match: "Matched to STMT 0412" },
  },
  {
    id: "invoice",
    label: "Vendor invoice",
    ref: "INV 2209",
    heading: "Harbor Supply Co.",
    x: 68,
    rot: 10,
    rows: [
      { date: "10 ×", description: "Kraft mailers", detail: "$55.00 each", amount: "550.00" },
      { date: "8 ×", description: "Packing paper", detail: "$50.00 each", amount: "400.00" },
      { date: "6 ×", description: "Shipping labels", detail: "$25.00 each", amount: "150.00" },
      { date: "", description: "Subtotal", amount: "1,100.00" },
      { date: "", description: "Tax", amount: "84.50" },
      { date: "", description: "Total · Net 30", detail: "Invoice date 03/12/26", amount: "1,184.50", match: true },
    ],
    ledger: { date: "03/12", account: "5000 · Cost of goods", amount: "1,184.50", match: "Matched to INV 2209" },
  },
];

const Rows = ({ doc }: { doc: SourceDoc }) => (
  <div className="doc-rows mt-3" role="table" aria-label={`${doc.label} sample transactions`}>
    {doc.rows.map((row, i) => (
      <div
        className="doc-row"
        data-match-row={row.match ? "true" : undefined}
        role="row"
        key={`${row.date}-${row.description}-${i}`}
      >
        <span className="doc-date" role="cell">{row.date}</span>
        <span className="min-w-0" role="cell">
          <span className="doc-description">{row.description}</span>
          {row.detail && <span className="doc-detail">{row.detail}</span>}
        </span>
        <span className={row.positive ? "doc-amount doc-positive" : "doc-amount"} role="cell">
          {row.amount}
        </span>
      </div>
    ))}
  </div>
);

const DocumentPanel = ({ doc, mobile = false }: { doc: SourceDoc; mobile?: boolean }) => (
  <div className={mobile ? "doc-panel doc-panel-mobile" : "doc-panel h-full"} data-doc={doc.id}>
    <div className="doc-panel-head">
      <div className="min-w-0">
        <div className="doc-label">{doc.label}</div>
        <div className="doc-heading">{doc.heading}</div>
      </div>
      <span className="doc-ref">{doc.ref}</span>
    </div>
    <Rows doc={doc} />
    <div className="doc-sample">Fictional sample data</div>
  </div>
);

const LedgerLine = ({ doc, mobile = false }: { doc: SourceDoc; mobile?: boolean }) => (
  <div className={mobile ? "ledger-line ledger-line-mobile" : "ledger-line"} data-ledger={doc.id}>
    <div className="ledger-journal">
      <span className="ledger-date">{doc.ledger.date}</span>
      <span className="ledger-account">{doc.ledger.account}</span>
      <span className="ledger-amount">{doc.ledger.amount}</span>
    </div>
    <div className="ledger-match"><Check aria-hidden="true" />{doc.ledger.match}</div>
  </div>
);

/** Source documents become coded, matched journal lines as the section scrubs. */
export const EvidenceDocs = () => {
  const prefs = useMotionPrefs();
  const tilt = useTilt(6);
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { once: true, margin: "-12% 0px" });

  useEffect(() => {
    if (prefs.reduced || !root.current) return;
    let cleanup = () => {};
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("gsap/MotionPathPlugin")]).then(
      ([{ gsap }, { ScrollTrigger }, { MotionPathPlugin }]) => {
        if (cancelled || !root.current) return;
        gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
        const context = gsap.context(() => {
          const q = gsap.utils.selector(root);
          const panels = q<HTMLElement>(".doc-panel");
          const rows = q<HTMLElement>(".doc-row");
          const lines = q<HTMLElement>(".ledger-line");
          const finals = q<HTMLElement>(".evidence-final");

          if (!prefs.desktop) {
            q<HTMLElement>(".evidence-mobile-item").forEach((item) => {
              const panel = item.querySelector<HTMLElement>(".doc-panel");
              const itemRows = item.querySelectorAll<HTMLElement>(".doc-row");
              const ledger = item.querySelector<HTMLElement>(".ledger-line");
              const token = item.querySelector<HTMLElement>(".mobile-token");
              gsap.set(panel, { opacity: 0.48 });
              gsap.set(itemRows, { opacity: 0, y: 5 });
              gsap.set(ledger, { autoAlpha: 0, y: 8 });
              const tl = gsap.timeline({
                scrollTrigger: { trigger: item, start: "top 84%", toggleActions: "play none none reverse" },
              });
              tl.to(panel, { opacity: 1, y: -4, "--panel-active": 1, duration: 0.35 })
                .to(itemRows, { opacity: 1, y: 0, stagger: 0.05, duration: 0.25 }, 0.08)
                .to(item.querySelector("[data-match-row]"), { "--row-highlight": 1, duration: 0.25 }, 0.35)
                .fromTo(token, { opacity: 0, y: -8 }, { opacity: 1, y: 22, duration: 0.35 }, 0.4)
                .to(token, { opacity: 0, duration: 0.12 }, 0.72)
                .to(ledger, { autoAlpha: 1, y: 0, duration: 0.35 }, 0.62);
            });
            gsap.fromTo(finals, { autoAlpha: 0, y: 6 }, {
              autoAlpha: 1, y: 0, duration: 0.4,
              scrollTrigger: { trigger: finals[0], start: "top 92%", toggleActions: "play none none reverse" },
            });
            return;
          }

          const section = root.current?.closest("section");
          if (!section) return;
          gsap.set(panels, { opacity: 0.38, transformOrigin: "50% 60%" });
          gsap.set(rows, { opacity: 0.13 });
          gsap.set(lines, { autoAlpha: 0.08, y: 7 });
          gsap.set(finals, { autoAlpha: 0, y: 5 });
          gsap.set(q(".trace-token"), { opacity: 0 });

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: "top top+=72",
              end: "+=150%",
              pin: true,
              scrub: 0.45,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          DOCS.forEach((doc, i) => {
            const at = i * 0.31;
            const panel = q(`[data-doc="${doc.id}"]`);
            const path = q<SVGPathElement>(`#trace-${doc.id}`)[0];
            const token = q<SVGCircleElement>(`#token-${doc.id}`);
            const ledger = q(`[data-ledger="${doc.id}"]`);
            tl.to(panel, { opacity: 1, y: -9, scale: 1.015, "--panel-active": 1, duration: 0.07 }, at)
              .to(q(`[data-doc="${doc.id}"] .doc-row`), { opacity: 1, duration: 0.055, stagger: 0.009 }, at + 0.025)
              .to(q(`[data-doc="${doc.id}"] [data-match-row]`), {
                "--row-highlight": 1, duration: 0.05,
              }, at + 0.105)
              .to(path, { strokeOpacity: 0.95, duration: 0.06 }, at + 0.1)
              .set(token, { opacity: 1 }, at + 0.12)
              .to(token, {
                motionPath: { path, align: path, alignOrigin: [0.5, 0.5] },
                duration: 0.105,
              }, at + 0.12)
              .set(token, { opacity: 0 }, at + 0.225)
              .to(ledger, { autoAlpha: 1, y: 0, duration: 0.07 }, at + 0.2)
              .to(panel, { opacity: 0.68, y: 0, scale: 1, "--panel-active": 0.3, duration: 0.055 }, at + 0.255);
          });

          tl.to(panels, { opacity: 1, y: 0, scale: 1, "--panel-active": 1, duration: 0.08 }, 0.94)
            .to(q(".trace-line"), { strokeOpacity: 0.85, duration: 0.06 }, 0.94)
            .to(finals, { autoAlpha: 1, y: 0, duration: 0.06 }, 0.96)
            .to({}, { duration: 0.02 }, 1.02);
        }, root);
        cleanup = () => context.revert();
      },
    );
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [prefs.desktop, prefs.reduced]);

  const tiltProps = prefs.reduced ? {} : {
    onPointerMove: tilt.onPointerMove,
    onPointerLeave: tilt.onPointerLeave,
  };

  return (
    <div ref={root} className="evidence-docs relative mx-auto w-full max-w-[700px]">
      <span className="sr-only">All transactions and totals shown are fictional sample data.</span>
      {prefs.desktop ? (
        <div
          ref={tilt.ref}
          {...tiltProps}
          className="evidence-stage relative aspect-[1/0.86] w-full"
          data-testid="evidence-stage"
        >
          <div className="evidence-plane absolute inset-0">
            <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {DOCS.map((doc, i) => {
                const targetY = 72 + i * 8.2;
                const path = `M ${doc.x + 15.5} 56 C ${doc.x + 15.5} 64, 50 ${targetY - 7}, 50 ${targetY}`;
                return (
                  <g key={doc.id}>
                    <motion.path
                      id={`trace-${doc.id}`}
                      className="trace-line"
                      d={path}
                      fill="none"
                      stroke="hsl(var(--primary))"
                      strokeOpacity={0.28}
                      strokeWidth={1}
                      vectorEffect="non-scaling-stroke"
                      initial={{ pathLength: 0 }}
                      animate={inView || prefs.reduced ? { pathLength: 1 } : undefined}
                      transition={{ duration: 0.8, delay: 0.2 + i * 0.08, ease: EASE_OUT_EXPO }}
                    />
                    <circle id={`token-${doc.id}`} className="trace-token" r="3" fill="hsl(var(--primary))" />
                  </g>
                );
              })}
            </svg>

            {DOCS.map((doc, i) => (
              <motion.div
                key={doc.id}
                className="doc-position absolute top-[3%] h-[53%] w-[31%]"
                style={{ left: `${doc.x}%` }}
                initial={prefs.reduced ? false : { x: `${(34.5 - doc.x) * 2.7}%`, rotateY: 0, rotateZ: 0, z: -35 * i }}
                animate={inView || prefs.reduced ? { x: "0%", rotateY: doc.rot, rotateZ: doc.rot * 0.12, z: i === 1 ? 30 : 0 } : undefined}
                transition={{ duration: 0.9, delay: i * 0.07, ease: EASE_OUT_EXPO }}
              >
                <DocumentPanel doc={doc} />
              </motion.div>
            ))}

            <div className="ledger-entry absolute left-[2%] right-[2%] top-[66%] px-[2.5%] py-[2%]">
              <div className="ledger-heading">
                <span><span className="ledger-dot" />Ledger entry</span>
                <span className="evidence-final"><CheckCircle2 aria-hidden="true" />Ties to statement</span>
              </div>
              <div className="mt-1.5 space-y-1">
                {DOCS.map((doc) => <LedgerLine doc={doc} key={doc.id} />)}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="evidence-mobile-list">
          {DOCS.map((doc) => (
            <div className="evidence-mobile-item" key={doc.id}>
              <DocumentPanel doc={doc} mobile />
              <div className="mobile-trace" aria-hidden="true"><span className="mobile-token" /></div>
              <div className="ledger-entry ledger-entry-mobile">
                <div className="ledger-heading"><span><span className="ledger-dot" />Ledger entry</span></div>
                <LedgerLine doc={doc} mobile />
              </div>
            </div>
          ))}
          <div className="evidence-final evidence-final-mobile"><CheckCircle2 aria-hidden="true" />Ties to statement</div>
        </div>
      )}
    </div>
  );
};
