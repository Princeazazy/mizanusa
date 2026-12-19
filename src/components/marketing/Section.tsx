import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SectionBoundary } from "@/components/marketing/SectionBoundary";
import { FadeUp } from "@/components/marketing/experience/Reveal";

/**
 * Editorial section wrapper for the marketing routes.
 * `title` is set in Anek; `accent` is the second phrase, set in italic serif.
 */
export const Section = ({
  eyebrow,
  title,
  accent,
  lede,
  children,
  className,
  align = "left",
  id,
  as: Heading = "h2",
  ruled = false,
}: {
  eyebrow?: string;
  title?: ReactNode;
  accent?: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  className?: string;
  align?: "left" | "center";
  id?: string;
  as?: "h1" | "h2";
  /** Faint ledger-paper rules behind the section. */
  ruled?: boolean;
}) => (
  <section
    id={id}
    className={cn("relative scroll-mt-24 pt-[88px] lg:pt-[140px]", ruled && "ledger-rules", className)}
  >
    <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
      {(title || lede) && (
        <FadeUp className={cn("max-w-[820px]", align === "center" && "mx-auto text-center")}>
          {eyebrow && (
            <span className={cn("eyebrow mb-6", align === "center" && "justify-center")}>{eyebrow}</span>
          )}
          {title && (
            <Heading className={Heading === "h1" ? "display-1" : "display-2"}>
              {title}
              {accent && <> <span className="serif-accent">{accent}</span></>}
            </Heading>
          )}
          {lede && (
            <p className="mt-6 max-w-[60ch] text-[17px] leading-relaxed text-muted-foreground">{lede}</p>
          )}
        </FadeUp>
      )}
      {children && <SectionBoundary label={eyebrow ?? id}>{children}</SectionBoundary>}
    </div>
  </section>
);

export default Section;
