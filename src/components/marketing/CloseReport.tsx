import { Check } from "lucide-react";
import { Section } from "@/components/marketing/Section";
import { FadeUp } from "@/components/marketing/experience/Reveal";

const Reconciled = () => (
  <span className="inline-flex items-center gap-1.5 font-medium t-green">
    Reconciled
    <Check className="h-4 w-4" aria-hidden="true" />
  </span>
);

/** Fictional sample close report — not client data. */
const SPEC: { label: React.ReactNode; value: React.ReactNode }[] = [
  { label: <>Operating account <span className="num">••4412</span></>, value: <Reconciled /> },
  { label: <>Business card <span className="num">••7781</span></>, value: <Reconciled /> },
  { label: "Transactions categorized", value: <span className="num">312 / 312</span> },
  { label: "Uncategorized", value: <span className="num">0</span> },
  { label: "Questions for you", value: <><span className="num">2</span> answered</> },
  { label: "Statements produced", value: "P&L, Balance sheet, Cash flow" },
  { label: "Closed", value: <span className="num">Dec 8</span> },
  { label: "Prepared by", value: "The Mizan Team" },
];

const CHECKS = [
  { title: "Bank reconciliation", sub: "Matched to statement" },
  { title: "Card reconciliation", sub: "Matched to statement" },
  { title: "Uncategorized review", sub: "Every line coded" },
  { title: "Duplicate check", sub: "No double entries" },
  { title: "Owner draws & transfers", sub: "Kept out of income" },
  { title: "Payroll entries", sub: "Tied to the register" },
  { title: "Loan balances", sub: "Agreed to lender" },
  { title: "Sales deposits", sub: "Traced to the bank" },
  { title: "Month-end report", sub: "Posted to your portal" },
];

export const CloseReport = () => (
  <Section id="close-report" ruled className="pb-[88px] lg:pb-[140px]">
    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <FadeUp>
        <span className="eyebrow mb-6">Monthly close</span>
        <h2 className="display-2">
          Every month, <span className="serif-accent">closed and documented.</span>
        </h2>
        <p className="mt-6 max-w-[48ch] text-[17px] leading-relaxed text-muted-foreground">
          When we close your month, you get a close report in your portal showing exactly what was
          reconciled and what still needs your answer.
        </p>
      </FadeUp>

      <FadeUp delay={0.08} className="paper-card p-6 sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="eyebrow">Monthly close report · Sample</span>
          <span className="sample-pill">Sample data</span>
        </div>
        <h3 className="headline-editorial mt-5 text-[24px] sm:text-[28px]">
          Sample Business LLC · November
        </h3>
        <div className="rule-gold mt-6" />
        <dl>
          {SPEC.map((row, i) => (
            <div
              key={i}
              className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4 border-b border-border py-3.5 text-[15px] last:border-b-0"
            >
              <dt className="text-muted-foreground">{row.label}</dt>
              <dd className="text-right text-foreground">{row.value}</dd>
            </div>
          ))}
        </dl>
      </FadeUp>
    </div>

    <FadeUp className="mt-14 lg:mt-20">
      <span className="eyebrow mb-6">What’s checked</span>
      <ul className="grid-ruled grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {CHECKS.map((c) => (
          <li key={c.title} className="px-6 py-6">
            <div className="text-[18px] font-semibold tracking-[-0.01em] text-foreground">{c.title}</div>
            <div className="mt-1.5 font-mono text-[12.5px] t-quiet">{c.sub}</div>
          </li>
        ))}
      </ul>
    </FadeUp>
  </Section>
);

export default CloseReport;
