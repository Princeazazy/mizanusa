import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { Section } from "@/components/marketing/Section";

const SERVICES = [
  {
    id: "monthly",
    name: "Monthly bookkeeping",
    summary:
      "We keep your income and expenses organised, using accounts that make sense for your business.",
    includes: [
      "Transaction-level coding with account numbers",
      "Chart of accounts design and upkeep",
      "Vendor and customer normalisation",
      "Inter-account transfers isolated so they never inflate revenue",
      "Written list of items needing your input",
    ],
    deliverable: "Categorised transactions and a list of questions",
  },
  {
    id: "reconciliation",
    name: "Bank & credit card reconciliation",
    summary:
      "We check your books against each bank and card statement, so missing transactions and differences don’t go unnoticed.",
    includes: [
      "Statement-to-ledger tie-out per account",
      "Outstanding and uncleared item schedules",
      "Variance explanations in plain English",
      "Savings and operating accounts kept distinct",
      "Duplicate and missing-transaction detection",
    ],
    deliverable: "Reconciliation schedule per account, per period",
  },
  {
    id: "statements",
    name: "Financial statements",
    summary:
      "Clear profit & loss, balance sheet and cash flow reports, prepared from your reconciled books.",
    includes: [
      "Profit & loss with subtotals by account group",
      "Balance sheet that ties to reconciled cash",
      "Cash flow using the direct method",
      "Comparative and period-to-date presentations",
      "Print-clean and Excel versions of each statement",
    ],
    deliverable: "Profit & loss, balance sheet and cash flow",
  },
  {
    id: "catchup",
    name: "Catch-up & clean-up",
    summary:
      "A few months behind, or starting from scratch? We work through past statements and put your records back in order.",
    includes: [
      "Rebuild from bank and card statements",
      "Correction of miscoded prior entries",
      "Removal of duplicated and plugged entries",
      "Period-by-period reconciliation to close the gap",
      "Summary of what was found and corrected",
    ],
    deliverable: "Completed past periods and a summary of corrections",
  },
  {
    id: "handoff",
    name: "Year-end accountant hand-off",
    summary:
      "Your year’s records, reports and supporting detail brought together for your accountant.",
    includes: [
      "Full-year workpaper workbook",
      "Trial balance and account detail",
      "Supporting schedules for major accounts",
      "Branded summary presentation",
      "Direct answers to your accountant’s follow-ups",
    ],
    deliverable: "Year-end workpaper package",
  },
];

const NOT_INCLUDED = [
  "Tax return preparation or filing",
  "Audit, review or attestation engagements",
  "Payroll processing or tax deposits",
  "Investment, legal or valuation advice",
];

const ServicesPage = () => (
  <MarketingShell>
    <Section
      eyebrow="Services"
      as="h1"
      title="Bookkeeping that fits"
      accent="your business."
      lede="Monthly support, catch-up work and reports for tax time. We agree on what’s included and the price before we start."
      className="pt-[136px] lg:pt-[176px]"
    />

    <section className="mx-auto mt-14 max-w-[1200px] px-5 sm:px-8">
      <div className="grid grid-cols-1 gap-6">
        {SERVICES.map((s, i) => (
          <motion.article
            key={s.id}
            id={s.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="surface-panel grid scroll-mt-28 grid-cols-1 gap-8 p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14"
          >
            <div className="min-w-0">
              <span className="num text-[22px] t-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="headline-editorial mt-4 text-[28px] sm:text-[34px]">
                {s.name}
              </h2>
              <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-muted-foreground">
                {s.summary}
              </p>
              <div className="rule-hairline mt-7" />
              <div className="mt-4">
                <span className="eyebrow-label">What you receive</span>
                <p className="mt-2 text-[16px] leading-relaxed text-foreground">
                  {s.deliverable}
                </p>
              </div>
            </div>

            <div className="min-w-0">
              <span className="eyebrow-label">Included</span>
              <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
                {s.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 t-green" aria-hidden="true" />
                    <span className="text-[16px] leading-relaxed text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>

    <Section
      eyebrow="Boundaries"
      title="Where our work"
      accent="stops."
      lede="We focus on bookkeeping and financial reporting. The following services aren’t part of our work."
    >
      <ul className="grid-ruled mt-12 grid-cols-1 sm:grid-cols-2">
        {NOT_INCLUDED.map((item) => (
          <li key={item} className="px-6 py-6 text-[17px] font-medium text-foreground">
            {item}
          </li>
        ))}
      </ul>
    </Section>

    <Section align="center" title="Not sure which of these" accent="you need?">
      <div className="mx-auto max-w-[58ch] text-center">
        <p className="mt-6 text-[17px] leading-relaxed text-muted-foreground">
          Tell us about your business. We’ll help you decide what support you need and put together
          a quote.
        </p>
        <Link to="/quote" className="btn-ink mt-9">
          Get a quote
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  </MarketingShell>
);

export default ServicesPage;
