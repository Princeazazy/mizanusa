import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FadeUp } from "@/components/marketing/experience/Reveal";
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
    <section className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 pt-[136px] sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pt-[176px]">
      <FadeUp className="min-w-0">
        <span className="eyebrow mb-6">About Mizan</span>
        <h1 className="display-1">
          A little more order. <span className="serif-accent">A lot less on your plate.</span>
        </h1>
        <p className="mt-8 max-w-[56ch] text-[18px] leading-relaxed text-muted-foreground">
          <em className="not-italic font-medium text-foreground">Mizan</em> (ميزان) is the scale — the
          instrument behind our name. We’re a bookkeeping business focused on helping owners
          keep their records in order, understand their numbers and be ready for tax time.
        </p>
        <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-muted-foreground">
          We work with small businesses of every kind — contractors, auto dealers, trucking
          and towing companies, landscapers, restaurants, caterers and retail. You run the business.
          We take care of the bookkeeping, with monthly reports and a private client portal.
        </p>
      </FadeUp>

      <div className="stage-card paper-dark !min-h-0 w-full items-center justify-center p-6">
        <div className="marketing-balance relative mx-auto h-[300px] w-full max-w-[460px] sm:h-[420px]">
          <MizanBalance3D className="h-full w-full" />
        </div>
      </div>
    </section>

    <Section
      eyebrow="How we work"
      title="Careful work."
      accent="Straightforward communication."
    >
      <FadeUp className="mt-14">
        <ol className="grid-ruled grid-cols-1 md:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <li key={p.title} className="p-8 sm:p-10">
              <span className="num text-[22px] t-gold">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="headline-editorial mt-5 text-[24px]">{p.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ol>
      </FadeUp>
    </Section>

    <Section
      eyebrow="Practice profile"
      title="Flat-rate bookkeeping."
      accent="Personal attention."
      lede="Based in the Philadelphia area, we help small-business owners keep up with their books without adding another job to their day."
    >
      <dl className="grid-ruled mt-12 grid-cols-1 sm:grid-cols-3">
        {[
          { k: "Based in", v: "Philadelphia area" },
          { k: "Engagement model", v: "Fixed monthly fee" },
          { k: "Reporting cadence", v: "Monthly close" },
        ].map((item) => (
          <div key={item.k} className="px-7 py-8">
            <dt className="eyebrow-label">{item.k}</dt>
            <dd
              className="mt-3 truncate text-[22px] font-semibold tracking-[-0.02em] text-foreground"
              title={item.v}
            >
              {item.v}
            </dd>
          </div>
        ))}
      </dl>
    </Section>

    <Section align="center" title="Let’s talk about" accent="your business.">
      <div className="mx-auto max-w-[58ch] text-center">
        <p className="mt-6 text-[17px] leading-relaxed text-muted-foreground">
          Tell us what’s working and what needs attention. We’ll put together a flat monthly quote.
        </p>
        <Link to="/quote" className="btn-ink mt-9">
          Get a quote
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  </MarketingShell>
);

export default AboutPage;
