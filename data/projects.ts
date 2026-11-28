import { Project } from "@/lib/types";

/**
 * ============================================================================
 * EDITABLE CASE STUDIES CONFIG (PLACEHOLDER / SAMPLE SHOWCASE DATA)
 * ----------------------------------------------------------------------------
 * Replace or extend entries below with your verified client case studies.
 * - Add screenshot files to /public/projects/<slug>.png and set `image`.
 * - Set `isPlaceholder: false` once verified client metrics/copy are final.
 * ============================================================================
 */
export const PROJECTS: Project[] = [
  {
    slug: "link2logistics",
    number: "01",
    title: "Link2Logistics",
    category: "Full-Stack SaaS · Logistics",
    client: "Link2Logistics (Sample Case)",
    year: "2026",
    tagline: "Real-time fleet & warehouse telemetry at <50ms latency.",
    description:
      "Placeholder case study — Enterprise warehouse and dispatch platform engineered with live inventory streams, automated routing, and a dark control room UI.",
    deliverables: [
      "Next.js App Router Platform",
      "WebSocket Telemetry Feed",
      "Dispatch & Inventory Dashboard",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "WebSockets"],
    tone: "amber",
    featured: true,
    liveUrl: "https://www.link2logistics.com/",
    stats: [
      { label: "Latency", value: "<50ms" },
      { label: "Ops Gain", value: "+160%" },
    ],
    isPlaceholder: true,
  },
  {
    slug: "sangam-darshan",
    number: "02",
    title: "Sangam Darshan",
    category: "Web Platform · Cultural Tourism",
    client: "Sangam Darshan (Sample Case)",
    year: "2026",
    tagline: "Transparent pilgrimage & boat reservations built for scale.",
    description:
      "Placeholder case study — Warm cultural booking web app simplifying ritual packages, boat reservations, and curated Prayagraj heritage guides with ₹ INR checkout.",
    deliverables: [
      "Custom Booking Engine",
      "Razorpay / Stripe Checkout",
      "Mobile-First Itinerary Guide",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Razorpay"],
    tone: "copper",
    featured: true,
    liveUrl: "https://sangamdarshan.com/",
    stats: [
      { label: "Pilgrims", value: "15K+" },
      { label: "Satisfaction", value: "98%" },
    ],
    isPlaceholder: true,
  },
  {
    slug: "gdg-prayagraj",
    number: "03",
    title: "GDG Prayagraj",
    category: "Community Platform · DevFest",
    client: "GDG Community (Sample Case)",
    year: "2026",
    tagline: "DevFest schedules, speaker lineups & instant RSVPs.",
    description:
      "Placeholder case study — High-concurrency conference portal uniting regional developers, speaker tracks, and live event updates on Firebase and Next.js.",
    deliverables: [
      "Conference Web App",
      "Speaker & Track Explorer",
      "Live RSVP Integration",
    ],
    technologies: ["Next.js", "Firebase", "Framer Motion", "TypeScript"],
    tone: "espresso",
    featured: true,
    liveUrl: "https://gdgprayagraj.com/",
    stats: [
      { label: "Attendees", value: "1,200+" },
      { label: "Reach", value: "5,000+" },
    ],
    isPlaceholder: true,
  },
  {
    slug: "vynco-app",
    number: "04",
    title: "Vynco Mobile",
    category: "Mobile Application · Android",
    client: "Vynco Technologies (Sample Case)",
    year: "2025",
    tagline: "Offline-capable utility app shipped to 10,000+ Play Store users.",
    description:
      "Placeholder case study — Lean React Native mobile client backed by cloud REST APIs, real-time sync, and low-memory performance across Android devices.",
    deliverables: [
      "Android Mobile App",
      "Cloud Sync Backend",
      "Push Notification Pipeline",
    ],
    technologies: ["React Native", "Node.js", "Firebase", "REST API"],
    tone: "sand",
    featured: true,
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.vynco.app&pcampaignid=web_share",
    stats: [
      { label: "Downloads", value: "10K+" },
      { label: "Rating", value: "4.8★" },
    ],
    isPlaceholder: true,
  },
  {
    slug: "uit-map",
    number: "05",
    title: "UIT Campus Map",
    category: "Interactive Experience · Geospatial",
    client: "UIT Campus (Sample Case)",
    year: "2025",
    tagline: "Instant turn-by-turn campus routing and building search.",
    description:
      "Placeholder case study — Interactive geospatial campus directory enabling students and guests to search departments and navigate buildings effortlessly.",
    deliverables: [
      "Interactive Map UI",
      "Instant Route Search",
      "Mobile Web Navigation",
    ],
    technologies: ["React", "Next.js", "Leaflet", "Framer Motion"],
    tone: "amber",
    featured: true,
    liveUrl: "https://uitmap.com/",
    stats: [
      { label: "Coverage", value: "100%" },
      { label: "Search", value: "Instant" },
    ],
    isPlaceholder: true,
  },
  {
    slug: "udaan-ugi",
    number: "06",
    title: "Udaan UGI Portal",
    category: "Web App · High-Concurrency Events",
    client: "UGI Fest (Sample Case)",
    year: "2025",
    tagline: "10,000+ student registrations & digital passes under peak load.",
    description:
      "Placeholder case study — Flagship festival platform managing 40+ technical and cultural events with instant filtering, live schedules, and QR pass generation.",
    deliverables: [
      "Fest Registration Portal",
      "Digital Pass Generator",
      "Live Schedule Timeline",
    ],
    technologies: ["Next.js", "Node.js", "MongoDB", "Tailwind CSS"],
    tone: "copper",
    featured: true,
    liveUrl: "https://udaan-ugi.vercel.app/",
    stats: [
      { label: "Registrations", value: "10K+" },
      { label: "Events", value: "40+" },
    ],
    isPlaceholder: true,
  },
];
