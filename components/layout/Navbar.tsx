"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Cpu,
  Layers,
  Menu,
  MessageSquare,
  Users,
  X,
} from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { PillButton } from "../ui/PillButton";

const mobileIcons = [Briefcase, Layers, Cpu, Users, MessageSquare];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 36);
          ticking = false;
        });
        ticking = true;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: shouldReduceMotion ? "auto" : "smooth" });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 left-0 right-0 z-40 h-[68px] md:h-20 transition-all duration-300 ease-expo ${
          scrolled
            ? "bg-background/80 backdrop-blur-md border-b border-cream/10"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 md:px-7">
          {/* Left Wordmark */}
          <Link
            href="/"
            onClick={handleLogoClick}
            data-cursor="HOME"
            className="group inline-flex items-center gap-0.5 text-[24px] md:text-[28px] font-extrabold tracking-[-0.03em] text-cream"
          >
            <span>sangam</span>
            <span className="text-accent transition-transform duration-300 ease-spring group-hover:scale-110 group-hover:rotate-6">
              x.
            </span>
          </Link>

          {/* Center Detached Pill Navigation (Hytz signature) */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-2"
          >
            {NAV_LINKS.map((link) => {
              const isRouteActive =
                link.href !== "/" &&
                !link.href.startsWith("/#") &&
                pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  data-cursor="GO"
                  className={`rounded-pill px-5 py-2 text-[15px] font-bold transition-all duration-250 ease-expo ${
                    isRouteActive
                      ? "bg-cream text-background shadow-md"
                      : "bg-surface/95 text-cream/90 border border-cream/10 hover:bg-pill hover:text-cream hover:border-cream/25"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA + Mobile/Tablet Trigger */}
          <div className="flex items-center gap-2.5">
            <div className="hidden lg:block">
              <PillButton
                href="/contact"
                label="Start a project"
                variant="dark"
                size="sm"
                dataCursor="INQUIRE"
              />
            </div>

            <div className="lg:hidden">
              <PillButton
                href="/contact"
                label="Start a project"
                variant="dark"
                size="sm"
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full bg-surface text-cream border border-cream/15 hover:border-accent/50 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Floating Card Dropdown Menu (Hytz-style) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-30 bg-black/65 backdrop-blur-sm lg:hidden pt-[76px] px-4 pb-6"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.nav
              aria-label="Mobile Navigation"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="rounded-card bg-elevated border border-cream/15 shadow-2xl overflow-hidden"
            >
              <div className="divide-y divide-cream/10">
                {NAV_LINKS.map((link, idx) => {
                  const Icon = mobileIcons[idx] || ArrowUpRight;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between px-6 py-4 text-lg font-bold text-cream hover:bg-surface/80 hover:text-accent transition-colors"
                    >
                      <span>{link.label}</span>
                      <Icon className="h-5 w-5 text-muted" />
                    </Link>
                  );
                })}
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-6 py-4 text-lg font-bold text-accent hover:bg-surface/80 transition-colors"
                >
                  <span>Contact</span>
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
              </div>
              <div className="bg-background/70 px-6 py-3.5 flex items-center justify-between text-xs text-muted border-t border-cream/10">
                <span>{SITE_CONFIG.location}</span>
                <span className="font-mono text-accent">{SITE_CONFIG.currency}</span>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
