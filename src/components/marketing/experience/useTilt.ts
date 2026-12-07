import { useRef, type PointerEvent } from "react";

/** Cursor tilt (mouse only) via CSS variables --rx/--ry, clamped to `max` degrees. */
export const useTilt = (max: number) => {
  const ref = useRef<HTMLDivElement>(null);
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--ry", `${(x * 2 * max).toFixed(2)}deg`);
    ref.current.style.setProperty("--rx", `${(-y * 2 * max).toFixed(2)}deg`);
  };
  const onPointerLeave = () => {
    ref.current?.style.setProperty("--ry", "0deg");
    ref.current?.style.setProperty("--rx", "0deg");
  };
  return { ref, onPointerMove, onPointerLeave };
};
