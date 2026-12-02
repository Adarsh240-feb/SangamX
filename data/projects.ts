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
      "Sample case — Real-time warehouse telemetry, automated dispatch, and live inventory sync.",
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
      "Sample case — Cultural booking portal for boat reservations, rituals, and ₹ INR checkout.",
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
      "Sample case — Conference platform with speaker lineups, tracks, and instant RSVPs.",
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
      "Sample case — Offline-resilient Android utility app with real-time cloud sync.",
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
    title: "UIT-MAP",
    category: "Backend · Academic Evaluation",
    client: "United Institute of Technology",
    year: "2025",
    tagline: "40% less manual grading time across ~200 final-year students yearly.",
    description:
      "Institution-approved virtual project diary & rubric evaluation platform digitizing final-year project grading for ~200 students every year.",
    deliverables: [
      "Virtual Project Diary",
      "Rubric Evaluation System",
      "Faculty Grading Workflow",
    ],
    technologies: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    tone: "amber",
    featured: true,
    liveUrl: "https://uitmap.hridyesh.com/",
    stats: [
      { label: "Less Manual Grading", value: "40%" },
      { label: "Students / Year", value: "~200" },
    ],
    isPlaceholder: false,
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
      "Sample case — High-concurrency fest portal powering 10,000+ registrations and QR passes.",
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
