import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { EASE_OUT_EXPO } from "./prefs";
import { useTilt } from "./useTilt";

const DOCS = [
  { label: "Bank statement", x: 6, rot: -14, ref: "STMT · 0412" },
  { label: "Card statement", x: 37, rot: 0, ref: "CARD · 7781" },
  { label: "Vendor invoice", x: 68, rot: 14, ref: "INV · 2209" },
];

/** Three source documents fanning out in perspective, each traced to one ledger entry. */
export const EvidenceDocs = () => {
  const tilt = useTilt(6);
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { once: true, margin: "-15% 0px" });
  return (
    <div ref={box} className="relative mx-auto w-full max-w-[620px]">
      <div
        ref={tilt.ref}
        onPointerMove={tilt.onPointerMove}
        onPointerLeave={tilt.onPointerLeave}
        className="evidence-stage relative aspect-[1/0.86] w-full"
        aria-hidden="true"
      >
        <div className="evidence-plane absolute inset-0">
          {/* Trace lines: document → ledger entry */}
          <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
            {DOCS.map((d, i) => (
              <motion.path
                key={d.label}
                d={`M ${d.x + 13} 56 C ${d.x + 13} 70, 50 68, 50 80`}
                fill="none"
                stroke="hsl(var(--primary))"
                strokeOpacity={0.7}
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : undefined}
                transition={{ duration: 0.9, delay: 0.55 + i * 0.12, ease: EASE_OUT_EXPO }}
              />
            ))}
          </svg>
          {DOCS.map((d, i) => (
            <motion.div
              key={d.label}
              className="doc-panel absolute top-[4%] h-[52%] w-[26%]"
              style={{ left: `${d.x}%` }}
              initial={{ x: `${(37 - d.x) * 3.2}%`, rotateY: 0, rotateZ: 0, z: -40 * i, opacity: 0 }}
              animate={inView ? { x: "0%", rotateY: d.rot, rotateZ: d.rot * 0.15, z: i === 1 ? 40 : 0, opacity: 1 } : undefined}
              transition={{ duration: 1, delay: i * 0.08, ease: EASE_OUT_EXPO }}
            >
              <div className="flex h-full flex-col p-[9%]">
                <div className="flex items-center justify-between">
                  <span className="h-[5px] w-[42%] rounded-full bg-foreground/25" />
                  <span className="h-[5px] w-[22%] rounded-full bg-primary/50" />
                </div>
                <div className="mt-[14%] space-y-[7%]">
                  {Array.from({ length: 7 }).map((_, k) => (
                    <div key={k} className="flex justify-between gap-2">
                      <span className="h-[3px] rounded-full bg-foreground/12" style={{ width: `${48 + ((k * 17) % 30)}%` }} />
                      <span className="h-[3px] w-[18%] rounded-full bg-foreground/15" />
                    </div>
                  ))}
                </div>
                <div className="mt-auto text-[clamp(8px,1.5vw,11px)] font-medium text-foreground/80">{d.label}</div>
                <div className="font-mono text-[clamp(7px,1.2vw,9.5px)] text-muted-foreground/70">{d.ref}</div>
              </div>
            </motion.div>
          ))}
          {/* Single ledger entry */}
          <motion.div
            className="ledger-entry absolute left-[14%] right-[14%] top-[80%] flex items-center justify-between gap-3 px-[4%] py-[2.6%]"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, delay: 0.9, ease: EASE_OUT_EXPO }}
          >
            <span className="flex items-center gap-2 font-mono text-[clamp(8px,1.4vw,11px)] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Ledger entry
            </span>
            <span className="h-[4px] w-[30%] rounded-full bg-foreground/15" />
            <span className="h-[4px] w-[14%] rounded-full bg-primary/60" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};
