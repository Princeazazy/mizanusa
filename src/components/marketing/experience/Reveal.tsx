import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { EASE_OUT_EXPO } from "./prefs";

/**
 * Heading that reveals word-by-word from behind a mask (700ms, ease-out-expo, once).
 * Words on the same line rise together closely, so it reads as a line reveal.
 * Non-string children are revealed as one masked block.
 */
export const RevealText = ({ children, className }: { children: ReactNode; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const parts = typeof children === "string" ? children.split(" ") : null;
  const item = (i: number) => ({
    initial: { y: "105%" },
    animate: inView ? { y: "0%" } : undefined,
    transition: { duration: 0.7, ease: EASE_OUT_EXPO, delay: i * 0.035 },
  });
  return (
    <span ref={ref} className={className}>
      {parts ? (
        parts.map((w, i) => (
          <span key={i} className="reveal-mask">
            <motion.span className="inline-block" {...item(i)}>
              {w}
              {i < parts.length - 1 ? "\u00a0" : ""}
            </motion.span>
          </span>
        ))
      ) : (
        <span className="reveal-mask">
          <motion.span className="inline-block" {...item(0)}>
            {children}
          </motion.span>
        </span>
      )}
    </span>
  );
};

/** Counts a number up once when it scrolls into view. */
export const CountUp = ({
  value,
  format = (n) => Math.round(n).toLocaleString("en-US"),
  duration = 1.4,
  className,
}: {
  value: number;
  format?: (n: number) => string;
  duration?: number;
  className?: string;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(value);
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / (duration * 1000));
      setN(value * (1 - Math.pow(2, -10 * k)));
      if (k < 1) raf = requestAnimationFrame(step);
      else setN(value);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);
  return (
    <span ref={ref} className={className}>
      {format(n)}
    </span>
  );
};

/** Container + item variants for sequenced list reveals. */
export const listParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
export const listItem = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT_EXPO } },
};
