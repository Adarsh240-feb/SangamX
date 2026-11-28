"use client";

import { useState, useRef } from "react";
import { AlertCircle, CheckCircle2, Send, Star } from "lucide-react";
import { addFeedbackSubmission } from "@/lib/firebase";
import { FeedbackList } from "./FeedbackList";
import { PROJECT_TYPES } from "@/data/site";

const initialFeedbackState = {
  name: "",
  email: "",
  company: "",
  rating: 5,
  category: PROJECT_TYPES[0],
  feedback: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function FeedbackSection() {
  const [formData, setFormData] = useState(initialFeedbackState);
  const [honeypot, setHoneypot] = useState("");
  const mountedAt = useRef<number>(Date.now());
  const lastSubmitAt = useRef<number>(0);

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    feedback?: string;
  }>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const validate = () => {
    const next: { name?: string; email?: string; feedback?: string } = {};
    if (formData.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_RE.test(formData.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (formData.feedback.trim().length < 10) {
      next.feedback = "Please share at least 10 characters of feedback.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    // Spam protection: honeypot + min fill duration + cooldown
    if (honeypot.trim().length > 0) {
      setSubmitted(true);
      return;
    }
    if (Date.now() - mountedAt.current < 2000) {
      setErrorMessage("Please take a moment before submitting your review.");
      return;
    }
    if (Date.now() - lastSubmitAt.current < 15000) {
      setErrorMessage("Please wait a moment before submitting another review.");
      return;
    }

    if (!validate()) return;

    setLoading(true);
    try {
      await addFeedbackSubmission({
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
        company: formData.company.trim(),
        feedback: formData.feedback.trim(),
      });
      lastSubmitAt.current = Date.now();
      setLoading(false);
      setSubmitted(true);
      setFormData(initialFeedbackState);
      setErrors({});
    } catch {
      setErrorMessage("Could not save feedback right now. Please try again.");
      setLoading(false);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-background min-h-[calc(100vh-80px)]">
      <div className="container-editorial max-w-5xl">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="eyebrow-label mb-3">Community &amp; Client Reviews</div>
          <h1 className="condensed-display text-5xl sm:text-6xl md:text-7xl text-cream">
            HONEST <span className="text-accent">FEEDBACK.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            We continuously sharpen our engineering craft. Share your experience working with SangamX or exploring our builds.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-card bg-elevated border border-cream/15 p-6 sm:p-10 shadow-2xl max-w-3xl mx-auto">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent border border-accent/30">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="section-headline text-3xl text-cream">
                Thank you for the feedback.
              </h2>
              <p className="text-muted text-base max-w-md mx-auto">
                Your note helps us raise the bar for every product we ship next.
              </p>
              <button
                type="button"
                onClick={() => {
                  mountedAt.current = Date.now();
                  setFormData(initialFeedbackState);
                  setSubmitted(false);
                }}
                className="mt-4 rounded-pill bg-cream px-6 py-3 text-sm font-bold text-background hover:bg-accent transition-colors"
              >
                Submit another response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="feedback-website">Website</label>
                <input
                  id="feedback-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-2xl bg-red-950/60 border border-red-400/40 px-4 py-3 text-xs font-medium text-red-200 flex items-center gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Star Rating */}
              <div className="space-y-2.5 text-center">
                <span className="block text-xs font-bold uppercase tracking-wider text-cream/90">
                  Rate your experience
                </span>
                <div className="flex justify-center items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      aria-label={`Rate ${star} out of 5 stars`}
                      onClick={() => setFormData({ ...formData, rating: star })}
                      className="p-1.5 transition-transform duration-200 hover:scale-110"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= formData.rating
                            ? "text-accent fill-accent"
                            : "text-cream/20"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Pills */}
              <div className="space-y-2.5">
                <span className="block text-xs font-bold uppercase tracking-wider text-cream/90">
                  Project category
                </span>
                <div className="flex flex-wrap gap-2">
                  {[...PROJECT_TYPES, "General Experience"].map((cat) => {
                    const active = formData.category === cat;
                    return (
                      <button
                        type="button"
                        key={cat}
                        onClick={() => setFormData({ ...formData, category: cat })}
                        aria-pressed={active}
                        className={`rounded-pill px-3.5 py-1.5 text-xs font-semibold transition-all border ${
                          active
                            ? "bg-accent text-[#120c07] border-accent font-bold"
                            : "bg-background text-cream/80 border-cream/20 hover:border-cream/50"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="fb-name" className="block text-xs font-bold uppercase tracking-wider text-cream/90">
                    Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="fb-name"
                    type="text"
                    required
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    className="w-full rounded-xl bg-background border border-cream/15 px-4 py-3 text-sm text-cream placeholder:text-subtle focus:border-accent focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="fb-email" className="block text-xs font-bold uppercase tracking-wider text-cream/90">
                    Email <span className="text-accent">*</span>
                  </label>
                  <input
                    id="fb-email"
                    type="email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    className="w-full rounded-xl bg-background border border-cream/15 px-4 py-3 text-sm text-cream placeholder:text-subtle focus:border-accent focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="fb-company" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cream/90">
                  <span>Company or Role</span>
                  <span className="rounded-pill bg-surface px-2 py-0.5 font-mono text-[10px] font-medium lowercase text-muted">
                    optional
                  </span>
                </label>
                <input
                  id="fb-company"
                  type="text"
                  placeholder="Studio Partner / Founder"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  className="w-full rounded-xl bg-background border border-cream/15 px-4 py-3 text-sm text-cream placeholder:text-subtle focus:border-accent focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="fb-message" className="block text-xs font-bold uppercase tracking-wider text-cream/90">
                  Your feedback <span className="text-accent">*</span>
                </label>
                <textarea
                  id="fb-message"
                  required
                  rows={4}
                  aria-invalid={Boolean(errors.feedback)}
                  placeholder="Tell us what stood out or what we can refine..."
                  value={formData.feedback}
                  onChange={(e) => {
                    setFormData({ ...formData, feedback: e.target.value });
                    if (errors.feedback) setErrors({ ...errors, feedback: undefined });
                  }}
                  className="w-full rounded-xl bg-background border border-cream/15 px-4 py-3 text-sm text-cream placeholder:text-subtle focus:border-accent focus:outline-none transition-colors resize-none"
                />
                {errors.feedback && (
                  <p className="text-xs text-red-400">{errors.feedback}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-pill bg-accent hover:bg-accent-hover text-[#120c07] py-4 px-6 text-sm font-extrabold tracking-tight transition-all duration-300 ease-expo flex items-center justify-center gap-2.5 shadow-[0_12px_32px_rgba(224,122,47,0.25)] disabled:opacity-60"
              >
                <span>{loading ? "Submitting..." : "Submit feedback"}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        <FeedbackList />
      </div>
    </section>
  );
}
