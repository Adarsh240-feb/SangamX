import { Service } from "@/lib/types";

/**
 * Core 5 SangamX Services (01–05).
 * Keep aligned with Footer "What we build" and Contact form options.
 */
export const SERVICES: Service[] = [
  {
    id: "websites-web-apps",
    number: "01",
    title: "Websites & Web Apps",
    punchline: "Pages that load fast and convert.",
    subtitle: "Marketing sites, portals & custom Next.js builds",
    description:
      "Bespoke websites and web applications engineered for sub-second speed, crisp SEO, and unmistakable brand presence.",
    features: [
      "Custom App Router Architecture",
      "Responsive Mobile-First Layouts",
      "Technical SEO & Structured Metadata",
      "CMS & Content Config Integration",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    deliverables: ["Production Web App", "SEO & OG Setup", "Vercel Deployment"],
  },
  {
    id: "mobile-applications",
    number: "02",
    title: "Mobile Applications",
    punchline: "Pocket-sized speed on iOS & Android.",
    subtitle: "Cross-platform mobile apps built to feel native",
    description:
      "Smooth, offline-resilient mobile applications connected to real-time cloud backends and clean Play Store / App Store pipelines.",
    features: [
      "Native-Feel Gestures & Navigation",
      "Real-Time Sync & Push Alerts",
      "Offline-First Local Caching",
      "Store Release & Telemetry Setup",
    ],
    technologies: ["React Native", "Expo", "TypeScript", "Firebase"],
    deliverables: ["iOS / Android Builds", "API Integration", "Store Listing Prep"],
  },
  {
    id: "saas-platforms",
    number: "03",
    title: "Full-Stack SaaS Platforms",
    punchline: "Software people actually pay for.",
    subtitle: "Multi-tenant dashboards, auth & ₹ INR billing",
    description:
      "End-to-end product engineering—from database modeling and role-based access to Razorpay/Stripe subscriptions and live analytics.",
    features: [
      "Role-Based Auth & Workspaces",
      "Razorpay / Stripe Billing Flows",
      "Real-Time Dashboards & Webhooks",
      "Scalable API & Database Design",
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL / MongoDB", "Razorpay"],
    deliverables: ["Full-Stack SaaS MVP", "Auth & Billing", "Admin Controls"],
  },
  {
    id: "ui-ux-design-systems",
    number: "04",
    title: "UI/UX & Design Systems",
    punchline: "Interfaces with a point of view.",
    subtitle: "Tokenized component libraries & product UX",
    description:
      "Cohesive visual systems, typography scales, and reusable Figma-to-code component kits that make every screen feel effortless.",
    features: [
      "Design Tokens & Type Hierarchy",
      "Accessible Component Primitives",
      "Interactive Clickable Prototypes",
      "Conversion-Focused User Flows",
    ],
    technologies: ["Figma", "Design Tokens", "Radix / Tailwind", "WCAG AA"],
    deliverables: ["Design System", "Token Spec", "Production UI Kit"],
  },
  {
    id: "interactive-experiences",
    number: "05",
    title: "Interactive Experiences",
    punchline: "Motion that earns attention.",
    subtitle: "Scroll storytelling, micro-interactions & launches",
    description:
      "Scroll-choreographed product launches and tactile web moments engineered at 60fps with full reduced-motion accessibility.",
    features: [
      "Scroll-Triggered Choreography",
      "Smooth Lenis + Framer Motion",
      "60fps GPU-Composited Transitions",
      "Prefers-Reduced-Motion Support",
    ],
    technologies: ["Framer Motion", "Lenis", "GSAP", "Three.js"],
    deliverables: ["Launch Microsite", "Motion Library", "Performance Audit"],
  },
];
