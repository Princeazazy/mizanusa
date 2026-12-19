import { Clock, MailCheck, ShieldCheck } from "lucide-react";
import { RevealText } from "@/components/marketing/experience/Reveal";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { QuoteForm } from "@/components/marketing/QuoteForm";
import { TiltCard } from "@/components/marketing/depth";

const ASSURANCES = [
  {
    icon: Clock,
    title: "What happens next",
    body: "We’ll review your request and get in touch to talk through your bookkeeping needs.",
  },
  {
    icon: MailCheck,
    title: "A price you can plan around",
    body: "You’ll receive a flat monthly quote with a clear explanation of what’s included.",
  },
  {
    icon: ShieldCheck,
    title: "No documents up front",
    body: "No statements or account logins needed here. Just tell us a little about your business.",
  },
];

const QuotePage = () => (
  <MarketingShell>
    <section className="mx-auto max-w-[1280px] px-5 pt-16 sm:px-8 sm:pt-20">
      <div className="max-w-[62ch]">
        <h1 className="headline-editorial text-[34px] text-foreground sm:text-[46px]">
          <RevealText>Let’s get your books in order.</RevealText>
        </h1>
        <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground sm:text-[16px]">
          Tell us about your business and what you need help with.
          We’ll get back to you with the next steps and a flat monthly quote.
        </p>
      </div>
    </section>

    <section className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-10">
      <QuoteForm />

      <aside className="depth-stage min-w-0 space-y-6">
        {ASSURANCES.map((a) => (
          <TiltCard key={a.title} max={3} className="surface-panel-flat overflow-hidden p-6">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <a.icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-[15px] font-medium text-foreground">{a.title}</h2>
            <p className="mt-2.5 text-[13px] leading-relaxed text-muted-foreground">{a.body}</p>
          </TiltCard>
        ))}

        <div className="surface-panel-flat p-6">
          <span className="eyebrow-label">Already a client?</span>
          <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
            Sign in to see your books, reports and documents.
          </p>
          <a
            href="/auth"
            className="mt-4 inline-flex text-[13px] text-primary transition-opacity duration-150 hover:opacity-80"
          >
            Client Login →
          </a>
        </div>
      </aside>
    </section>
  </MarketingShell>
);

export default QuotePage;
