import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { BalancePoster } from "@/components/brand/BalancePoster";
import { SectionBoundary } from "@/components/marketing/SectionBoundary";
import { createStory, useMotionPrefs } from "./prefs";

const HeroScale3D = lazy(() => import("./HeroScale3D"));

const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};

/**
 * Normal-flow hero inside the ink "stage card": copy is readable and clickable on first paint; the 3D balance
 * loads lazily behind a poster and crossfades in once it has rendered.
 * The "books tie" story plays while visible, without pinning content over later sections.
 */
export const HeroStory = ({
  copy,
  ticket,
  marquee,
  below,
}: {
  copy: ReactNode;
  /** Price ticket, bottom-left of the stage card (after the scene on mobile). */
  ticket?: ReactNode;
  /** Band along the bottom edge of the stage card. */
  marquee?: ReactNode;
  /** Row overlapping the bottom edge of the stage card. */
  below?: ReactNode;
}) => {
  const prefs = useMotionPrefs();
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const story = useRef(createStory(prefs.reduced ? 1 : 0));
  const [ready, setReady] = useState(false);
  const [webgl] = useState(() => typeof window !== "undefined" && hasWebGL());
  const use3D = webgl && !prefs.reduced;

  // Play the complete balancing story in view, not as the stage scrolls away.
  useEffect(() => {
    if (prefs.reduced) {
      story.current.progress = 1;
      return;
    }
    const el = stage.current;
    if (!el || !ready || !use3D) return;
    let visible = false;
    let frame = 0;
    let previous = 0;
    let elapsed = 0;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.45;
      if (!visible) elapsed = 0;
    }, { threshold: [0, 0.45] });
    observer.observe(el);
    const tick = (now: number) => {
      const dt = previous ? Math.min((now - previous) / 1000, 0.05) : 0;
      previous = now;
      if (visible && !document.hidden) {
        elapsed += dt;
        // Initial reveal, a deliberate balance, a level hold, then a gentle reset.
        const cycle = elapsed % 7;
        const progress = cycle < 0.7 ? 0
          : cycle < 3 ? (cycle - 0.7) / 2.3
          : cycle < 5 ? 1
          : 1 - (cycle - 5) / 2;
        story.current.progress = progress;
        el.dataset.balanceProgress = progress.toFixed(3);
        el.dataset.balancePhase = cycle < 0.7 ? "reveal" : cycle < 3 ? "balancing" : cycle < 5 ? "balanced" : "reset";
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [prefs.reduced, ready, use3D]);

  // Cursor parallax + drag yaw (mouse only, so touch scrolling is never trapped).
  useEffect(() => {
    const el = stage.current;
    if (!el || !use3D) return;
    let dragging = false;
    let startX = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      story.current.px = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      story.current.py = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      story.current.hovering = true;
      if (dragging) {
        const max = Math.PI / 3;
        story.current.yaw = Math.max(-max, Math.min(max, ((e.clientX - startX) / r.width) * Math.PI));
      }
    };
    const leave = () => {
      story.current.hovering = false;
      story.current.px = 0;
      story.current.py = 0;
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      dragging = true;
      startX = e.clientX;
      el.style.cursor = "grabbing";
    };
    const up = () => {
      dragging = false;
      story.current.yaw = 0;
      el.style.cursor = "";
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [use3D]);

  return (
    <section ref={section} className="hero-story ledger-rules relative isolate px-4 pt-24">
      <div className="stage-card paper-dark">
        <div className="stage-grid">
        <div className="stage-copy relative z-10 min-w-0">{copy}</div>
        <div
          ref={stage}
          data-testid="hero-stage"
          data-ready={ready || !use3D ? "true" : "false"}
          className="hero-stage stage-scene relative mx-auto aspect-[1/0.95] w-full max-w-[400px] cursor-grab lg:max-w-[620px]"
        >
          <div className="marketing-scene-layer">
          <div
            className="marketing-poster absolute inset-0 transition-opacity duration-700"
            style={{ opacity: ready && use3D ? 0 : 1 }}
            aria-hidden={ready && use3D}
          >
            <BalancePoster className="h-full w-full" />
          </div>
          {use3D && (
            <div className="absolute inset-0 transition-opacity duration-1000" style={{ opacity: ready ? 1 : 0 }}>
              <SectionBoundary label="hero-3d">
                <Suspense fallback={null}>
                  <HeroScale3D
                    storyRef={story}
                    onReady={() => setReady(true)}
                    mobile={!prefs.desktop}
                  />
                </Suspense>
              </SectionBoundary>
            </div>
          )}
          </div>
        </div>
        {ticket && <div className="stage-ticket relative z-10">{ticket}</div>}
        </div>
        {marquee}
      </div>
      {below}
    </section>
  );
};
