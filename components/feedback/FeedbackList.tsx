"use client";

import { useEffect, useState } from "react";
import { Clock, Star } from "lucide-react";
import { subscribeToFeedbacks } from "@/lib/firebase";
import { FeedbackSubmission } from "@/lib/types";

const SAMPLE_FEEDBACKS: FeedbackSubmission[] = [
  {
    id: "sample-1",
    name: "Aarav Mehta",
    company: "Link2Logistics (Sample)",
    email: "aarav@example.com",
    rating: 5,
    category: "Full-Stack SaaS Platforms",
    feedback:
      "SangamX replaced a sluggish legacy dashboard with a sub-second Next.js app. Clear weekly drops and code our team could immediately own.",
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: "sample-2",
    name: "Neha Kulkarni",
    company: "Vynco Technologies (Sample)",
    email: "neha@example.com",
    rating: 5,
    category: "Mobile Applications",
    feedback:
      "Working directly with the engineers saved weeks of back-and-forth. Our mobile build shipped cleanly on schedule.",
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: "sample-3",
    name: "Rohan Verma",
    company: "Founder Studio (Sample)",
    email: "rohan@example.com",
    rating: 5,
    category: "Websites & Web Apps",
    feedback:
      "The typography, motion polish, and loading speed transformed how enterprise buyers perceive our product from the first scroll.",
    createdAt: new Date(Date.now() - 86400000 * 8).toISOString(),
  },
];

export function FeedbackList() {
  const [feedbacks, setFeedbacks] =
    useState<FeedbackSubmission[]>(SAMPLE_FEEDBACKS);
  const [filterRating, setFilterRating] = useState<number | "ALL">("ALL");

  useEffect(() => {
    const unsubscribe = subscribeToFeedbacks((liveItems) => {
      if (liveItems && liveItems.length > 0) {
        setFeedbacks(liveItems);
      } else {
        setFeedbacks(SAMPLE_FEEDBACKS);
      }
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const displayedFeedbacks = feedbacks.filter((item) => {
    if (filterRating === "ALL") return true;
    return item.rating === filterRating;
  });

  const totalReviews = feedbacks.length;
  const avgRating =
    totalReviews > 0
      ? (
          feedbacks.reduce((acc, curr) => acc + curr.rating, 0) / totalReviews
        ).toFixed(1)
      : "5.0";

  return (
    <div className="mt-16 space-y-8">
      {/* Live Stream Summary Bar */}
      <div className="rounded-card bg-elevated border border-cream/12 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5 text-center md:text-left">
          <div className="flex flex-col items-center justify-center rounded-2xl bg-background border border-accent/30 px-5 py-3.5">
            <span className="condensed-display text-4xl text-cream">
              {avgRating}
            </span>
            <div className="flex items-center gap-0.5 mt-1 text-accent">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-3 h-3 fill-accent text-accent" />
              ))}
            </div>
            <span className="font-mono text-[10px] text-muted uppercase mt-1">
              Average
            </span>
          </div>

          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="font-mono text-[11px] font-bold text-accent uppercase tracking-widest">
                Live Community Stream
              </span>
            </div>
            <h2 className="text-xl font-extrabold tracking-tight text-cream">
              Client &amp; Community Feedback
            </h2>
            <p className="text-xs text-muted mt-1">
              Synced directly with Firebase Firestore.
            </p>
          </div>
        </div>

        {/* Rating Filter Pills */}
        <div className="flex items-center gap-2 flex-wrap justify-center">
          <button
            type="button"
            onClick={() => setFilterRating("ALL")}
            className={`rounded-pill px-4 py-1.5 font-mono text-xs font-semibold transition-all border ${
              filterRating === "ALL"
                ? "bg-accent text-[#120c07] border-accent font-bold"
                : "bg-background text-muted border-cream/15 hover:border-cream/40 hover:text-cream"
            }`}
          >
            ALL ({totalReviews})
          </button>
          {[5, 4, 3, 2, 1].map((r) => (
            <button
              type="button"
              key={r}
              onClick={() => setFilterRating(r)}
              className={`rounded-pill px-3.5 py-1.5 font-mono text-xs font-semibold transition-all flex items-center gap-1 border ${
                filterRating === r
                  ? "bg-cream text-[#120c07] border-cream font-bold"
                  : "bg-background text-muted border-cream/15 hover:border-cream/40 hover:text-cream"
              }`}
            >
              <span>{r}</span>
              <Star className="w-3 h-3 fill-current" />
            </button>
          ))}
        </div>
      </div>

      {/* Feedback Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {displayedFeedbacks.map((item, idx) => {
          const dateFormatted = item.createdAt
            ? new Date(item.createdAt).toLocaleDateString("en-IN", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })
            : "Recent";

          const initials = item.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

          return (
            <article
              key={item.id || idx}
              className="rounded-card bg-elevated border border-cream/12 hover:border-accent/50 transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-accent">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= item.rating
                            ? "fill-accent text-accent"
                            : "text-cream/15 fill-none"
                        }`}
                      />
                    ))}
                  </div>

                  {item.category && (
                    <span className="rounded-pill bg-background border border-cream/12 px-3 py-0.5 font-mono text-[10px] font-semibold text-accent">
                      {item.category}
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-base text-cream/90 leading-relaxed">
                  &ldquo;{item.feedback}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-cream/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent text-[#120c07] flex items-center justify-center text-xs font-extrabold">
                    {initials}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-cream">
                      {item.name}
                    </div>
                    <div className="font-mono text-xs text-muted">
                      {item.company || "Community Reviewer"}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 font-mono text-[11px] text-subtle">
                  <Clock className="w-3 h-3" />
                  <span>{dateFormatted}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
