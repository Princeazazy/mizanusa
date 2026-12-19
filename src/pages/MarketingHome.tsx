import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { Section } from "@/components/marketing/Section";
import { Marquee } from "@/components/marketing/Marquee";
import { CloseReport } from "@/components/marketing/CloseReport";
import { Faq } from "@/components/marketing/Faq";

import { HeroStory } from "@/components/marketing/experience/HeroStory";
import { EvidenceDocs } from "@/components/marketing/experience/EvidenceDocs";
import { PortalPreview } from "@/components/marketing/experience/PortalPreview";
import { FadeUp } from "@/components/marketing/experience/Reveal";

const PILLARS = [
  {
    title: "Every number has a record",
    body: "We work from your statements, invoices and receipts. You can see where each number came from.",
  },
  {
    title: "Accounts that add up",
    body: "We check your books against your bank and card statements, and flag anything that needs a closer look.",
  },
  {
    title: "Reports you can use",
    body: "See what you earned, what you spent and where your cash went. Share the details with your accountant when you need to.",
  },
];

const SERVICE_SUMMARY = [
  { name: "Monthly bookkeeping", detail: "Your income and expenses, organised" },
  { name: "Bank & card reconciliation", detail: "Your books checked against your statements" },
  { name: "Financial statements", detail: "P&L, balance sheet, cash flow" },
  { name: "Catch-up & clean-up", detail: "Get overdue books back on track" },
  { name: "Accountant hand-off", detail: "An organised handover for tax time" },
];

const PROCESS = [
  {
    step: "01",
    title: "Tell us about your business",
    body: "We’ll ask about your accounts, your current books and what you need. Then we’ll agree on a flat monthly price.",
  },
  {
    step: "02",
    title: "Get the books in order",
    body: "We gather your statements, set up your accounts and work through any unfinished months.",
  },
  {
    step: "03",
    title: "Monthly close",
    body: "We categorise transactions, reconcile your accounts and prepare your monthly reports. If we have a question, we ask.",
  },
  {
    step: "04",
    title: "Keep everything in reach",
    body: "Find your books and reports in your private portal. Download them whenever your accountant or business needs them.",
  },
];

const INCLUDED = [
  "Your transactions, categorised",
  "Reconciled bank and card accounts",
  "Profit & loss, balance sheet, cash flow",
  "Any questions that need your input",
  "Downloadable and print-ready reports",
];

const HERO_PILLS = ["Reconciled every month", "Your own private portal", "CPA-ready at year end"];

const Included = () => (
  <ul className="space-y-4">
    {INCLUDED.map((item) => (
      <li key={item} className="flex items-start gap-3">
        <Check className="mt-1 h-4 w-4 shrink-0 t-green" aria-hidden="true" />
        <span className="text-[16px] leading-relaxed text-foreground">{item}</span>
      </li>
    ))}
  </ul>
);

const MarketingHome = () => (
  <MarketingShell>
    {/* ============================= Hero stage card ============================= */}
    <HeroStory
      copy={
        <FadeUp>
          <h1 className="display-1">
            Your business is busy.{" "}
            <span className="serif-accent block">Leave the books to us.</span>
          </h1>

          <p className="mt-7 max-w-[50ch] text-[17px] leading-relaxed sm:text-[18px]">
            Monthly bookkeeping for small businesses. We organise your transactions, reconcile your
            accounts and keep your reports ready — for one flat monthly fee.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/quote" className="btn-white">
              Get a quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/services" className="btn-line">
              Explore our services
            </Link>
          </div>
        </FadeUp>
      }
      ticket={
        <div className="price-ticket" data-testid="price-ticket">
          <span className="eyebrow">Flat monthly fee</span>
          <div className="mt-3 text-[30px] font-semibold leading-none tracking-[-0.03em] sm:text-[34px]">
            From <span className="num">$[PRICE]</span>/mo
          </div>
          <p className="mt-3 text-[14px] t-quiet">No hourly billing. No surprises.</p>
        </div>
      }
      marquee={<Marquee />}
      below={
        <ul className="relative z-10 -mt-5 flex flex-wrap justify-center gap-2 px-2">
          {HERO_PILLS.map((p) => (
            <li key={p} className="frost-pill">
              {p}
            </li>
          ))}
        </ul>
      }
    />

    {/* ============================= The details ============================= */}
    <Section
      id="evidence-standard"
      className="evidence-section"
      eyebrow="The standard"
      title="Good books start with"
      accent="the details."
      lede="Behind each report is the work that matters: accurate records, checked balances and questions answered."
    >
      <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10">
        <FadeUp className="order-2 lg:order-1">
          <ul className="border-t border-border">
            {PILLARS.map((p, i) => (
              <li key={p.title} className="flex gap-5 border-b border-border py-7">
                <span className="num pt-1 text-[13px] t-gold">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-foreground">{p.title}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </FadeUp>
        <div className="order-1 lg:order-2">
          <EvidenceDocs />
        </div>
      </div>
    </Section>

    {/* ============================= Monthly close report ============================= */}
    <CloseReport />

    {/* ============================= Portal preview ============================= */}
    <Section
      className="pt-0 lg:pt-0"
      eyebrow="Inside the portal"
      title="Your books."
      accent="Not a black box."
      lede="Your private portal puts your transactions and financial statements in one place. See the detail, choose a period and download what you need."
    >
      <PortalPreview />
    </Section>

    {/* ============================= Services ============================= */}
    <Section
      eyebrow="Engagements"
      title="The everyday work,"
      accent="handled."
      lede="From the monthly routine to a backlog that needs attention, we focus on keeping your books in order."
    >
      <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_0.62fr] lg:gap-16">
        <FadeUp className="min-w-0">
          <ul className="border-t border-border">
            {SERVICE_SUMMARY.map((s, i) => (
              <li key={s.name} className="service-row">
                <span className="num text-[22px] t-gold sm:text-[26px]">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[22px] font-semibold tracking-[-0.02em] text-foreground sm:text-[24px]">
                  {s.name}
                </span>
                <span className="service-detail">{s.detail}</span>
              </li>
            ))}
          </ul>
          <Link to="/services" className="link-teal mt-7 inline-flex items-center gap-2 text-[15px]">
            See what’s included
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </FadeUp>

        <FadeUp delay={0.08} className="paper-card p-7 sm:p-9">
          <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-foreground">
            What you get every month
          </h3>
          <div className="rule-hairline my-6" />
          <Included />
          <Link to="/quote" className="btn-ink mt-8">
            Get a quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </FadeUp>
      </div>
    </Section>

    {/* ============================= Pricing ============================= */}
    <Section id="pricing" eyebrow="Pricing" title="One flat fee." accent="No hourly billing.">
      <FadeUp className="mt-12">
        <p className="offer-ribbon" data-testid="offer-ribbon">
          Founding client offer — first <span className="num">10</span> new clients get a business
          website built for <span className="num">$100</span>. <span className="num">[SPOTS]</span>{" "}
          spots left.
        </p>

        <div className="paper-card mt-6 grid grid-cols-1 gap-10 p-7 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="min-w-0">
            <span className="eyebrow">Monthly bookkeeping</span>
            <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-[clamp(52px,9vw,96px)] font-bold leading-[0.95] tracking-[-0.04em] t-green">
                From <span className="num">$[PRICE]</span>
              </span>
              <span className="text-[18px] text-muted-foreground">/month</span>
            </div>
            <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-muted-foreground">
              You know what’s included and what it costs before we begin.
            </p>
          </div>
          <div className="min-w-0 lg:border-l lg:border-border lg:pl-16">
            <h3 className="text-[18px] font-semibold tracking-[-0.01em] text-foreground">What’s included</h3>
            <div className="rule-hairline my-5" />
            <Included />
            <Link to="/quote" className="btn-ink mt-8">
              Get your quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <p className="mt-5 font-mono text-[12.5px] t-quiet">Catch-up bookkeeping quoted separately.</p>
      </FadeUp>
    </Section>

    {/* ============================= Process timeline ============================= */}
    <Section eyebrow="How it runs" title="Here’s how we" accent="get started.">
      <FadeUp className="relative mt-16">
        <div
          aria-hidden="true"
          className="rule-gold absolute bottom-0 left-5 top-0 !h-auto w-px lg:bottom-auto lg:left-0 lg:right-0 lg:top-5 lg:!h-px lg:w-auto"
        />
        <ol className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-8">
          {PROCESS.map((p) => (
            <li key={p.step} className="flex gap-5 lg:block">
              <span className="timeline-node num">{p.step}</span>
              <div className="min-w-0 lg:mt-7 lg:pr-4">
                <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-foreground">{p.title}</h3>
                <p className="mt-2.5 text-[16px] leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </FadeUp>
    </Section>

    {/* ============================= CTA ============================= */}
    <Section align="center" title="Let’s take bookkeeping" accent="off your list." lede={undefined}>
      <FadeUp className="mx-auto max-w-[58ch] text-center">
        <p className="mt-6 text-[17px] leading-relaxed text-muted-foreground">
          Tell us a little about your business and your books. We’ll work out what you need and give
          you a flat monthly quote.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/quote" className="btn-ink">
            Get a quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link to="/about" className="btn-paper">
            Meet Mizan
          </Link>
        </div>
      </FadeUp>
    </Section>

    {/* ============================= FAQ ============================= */}
    <Faq />
  </MarketingShell>
);

export default MarketingHome;
