import { ReactNode, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import mizanMark from "@/assets/mizan-mark.png";
import { MarketingHeader } from "./MarketingHeader";
import { LoginLink, LoginRole } from "@/components/auth/LoginNav";
import { SmoothScroll } from "./experience/SmoothScroll";

type FooterLink = { to?: string; href?: string; role?: LoginRole; label: string; mono?: boolean };

const COLUMNS: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Services",
    links: [
      { to: "/services#monthly", label: "Monthly bookkeeping" },
      { to: "/services#reconciliation", label: "Bank & card reconciliation" },
      { to: "/services#statements", label: "Financial statements" },
      { to: "/services#catchup", label: "Catch-up bookkeeping" },
    ],
  },
  {
    heading: "Company",
    links: [
      { to: "/", label: "Home" },
      { to: "/about", label: "About" },
      { to: "/#pricing", label: "Pricing" },
      { to: "/quote", label: "Get a quote" },
    ],
  },
  {
    heading: "Client access",
    links: [
      { role: "client", label: "Client login" },
      { role: "bookkeeper", label: "Bookkeeper login" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { href: "mailto:info@mizanusa.com", label: "info@mizanusa.com" },
      { href: "tel:+14453068155", label: "+1 445-306-8155", mono: true },
      { href: "https://mizanusa.com", label: "mizanusa.com" },
    ],
  },
];

const footerLink = "text-left text-[15px] text-white/75 transition-colors duration-150 hover:text-white";

export const MarketingFooter = () => (
  <footer className="paper-footer paper-dark mt-[88px] lg:mt-[140px]">
    <div className="relative z-[1] mx-auto max-w-[1200px] px-5 pb-[20vw] pt-16 sm:px-8 lg:pt-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_2.8fr]">
        <div className="max-w-[34ch]">
          <div className="flex items-center gap-2.5">
            <img src={mizanMark} alt="" className="h-8 w-auto object-contain" />
            <span className="text-[20px] font-bold tracking-[-0.02em] text-white">Mizan</span>
          </div>
          <p className="mt-5 text-[15px] leading-relaxed">
            Monthly bookkeeping for small businesses. Clear records, useful reports and one flat
            monthly fee.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          {COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading} className="min-w-0">
              <span className="eyebrow-label">{col.heading}</span>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label} className="min-w-0 break-words">
                    {l.role ? (
                      <LoginLink role={l.role} className={footerLink}>
                        {l.label}
                      </LoginLink>
                    ) : l.href ? (
                      <a href={l.href} className={`${footerLink} ${l.mono ? "num text-[14px]" : ""}`}>
                        {l.label}
                      </a>
                    ) : (
                      <Link to={l.to!} className={footerLink}>
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="mt-16 h-px bg-white/10" />
      <p className="mt-6 text-[13px] text-white/60">
        © <span className="num">2026</span> Mizan. Bookkeeping services. Mizan does not prepare tax
        returns.
      </p>
    </div>
    <span className="footer-wordmark" aria-hidden="true">
      Mizan
    </span>
  </footer>
);

/** Scrolls to the element named by the URL hash (e.g. /#pricing) under the fixed header. */
const useHashScroll = () => {
  const { hash, key } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = window.setTimeout(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 96 });
    }, 60);
    return () => window.clearTimeout(id);
  }, [hash, key]);
};

/** Shared chrome for every public marketing route. Owns the scoped "Ledger paper" theme. */
export const MarketingShell = ({ children }: { children: ReactNode }) => {
  useHashScroll();
  return (
    <MotionConfig reducedMotion="user">
      <div className="theme-paper paper-page relative min-h-screen overflow-x-clip">
        <SmoothScroll />
        <MarketingHeader />
        <main>{children}</main>
        <MarketingFooter />
      </div>
    </MotionConfig>
  );
};

export default MarketingShell;
