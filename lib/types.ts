export interface Project {
  slug: string;
  number: string;
  title: string;
  category: string;
  client: string;
  year: string;
  tagline: string;
  description: string;
  deliverables: string[];
  technologies: string[];
  /** Optional path under /public/projects/... (leave undefined to render the engineered editorial preview card) */
  image?: string;
  /** Warm visual accent tone for the preview frame */
  tone?: "amber" | "espresso" | "sand" | "copper";
  featured: boolean;
  liveUrl?: string;
  stats?: { label: string; value: string }[];
  isPlaceholder?: boolean;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  punchline: string;
  subtitle: string;
  description: string;
  features: string[];
  technologies: string[];
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  projectSlug: string;
}

export interface TechItem {
  name: string;
  category:
    | "Frontend & Web"
    | "Backend & Data"
    | "Motion & 3D"
    | "Cloud & Tooling";
  description: string;
  iconName: string;
  featured?: boolean;
}

export interface ContactSubmission {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  projectType: string;
  budget: string;
  message: string;
  createdAt?: string;
}

export interface FeedbackSubmission {
  id?: string;
  name: string;
  email: string;
  company?: string;
  rating: number;
  category?: string;
  feedback: string;
  createdAt?: string;
}
