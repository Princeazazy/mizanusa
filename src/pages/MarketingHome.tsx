import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileSpreadsheet,
  Lock,
  ScrollText,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { Section } from "@/components/marketing/Section";
import { SectionBoundary } from "@/components/marketing/SectionBoundary";
import { DepthAccents, PerspectiveShowcase, TiltCard } from "@/components/marketing/depth";

import { HeroStory } from "@/components/marketing/experience/HeroStory";
import { EvidenceDocs } from "@/components/marketing/experience/EvidenceDocs";
import { PortalPreview } from "@/components/marketing/experience/PortalPreview";
import { RevealText, listItem, listParent } from "@/components/marketing/experience/Reveal";

const PILLARS = [
  {
    icon: ScrollText,
    title: "Every number has a record",
    body: "We work from your statements, invoices and receipts. You can see where each number came from.",
  },
  {
    icon: Scale,
    title: "Accounts that add up",
    body: "We check your books against your bank and card statements, and flag anything that needs a closer look.",
  },
  {
    icon: FileSpreadsheet,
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

const MarketingHome = () => (
  <MarketingShell>
    {/* ============================= Hero ============================= */}
    <HeroStory
      copy={
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="headline-editorial text-[42px] text-foreground sm:text-[60px] lg:text-[68px]">
            Your business is busy.
            <span className="block text-foreground/65">Leave the books to us.</span>
          </h1>

          <p className="mt-6 max-w-[54ch] text-[15.5px] leading-relaxed text-muted-foreground sm:text-[17px]">
            Monthly bookkeeping for small businesses. We organise your transactions, reconcile your
            accounts and keep your reports ready — for one flat monthly fee.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to="/quote"
              className="marketing-cta inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-[14px] font-medium text-primary-foreground"
            >
              Get a quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full marketing-secondary border border-border px-5 py-3 text-[14px] text-foreground/90 transition-colors duration-150 hover:border-white/20"
            >
              Explore our services
            </Link>
          </div>

          <dl className="mt-12 grid max-w-[520px] grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
            {[
              { k: "Bookkeeping", v: "Every month" },
              { k: "Your reports", v: "In your portal" },
              { k: "Pricing", v: "Flat monthly fee" },
            ].map((s) => (
              <div key={s.k} className="min-w-0">
                <dt className="text-[12px] text-muted-foreground">{s.k}</dt>
                <dd className="stat-display mt-1.5 truncate text-[16px] sm:text-[18px]" title={s.v}>
                  {s.v}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      }
    />

    <div className="handoff-sheet">
    {/* ============================= Pillars ============================= */}
    <Section
      id="evidence-standard"
      className="evidence-section py-16 sm:py-16"
      eyebrow="The standard"
      title="Good books start with the details."
      lede="Behind each report is the work that matters: accurate records, checked balances and questions answered."
    >
      <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10">
        <motion.ul
          variants={listParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="order-2 space-y-8 lg:order-1"
        >
          {PILLARS.map((p) => (
            <motion.li key={p.title} variants={listItem} className="flex gap-5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <p.icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="headline-editorial text-[18px] text-foreground">{p.title}</h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
        <div className="order-1 lg:order-2">
          <EvidenceDocs />
        </div>
      </div>
    </Section>

    {/* ============================= Showcase ============================= */}
    <Section
      eyebrow="Inside the portal"
      title="Your books. Not a black box."
      lede="Your private portal puts your transactions and financial statements in one place. See the detail, choose a period and download what you need."
    >
      <PortalPreview />

      <div className="depth-stage mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          {
            icon: BookOpen,
            title: "Organised for your business",
            body: "Income and expenses grouped into the right accounts, with the detail behind every total.",
          },
          {
            icon: ShieldCheck,
            title: "Ready to share",
            body: "Download Excel files, presentations or print-ready reports for your accountant and partners.",
          },
          {
            icon: Lock,
            title: "Private to your business",
            body: "Your login gives you access to your own records — not anyone else’s.",
          },
        ].map((f) => (
          <TiltCard key={f.title} max={3} className="surface-panel-flat h-full overflow-hidden p-6">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.05] text-primary">
              <f.icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-[15px] font-medium text-foreground">{f.title}</h3>
            <p className="mt-2.5 text-[13px] leading-relaxed text-muted-foreground">{f.body}</p>
          </TiltCard>
        ))}
      </div>
    </Section>

    {/* ============================= Services digest ============================= */}
    <Section
      eyebrow="Engagements"
      title="The everyday work, handled."
      lede="From the monthly routine to a backlog that needs attention, we focus on keeping your books in order."
    >
      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
        <motion.ul
          className="min-w-0"
          variants={listParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {SERVICE_SUMMARY.map((s, i) => (
            <motion.li
              variants={listItem}
              key={s.name}
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-white/[0.06] py-5"
            >
              <span className="flex min-w-0 items-baseline gap-4">
                <span className="stat-display shrink-0 text-[12px] text-muted-foreground/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="truncate text-[15.5px] text-foreground" title={s.name}>
                  {s.name}
                </span>
              </span>
              <span
                className="truncate text-[12.5px] text-muted-foreground/80"
                title={s.detail}
              >
                {s.detail}
              </span>
            </motion.li>
          ))}
          <motion.li variants={listItem} className="pt-7">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-[13.5px] text-primary transition-opacity duration-150 hover:opacity-80"
            >
              See what’s included
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </motion.li>
        </motion.ul>

        <div className="surface-panel h-fit p-7 sm:p-8">
          <span className="text-[14px] font-medium text-foreground">What you get every month</span>
          <ul className="mt-6 space-y-4">
            {[
              "Your transactions, categorised",
              "Reconciled bank and card accounts",
              "Profit & loss, balance sheet, cash flow",
              "Any questions that need your input",
              "Downloadable and print-ready reports",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="text-[13.5px] leading-relaxed text-foreground/85">{item}</span>
              </li>
            ))}
          </ul>
          <div className="rule-hairline mt-7" />
          <Link
            to="/quote"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-[13.5px] font-medium text-primary-foreground"
          >
            Get a quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Section>

    {/* ============================= Process ============================= */}
    <Section eyebrow="How it runs" title="Here’s how we get started.">
      <div className="relative mt-14">
        <DepthAccents
          accents={[
            { x: "-4%", y: "-18%", size: 260, depth: 0.5, tone: "primary" },
            { x: "46%", y: "-30%", size: 160, depth: 0.28, tone: "neutral" },
            { x: "84%", y: "70%", size: 300, depth: 0.44, tone: "primary" },
          ]}
        />
        <PerspectiveShowcase restTiltX={6} restTiltY={-3}>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.05] sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p) => (
              <div key={p.step} className="bg-card p-7">
                <span className="stat-display text-[13px] text-primary">{p.step}</span>
                <h3 className="headline-editorial mt-5 text-[17px] text-foreground">{p.title}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </PerspectiveShowcase>
      </div>
    </Section>

    {/* ============================= CTA ============================= */}
    <section className="mx-auto max-w-[1280px] px-5 pb-8 sm:px-8">
      <div className="surface-panel relative overflow-hidden px-7 py-14 text-center sm:px-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-1/2 h-[200%] bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.12),transparent_62%)]"
        />
        <div className="relative mx-auto max-w-[58ch]">
          <h2 className="headline-editorial text-[30px] text-foreground sm:text-[42px]">
            <RevealText>Let’s take bookkeeping off your list.</RevealText>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
            Tell us a little about your business and your books. We’ll work out what you need
            and give you a flat monthly quote.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              to="/quote"
              className="marketing-cta inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-[14px] font-medium text-primary-foreground"
            >
              Get a quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center rounded-full marketing-secondary border border-border px-5 py-3 text-[14px] text-foreground/90 hover:border-white/20"
            >
              Meet Mizan
            </Link>
          </div>
        </div>
      </div>
    </section>
    </div>
  </MarketingShell>
);

export default MarketingHome;
