import * as Accordion from "@radix-ui/react-accordion";
import { Minus, Plus } from "lucide-react";
import { Section } from "@/components/marketing/Section";

const FAQS = [
  {
    q: "What does the flat fee include?",
    a: "Your transactions categorised, your bank and card accounts reconciled, and a profit & loss, balance sheet and cash flow every month, all in your portal. We agree on exactly what’s covered before we start.",
  },
  {
    q: "Do you do tax returns?",
    a: "No. We keep your books CPA-ready and hand everything to your accountant at tax time.",
  },
  {
    q: "What if my books are behind?",
    a: "We do catch-up bookkeeping: we work through your past statements and bring your records up to date. It’s quoted separately from the monthly fee.",
  },
  {
    q: "How do I see my numbers?",
    a: "In your private client portal. Open your reports, see the detail behind each total and download what you need.",
  },
  {
    q: "Who can see my financial data?",
    a: "Only your login and your bookkeeper.",
  },
  {
    q: "How do we get started?",
    a: "Request a quote. We’ll ask about your accounts and where your books stand, then agree on a flat monthly price.",
  },
];

export const Faq = () => (
  <Section id="faq" eyebrow="Questions" title="Straight answers," accent="before you ask.">
    <Accordion.Root type="single" collapsible className="mt-12 border-t border-border">
      {FAQS.map((f) => (
        <Accordion.Item key={f.q} value={f.q} className="border-b border-border">
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 py-6 text-left text-[20px] font-semibold tracking-[-0.015em] text-foreground transition-colors duration-150 hover:text-primary sm:text-[22px]">
              {f.q}
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-foreground">
                <Plus className="h-5 w-5 group-data-[state=open]:hidden" aria-hidden="true" />
                <Minus className="hidden h-5 w-5 group-data-[state=open]:block" aria-hidden="true" />
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="max-w-[64ch] pb-7 text-[17px] leading-relaxed text-muted-foreground">{f.a}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  </Section>
);

export default Faq;
