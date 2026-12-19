import { FadeUp } from "@/components/marketing/experience/Reveal";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { QuoteForm } from "@/components/marketing/QuoteForm";

const ASSURANCES = [
  {
    title: "What happens next",
    body: "We’ll review your request and get in touch to talk through your bookkeeping needs.",
  },
  {
    title: "A price you can plan around",
    body: "You’ll receive a flat monthly quote with a clear explanation of what’s included.",
  },
  {
    title: "No documents up front",
    body: "No statements or account logins needed here. Just tell us a little about your business.",
  },
];

const QuotePage = () => (
  <MarketingShell>
    <section className="ledger-rules">
      <FadeUp className="mx-auto max-w-[1200px] px-5 pb-14 pt-[136px] sm:px-8 lg:pt-[176px]">
        <span className="eyebrow mb-6">Get a quote</span>
        <h1 className="display-1 max-w-[14ch]">
          Let’s get your books <span className="serif-accent">in order.</span>
        </h1>
        <p className="mt-7 max-w-[56ch] text-[18px] leading-relaxed text-muted-foreground">
          Tell us about your business and what you need help with.
          We’ll get back to you with the next steps and a flat monthly quote.
        </p>
      </FadeUp>
    </section>

    <section className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-8 px-5 sm:px-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-10">
      <QuoteForm />

      <aside className="min-w-0 space-y-6">
        <ol className="paper-card px-7 py-2">
          {ASSURANCES.map((a, i) => (
            <li key={a.title} className="flex gap-4 border-b border-border py-6 last:border-b-0">
              <span className="num pt-0.5 text-[13px] t-gold">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <h2 className="text-[18px] font-semibold tracking-[-0.01em] text-foreground">{a.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{a.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="paper-card p-7">
          <span className="eyebrow">Already a client?</span>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            Sign in to see your books, reports and documents.
          </p>
          <a href="/auth" className="link-teal mt-4 inline-flex text-[15px]">
            Client Login →
          </a>
        </div>
      </aside>
    </section>
  </MarketingShell>
);

export default QuotePage;
