import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { CountUp } from "./Reveal";
import { useTilt } from "./useTilt";

/**
 * Fictional sample business — NOT client data. Invented for illustration only.
 */
export const SAMPLE_MONTHS = [
  { m: "Oct", rev: 18400, exp: 13100 },
  { m: "Nov", rev: 21250, exp: 14380 },
  { m: "Dec", rev: 19800, exp: 13920 },
  { m: "Jan", rev: 22600, exp: 15240 },
  { m: "Feb", rev: 20950, exp: 14610 },
  { m: "Mar", rev: 24300, exp: 16050 },
];
export const SAMPLE_EXPENSES = [
  { name: "Payroll", value: 41200 },
  { name: "Rent", value: 15600 },
  { name: "Software & subscriptions", value: 9450 },
  { name: "Supplies", value: 7820 },
  { name: "Marketing", value: 5900 },
  { name: "Insurance", value: 4630 },
  { name: "Bank fees", value: 700 },
];
const REVENUE = SAMPLE_MONTHS.reduce((s, r) => s + r.rev, 0);
const EXP_TOTAL = SAMPLE_EXPENSES.reduce((s, r) => s + r.value, 0);
const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

const Bars = () => {
  const max = Math.max(...SAMPLE_MONTHS.map((r) => r.rev));
  return (
    <svg viewBox="0 0 240 110" className="h-full w-full" role="img" aria-label="Sample monthly revenue and expenses">
      {SAMPLE_MONTHS.map((r, i) => {
        const x = 10 + i * 38;
        const h1 = (r.rev / max) * 84;
        const h2 = (r.exp / max) * 84;
        return (
          <g key={r.m}>
            <rect x={x} y={92 - h1} width={12} height={h1} rx={2} fill="hsl(var(--foreground))" />
            <rect x={x + 14} y={92 - h2} width={12} height={h2} rx={2} fill="hsl(var(--primary))" />
            <text x={x + 13} y={106} textAnchor="middle" fontSize={8} fontFamily="JetBrains Mono, monospace" fill="hsl(var(--muted-foreground))">
              {r.m}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/** Teal / ink / gold, from the paper theme. */
const DONUT_TONES = ["var(--teal)", "var(--ink)", "var(--gold)"];

const Donut = () => {
  let acc = 0;
  const C = 2 * Math.PI * 34;
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label="Sample expense mix">
      <circle cx={50} cy={50} r={34} fill="none" stroke="hsl(var(--foreground) / 0.06)" strokeWidth={10} />
      {SAMPLE_EXPENSES.map((e, i) => {
        const len = (e.value / EXP_TOTAL) * C;
        const el = (
          <circle
            key={e.name}
            cx={50}
            cy={50}
            r={34}
            fill="none"
            style={{ stroke: DONUT_TONES[i % 3] }}
            strokeOpacity={i < 3 ? 1 : i < 6 ? 0.55 : 0.3}
            strokeWidth={10}
            strokeDasharray={`${Math.max(0, len - 1.2)} ${C}`}
            strokeDashoffset={-acc}
            transform="rotate(-90 50 50)"
          />
        );
        acc += len;
        return el;
      })}
    </svg>
  );
};

/** Floating sample dashboard that rotates flat on scroll, layers separating in depth. */
export const PortalPreview = () => {
  const outer = useRef<HTMLDivElement>(null);
  const tilt = useTilt(4);
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start end", "center center"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const rotateX = useTransform(p, [0, 1], [25, 0]);
  const sep = useTransform(p, [0, 0.6, 1], [0, 1, 0.35]);
  const z1 = useTransform(sep, (v) => v * 60);
  const z2 = useTransform(sep, (v) => v * 36);
  const z3 = useTransform(sep, (v) => v * 18);

  return (
    <div ref={outer} className="portal-stage mt-14">
      <motion.div style={{ rotateX }} className="portal-rot">
        <div ref={tilt.ref} onPointerMove={tilt.onPointerMove} onPointerLeave={tilt.onPointerLeave} className="portal-tilt">
          <div className="portal-glass grid grid-cols-1 gap-5 md:grid-cols-[1.3fr_1fr]">
            <div className="flex items-center justify-between md:col-span-2">
              <span className="text-[15px] font-medium text-foreground">Sample business · <span className="num text-[13.5px]">Oct 2025 – Mar 2026</span></span>
              <span className="sample-pill">Sample data</span>
            </div>
            <motion.div style={{ z: z1 }} className="portal-layer p-6">
              <div className="text-[14px] text-muted-foreground">Revenue, six months</div>
              <div className="stat-display mt-1 text-[30px] text-foreground sm:text-[38px]">
                <CountUp value={REVENUE} format={money} />
              </div>
              <div className="mt-4 h-[120px]">
                <Bars />
              </div>
            </motion.div>
            <motion.div style={{ z: z2 }} className="portal-layer flex items-center gap-6 p-6">
              <div className="h-[110px] w-[110px] shrink-0">
                <Donut />
              </div>
              <div className="min-w-0">
                <div className="text-[14px] text-muted-foreground">Operating expenses</div>
                <div className="stat-display mt-1 text-[22px] text-foreground">
                  <CountUp value={EXP_TOTAL} format={money} />
                </div>
              </div>
            </motion.div>
            <motion.div style={{ z: z3 }} className="portal-layer overflow-x-auto p-6 md:col-span-2">
              <table className="w-full min-w-[320px] text-[14.5px]">
                <thead>
                  <tr className="text-left text-muted-foreground">
                    <th className="pb-2 font-normal">Category</th>
                    <th className="pb-2 text-right font-normal">Amount</th>
                    <th className="pb-2 text-right font-normal">Share</th>
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_EXPENSES.slice(0, 5).map((e) => (
                    <tr key={e.name} className="border-t border-border">
                      <td className="py-3 text-foreground">{e.name}</td>
                      <td className="num py-3 text-right text-foreground">{money(e.value)}</td>
                      <td className="num py-3 text-right text-muted-foreground">{((e.value / EXP_TOTAL) * 100).toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
