import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Tell SangamX about your website, web app, SaaS platform, or mobile app. Transparent ₹ INR pricing and direct engineer access.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactForm />;
}
