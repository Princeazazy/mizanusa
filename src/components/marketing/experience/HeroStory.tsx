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
 * Pinned hero: copy is readable and clickable on first paint; the 3D balance
 * loads lazily behind a poster and crossfades in once it has rendered.
 * Scroll drives the "books tie" story (desktop: pinned ~120vh; mobile: scrubbed, no pin).
 */
export const HeroStory = ({ copy }: { copy: ReactNode }) => {
  const prefs = useMotionPrefs();
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const story = useRef(createStory(prefs.reduced ? 1 : 0));
  const [ready, setReady] = useState(false);
  const [webgl] = useState(() => typeof window !== "undefined" && hasWebGL());
  const use3D = webgl && !prefs.reduced;

  // Scroll story.
  useEffect(() => {
    if (prefs.reduced) {
      story.current.progress = 1;
      return;
    }
    let kill = () => {};
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled || !section.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const st = ScrollTrigger.create(
        prefs.desktop
          ? {
              trigger: section.current,
              start: "top top",
              end: "+=120%",
              pin: true,
              anticipatePin: 1,
              onUpdate: (self) => (story.current.progress = self.progress),
            }
          : {
              trigger: section.current,
              start: "top top",
              end: "bottom top",
              onUpdate: (self) => (story.current.progress = Math.min(1, self.progress * 1.4)),
            },
      );
      story.current.progress = st.progress;
      kill = () => st.kill();
    });
    return () => {
      cancelled = true;
      kill();
    };
  }, [prefs.reduced, prefs.desktop]);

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
    <section ref={section} className="hero-story relative lg:h-[calc(100vh-88px)] lg:min-h-[640px]">
      <div className="mx-auto grid h-full max-w-[1320px] grid-cols-1 items-center gap-6 px-5 pb-14 pt-6 sm:px-8 sm:pt-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-2 lg:py-0">
        <div className="relative z-10 order-2 min-w-0 lg:order-1">{copy}</div>
        <div
          ref={stage}
          data-testid="hero-stage"
          data-ready={ready || !use3D ? "true" : "false"}
          className="hero-stage relative order-1 mx-auto aspect-[1/0.95] w-full max-w-[760px] cursor-grab lg:order-2 lg:aspect-auto lg:h-full lg:max-h-[780px]"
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
      </div>
    </section>
  );
};
