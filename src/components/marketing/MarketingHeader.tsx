import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import mizanMark from "@/assets/mizan-mark.png";
import { LoginLink } from "@/components/auth/LoginNav";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
];

const linkClass = "rounded-full px-3.5 py-2 text-[14.5px] transition-colors duration-150 hover:text-foreground";

/** Public site header: a floating frosted pill fixed 16px from the top. */
export const MarketingHeader = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header className="fixed inset-x-4 top-4 z-50">
      <div className="paper-nav mx-auto flex max-w-[1200px] items-center justify-between gap-4 pl-5 pr-2.5">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
          aria-label="Mizan — home"
        >
          <img src={mizanMark} alt="" className="h-8 w-auto shrink-0 object-contain" />
          <span className="flex flex-col leading-none">
            <span className="text-[20px] font-bold tracking-[-0.02em] text-foreground">Mizan</span>
            <span className="mt-1 font-mono text-[8.5px] tracking-[0.16em] t-quiet">BOOKKEEPING</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center lg:flex">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(linkClass, isActive ? "font-medium text-foreground" : "text-muted-foreground")
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/#pricing" className={cn(linkClass, "text-muted-foreground")}>
            Pricing
          </Link>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <LoginLink
            role="bookkeeper"
            className="whitespace-nowrap px-2.5 py-2 text-[13px] text-muted-foreground transition-colors duration-150 hover:text-foreground"
          >
            Bookkeeper login
          </LoginLink>
          <LoginLink role="client" className="btn-paper btn-sm">
            Client login
            <span className="new-pill">New</span>
          </LoginLink>
          <Link to="/quote" className="btn-ink btn-sm">
            Get a quote
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link to="/quote" className="btn-ink btn-sm">
            Get a quote
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground"
          >
            {open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="paper-menu mx-auto mt-2 max-w-[1200px] px-6 pb-5 pt-2 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "border-b border-border py-3.5 text-[16px]",
                    isActive ? "font-medium text-foreground" : "text-muted-foreground",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/#pricing" className="border-b border-border py-3.5 text-[16px] text-muted-foreground">
              Pricing
            </Link>
            <LoginLink
              role="client"
              className="flex items-center gap-2 border-b border-border py-3.5 text-left text-[16px] text-muted-foreground"
            >
              Client login
              <span className="new-pill">New</span>
            </LoginLink>
            <LoginLink role="bookkeeper" className="py-3.5 text-left text-[16px] text-muted-foreground">
              Bookkeeper login
            </LoginLink>
          </nav>
        </div>
      )}
    </header>
  );
};

export default MarketingHeader;
