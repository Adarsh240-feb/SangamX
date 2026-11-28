"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Send } from "lucide-react";
import { SERVICES } from "@/data/services";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { HoverWatermarkText } from "../ui/HoverWatermarkText";

export function Footer() {
  const pathname = usePathname();

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-background text-cream border-t border-cream/12 pt-20 pb-10 overflow-hidden">
      <div className="container-editorial relative z-10">
        {/* Hytz-Style Centered Invitation + Rotating Circular Badge */}
        <div className="flex flex-col items-center text-center pb-16 border-b border-cream/12">
          <div className="eyebrow-label mb-3">Start a project</div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-[-0.03em] text-cream max-w-xl leading-[1.1]">
            Have a product that deserves to{" "}
            <span className="text-accent font-normal">ship right?</span>
          </h2>

          {/* Rotating Circular Ring CTA */}
          <Link
            href="/contact"
            aria-label="Start a project with SangamX"
            data-cursor="TALK"
            className="group relative my-9 flex h-32 w-32 items-center justify-center rounded-full"
          >
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 h-full w-full animate-spin-slow text-cream/70"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="footer-circle-path"
                  d="M 60, 60 m -46, 0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="8.5"
                fontWeight="700"
                letterSpacing="2.8"
              >
                <textPath href="#footer-circle-path">
                  • START A PROJECT • LET&apos;S BUILD
                </textPath>
              </text>
            </svg>

            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-[#120c07] shadow-[0_12px_32px_rgba(224,122,47,0.3)] transition-transform duration-300 ease-spring group-hover:scale-110">
              <Send className="h-6 w-6 -translate-x-0.5 translate-y-0.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>

          <a
            href={`mailto:${SITE_CONFIG.emails[0]}`}
            className="text-lg sm:text-xl font-medium text-cream/90 hover:text-accent transition-colors"
          >
            {SITE_CONFIG.emails[0]}
          </a>
        </div>

        {/* Navigation & What We Build Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-14 border-b border-cream/12">
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              onClick={handleHomeClick}
              className="inline-flex items-center gap-0.5 text-2xl font-extrabold tracking-[-0.03em] text-cream"
            >
              <span>sangam</span>
              <span className="text-accent">x.</span>
            </Link>
            <p className="text-sm text-muted max-w-sm leading-relaxed">
              A senior developer collective building websites, web applications, mobile apps, and full-stack SaaS platforms in ₹ INR and worldwide.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs text-muted">
              {SITE_CONFIG.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="rounded-pill bg-elevated border border-cream/10 px-3 py-1 hover:border-accent/50 hover:text-cream transition-colors"
                >
                  {phone.label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="eyebrow-label mb-5">Navigation</h3>
            <ul className="space-y-2.5 text-sm font-medium text-muted">
              <li>
                <Link
                  href="/"
                  onClick={handleHomeClick}
                  className="hover:text-cream transition-colors"
                >
                  Home
                </Link>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-cream transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="font-bold text-accent hover:text-accent-hover transition-colors"
                >
                  Start a project
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="eyebrow-label mb-5">What we build</h3>
            <ul className="space-y-2.5 text-sm text-muted">
              {SERVICES.map((service) => (
                <li
                  key={service.id}
                  className="flex items-center justify-between gap-4 border-b border-cream/5 pb-1.5"
                >
                  <span className="text-cream/85">{service.title}</span>
                  <span className="font-mono text-xs text-accent">
                    {service.number}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Big Wordmark Watermark */}
        <div className="py-8 border-b border-cream/12 text-center">
          <HoverWatermarkText />
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <div>
            &copy; {SITE_CONFIG.year} {SITE_CONFIG.name}. All rights reserved.
          </div>
          <div className="font-mono text-xs text-muted">
            {SITE_CONFIG.location} · {SITE_CONFIG.currency}
          </div>
        </div>
      </div>
    </footer>
  );
}
