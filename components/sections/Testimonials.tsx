"use client";

import { useEffect, useState } from "react";
import { Quote, Star } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { PillButton } from "../ui/PillButton";
import { subscribeToFeedbacks } from "@/lib/firebase";
import { FeedbackSubmission } from "@/lib/types";

const FALLBACK_TESTIMONIALS: FeedbackSubmission[] = [
  {
    id: "fallback-1",
    name: "Aarav Mehta",
    company: "Link2Logistics (Sample)",
    email: "aarav@example.com",
    rating: 5,
    category: "Full-Stack SaaS",
    feedback:
      "SangamX replaced a sluggish legacy dashboard with a sub-second Next.js app. Clear weekly drops, zero fluff, and code our team could immediately own.",
  },
  {
    id: "fallback-2",
    name: "Neha Kulkarni",
    company: "Vynco Technologies (Sample)",
    email: "neha@example.com",
    rating: 5,
    category: "Mobile Application",
    feedback:
      "Working directly with the engineers saved weeks of back-and-forth. Our Android app shipped on schedule with rock-solid sync and crisp UI.",
  },
  {
    id: "fallback-3",
    name: "Rohan Verma",
    company: "Founder Studio (Sample)",
    email: "rohan@example.com",
    rating: 5,
    category: "Websites & Web Apps",
    feedback:
      "The typography, motion polish, and loading speed transformed how enterprise buyers perceive our product from the first scroll.",
  },
];

export function Testimonials() {
  const [feedbacks, setFeedbacks] = useState<FeedbackSubmission[]>(
    FALLBACK_TESTIMONIALS
  );

  useEffect(() => {
    const unsubscribe = subscribeToFeedbacks((items) => {
      if (items && items.length > 0) {
        setFeedbacks(items);
      } else {
        setFeedbacks(FALLBACK_TESTIMONIALS);
      }
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  return (
    <section
      id="testimonials"
      className="relative py-24 md:py-32 bg-background"
    >
      <div className="container-editorial">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <SectionHeading
            tag="Client feedback"
            title="Words from founders"
            highlight="who shipped."
            description="Verified project feedback synced live from our community page."
            className="mb-0"
          />

          <div className="shrink-0">
            <PillButton
              href="/feedback"
              label="Share feedback"
              variant="outline"
              size="md"
              dataCursor="REVIEW"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {feedbacks.slice(0, 6).map((item, idx) => {
            const initials = item.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <Reveal
                key={item.id || idx}
                direction="up"
                delay={0.05 * idx}
                className="flex h-full"
              >
                <article className="flex h-full w-full flex-col justify-between rounded-card bg-elevated border border-cream/12 p-7 transition-all duration-300 ease-expo hover:-translate-y-1 hover:border-accent/50">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <Quote className="w-7 h-7 text-accent/60" />
                      <div
                        className="flex items-center gap-1 text-accent"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3.5 h-3.5 ${
                              star <= item.rating
                                ? "fill-accent text-accent"
                                : "text-cream/15 fill-none"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-base text-cream/90 leading-relaxed font-normal">
                      &ldquo;{item.feedback}&rdquo;
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-cream/10 flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-extrabold text-[#120c07]">
                      {initials}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-cream">
                        {item.name}
                      </div>
                      <div className="font-mono text-[11px] text-muted">
                        {item.company || "Verified Client"}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
