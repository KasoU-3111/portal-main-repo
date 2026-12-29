import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

interface Props {
  onOpenPortal: () => void;
}

export const Navbar: React.FC<Props> = ({ onOpenPortal }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Understanding IBD", href: "/understanding" },
    { label: "Treatment & Living", href: "/management" },
    { label: "Research", href: "/research" },
    { label: "Resources", href: "/resources" },
    { label: "Find a Specialist", href: "/specialists" },
  ];

  const isActive = (href: string) =>
    href === "/"
      ? location.pathname === "/"
      : location.pathname === href ||
        location.pathname.startsWith(`${href}/`) ||
        (href === "/management" &&
          (location.pathname.startsWith("/treatment/") ||
            location.pathname.startsWith("/living/")));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6" aria-label="Main navigation">
        <Link to="/" className="flex items-baseline gap-2" onClick={() => setMobileOpen(false)}>
          <span className="font-display text-lg font-semibold tracking-tight text-ink">IBD Knowledge Hub</span>
          <span className="hidden text-[10px] uppercase tracking-[0.2em] text-mist sm:inline">Atlas Edition</span>
        </Link>

        <div className="hidden items-center gap-6 text-[13px] font-medium lg:flex">
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                to={item.href}
                aria-current={
                  active ? (location.pathname === item.href ? "page" : "location") : undefined
                }
                className={`transition-colors ${
                  active ? "text-accent font-semibold border-b-2 border-accent pb-1" : "text-ink/70 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-md bg-ink px-3.5 py-1.5 text-xs font-medium text-paper hover:bg-ink-2 transition-colors"
            onClick={onOpenPortal}
          >
            Portal Login
          </button>
          <button
            type="button"
            className="p-1 text-ink lg:hidden"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div id="mobile-navigation" className="border-t border-line bg-paper px-4 py-4 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={
                  isActive(item.href)
                    ? location.pathname === item.href
                      ? "page"
                      : "location"
                    : undefined
                }
                className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                  isActive(item.href) ? "bg-paper-2 text-accent" : "text-ink/75 hover:bg-paper-2 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};