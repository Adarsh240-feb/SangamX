import { ProcessStep } from "@/lib/types";

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Scope, users & constraints",
    description:
      "We map your product goals, user journeys, and ₹ INR scope before writing a single line of code.",
    details: [
      "Product & Audience Audit",
      "Clear Milestone & ₹ Budget Plan",
      "Technical Feasibility Check",
    ],
  },
  {
    number: "02",
    title: "Architect",
    subtitle: "Design system & data model",
    description:
      "We pair wireframes, typography tokens, and database schemas so design and engineering move as one.",
    details: [
      "Tokens & Component System",
      "API & Schema Blueprint",
      "Interactive Prototype Review",
    ],
  },
  {
    number: "03",
    title: "Engineer",
    subtitle: "Fast, tested full-stack code",
    description:
      "Weekly staging drops in strict TypeScript—responsive across every breakpoint with crisp 60fps motion.",
    details: [
      "Next.js / React Native Build",
      "Performance & Accessibility QA",
      "Weekly Live Preview Links",
    ],
  },
  {
    number: "04",
    title: "Launch",
    subtitle: "Deploy, measure & iterate",
    description:
      "Zero-downtime Vercel or store release, SEO verification, analytics wiring, and clean handover.",
    details: [
      "Core Web Vitals Verification",
      "SEO, Sitemap & OG Setup",
      "Post-Launch Engineering Support",
    ],
  },
];
