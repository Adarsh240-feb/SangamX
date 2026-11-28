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
  subtitle:
    "Senior engineers building fast web apps, SaaS products, and mobile experiences. Zero agency bloat. Code that ships and converts.",
  primaryCta: { label: "Explore work", href: "/#work" },
  secondaryCta: { label: "Our services", href: "/#services" },
  orbitalNodes: [
    "Websites & Web Apps",
    "Mobile Applications",
    "Full-Stack SaaS",
    "UI/UX Systems",
    "Interactive Motion",
  ],
};

export const ABOUT_CONTENT = {
  eyebrow: "About the collective",
  title: "Engineers first. Designers at heart.",
  highlight: "Built to ship.",
  paragraphs: [
    "SangamX is a tight-knit collective of full-stack developers, UI engineers, and product builders—not a bloated marketing agency.",
    "You work directly with the engineers writing your code. Transparent ₹ INR milestones, sub-second performance, and craft you can feel on every tap.",
  ],
  tags: ["Direct Engineer Access", "₹ INR Transparent Pricing", "90+ Lighthouse Target"],
  pillars: [
    {
      number: "01",
      title: "Systems Over Templates",
      desc: "Every layout, token, and API route is architected specifically for your product—never skinned from a generic theme.",
    },
    {
      number: "02",
      title: "Speed Is a Feature",
      desc: "Sub-second page transitions, lean bundles, and clean Core Web Vitals baked in from commit one.",
    },
    {
      number: "03",
      title: "Tactile Motion",
      desc: "Intentional micro-interactions and scroll choreography that feel responsive without ever blocking usability.",
    },
    {
      number: "04",
      title: "Built to Scale",
      desc: "Strict TypeScript, clean schemas, and maintainable components your future team will actually enjoy owning.",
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
