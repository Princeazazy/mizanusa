import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { RevealText } from "@/components/marketing/experience/Reveal";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { Section } from "@/components/marketing/Section";
import { MizanBalance3D } from "@/components/brand/MizanBalance3D";

const PRINCIPLES = [
  {
    title: "Start with the records",
    body: "Every entry starts with a statement, invoice or receipt. We don’t make up numbers to fill a gap.",
  },
  {
    title: "Reconcile before you report",
    body: "We check the account balances before preparing reports. Anything that doesn’t match gets investigated.",
  },
  {
    title: "Ask clear questions",
    body: "If a transaction needs your input, we’ll tell you. You won’t have to guess what’s still outstanding.",
  },
  {
    title: "Agree on the price",
    body: "You know what’s included and what it costs before we begin. One flat monthly fee, no hourly billing.",
  },
];

const AboutPage = () => (
  <MarketingShell>
    <section className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="min-w-0">
        <h1 className="headline-editorial text-[36px] text-foreground sm:text-[50px]">
          <RevealText>A little more order.
          A lot less on your plate.</RevealText>
        </h1>
        <p className="mt-6 max-w-[56ch] text-[15.5px] leading-relaxed text-muted-foreground sm:text-[16.5px]">
          <em className="not-italic text-foreground/90">Mizan</em> (ميزان) is the scale — the
          instrument behind our name. We’re a bookkeeping business focused on helping owners
          keep their records in order, understand their numbers and be ready for tax time.
        </p>
        <p className="mt-5 max-w-[56ch] text-[14.5px] leading-relaxed text-muted-foreground">
          We work with small businesses of every kind — contractors, auto dealers, trucking
          and towing companies, landscapers, restaurants, caterers and retail. You run the business.
          We take care of the bookkeeping, with monthly reports and a private client portal.
        </p>
      </div>

      <div className="marketing-balance relative mx-auto h-[280px] w-full max-w-[460px] sm:h-[400px]">
        <MizanBalance3D className="h-full w-full" />
      </div>
    </section>

    <Section
      eyebrow="How we work"
      title="Careful work. Straightforward communication."
    >
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        {PRINCIPLES.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="surface-panel p-7 sm:p-8"
          >
            <span className="stat-display text-[12px] text-primary">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="headline-editorial mt-5 text-[19px] text-foreground">{p.title}</h3>
            <p className="mt-3.5 text-[13.5px] leading-relaxed text-muted-foreground">{p.body}</p>
          </motion.article>
        ))}
      </div>
    </Section>

    <Section
      eyebrow="Practice profile"
      title="Flat-rate bookkeeping. Personal attention."
      lede="Based in the Philadelphia area, we help small-business owners keep up with their books without adding another job to their day."
    >
      <dl className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.05] sm:grid-cols-3">
        {[
          { k: "Based in", v: "Philadelphia area" },
          { k: "Engagement model", v: "Fixed monthly fee" },
          { k: "Reporting cadence", v: "Monthly close" },
        ].map((item) => (
          <div key={item.k} className="bg-card px-7 py-8">
            <dt className="eyebrow-label">{item.k}</dt>
            <dd
              className="stat-display mt-3 truncate text-[19px] text-foreground"
              title={item.v}
            >
              {item.v}
            </dd>
          </div>
        ))}
      </dl>
    </Section>

    <section className="mx-auto max-w-[1280px] px-5 pb-8 sm:px-8">
      <div className="surface-panel flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
        <div className="min-w-0">
          <h2 className="headline-editorial text-[24px] text-foreground sm:text-[28px]">
            Let’s talk about your business.
          </h2>
          <p className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-muted-foreground">
            Tell us what’s working and what needs attention. We’ll put together a
            flat monthly quote.
          </p>
        </div>
        <Link
          to="/quote"
          className="marketing-cta inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-3 text-[14px] font-medium text-primary-foreground"
        >
          Get a quote
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  </MarketingShell>
);

export default AboutPage;
