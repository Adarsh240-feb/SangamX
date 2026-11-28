import type { Metadata } from "next";
import { FeedbackSection } from "@/components/feedback/FeedbackSection";

export const metadata: Metadata = {
  title: "Client & Community Feedback",
  description:
    "Read real-time client reviews and share your experience with the SangamX engineering collective.",
  alternates: {
    canonical: "/feedback",
  },
};

export default function FeedbackPage() {
  return <FeedbackSection />;
}
