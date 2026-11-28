/**
 * ============================================================================
 * SANGAMX CENTRAL SITE CONFIGURATION
 * Edit navigation, hero copy, collective story, contact info, and footer links.
 * ============================================================================
 */

export const SITE_CONFIG = {
  name: "SangamX",
  wordmark: "SANGAMX",
  url: "https://sangam-x.vercel.app",
  location: "India · Remote Worldwide",
  currency: "₹ INR",
  year: 2026,
  tagline: "Developer Collective · Engineered in India, Shipped Worldwide",
  emails: [
    "sarthaksjc2003@gmail.com",
    "kesahrwaniadarsh24@gmail.com",
  ],
  phones: [
    { label: "+91 95652 66758", href: "tel:+919565266758" },
    { label: "+91 93058 55671", href: "tel:+919305855671" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "X / Twitter", href: "https://x.com" },
  ],
};

export const NAV_LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#tech", label: "Tech" },
  { href: "/#about", label: "About" },
  { href: "/feedback", label: "Feedback" },
];

export const HERO_COPY = {
  eyebrow: "Developer collective · Pricing in ₹ INR",
  line1: "We build websites &",
  highlightWord: "applications",
  line2: "that transform brands.",
  subtitle: "Developer collective · Websites, apps & SaaS in ₹ INR",
  primaryCta: { label: "Explore work", href: "/#work" },
  secondaryCta: { label: "Our services", href: "/#services" },
  orbitalNodes: [
    "Web & Apps",
    "Mobile",
    "SaaS",
    "UI / UX",
    "Motion",
    "Cloud",
  ],
};

export const ABOUT_CONTENT = {
  eyebrow: "About the collective",
  title: "Engineers first. Designers at heart.",
  highlight: "Built to ship.",
  paragraphs: [
    "SangamX is a tight-knit developer collective—never a bloated agency.",
    "Direct engineer access, transparent ₹ INR scopes, and sub-second craft.",
  ],
  tags: ["Direct Engineer Access", "₹ INR Pricing", "90+ Lighthouse"],
  pillars: [
    {
      number: "01",
      title: "Systems Over Templates",
      desc: "Custom layouts, tokens, and APIs built around your product.",
    },
    {
      number: "02",
      title: "Speed Is a Feature",
      desc: "Sub-second routes, lean bundles, and crisp Core Web Vitals.",
    },
    {
      number: "03",
      title: "Tactile Motion",
      desc: "60fps scroll choreography with full reduced-motion support.",
    },
    {
      number: "04",
      title: "Built to Scale",
      desc: "Strict TypeScript and clean schemas your team can own.",
    },
  ],
  metrics: [
    { value: "15+", label: "Products Shipped" },
    { value: "<1.2s", label: "Target LCP" },
    { value: "100%", label: "Engineer-Led Builds" },
    { value: "₹ INR", label: "Clear Fixed Scopes" },
  ],
};

export const PROJECT_TYPES = [
  "Websites & Web Apps",
  "Mobile Applications",
  "Full-Stack SaaS Platforms",
  "UI/UX & Design Systems",
  "Interactive Experiences",
];

export const BUDGET_RANGES = [
  "₹15,000 – ₹30,000",
  "₹30,000 – ₹75,000",
  "₹75,000 – ₹1,50,000",
  "₹1,50,000+",
];
