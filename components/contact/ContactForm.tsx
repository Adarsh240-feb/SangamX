"use client";

import { useState, useRef } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, Mail, Phone, Send } from "lucide-react";
import { addContactSubmission } from "@/lib/firebase";
import { BUDGET_RANGES, PROJECT_TYPES, SITE_CONFIG } from "@/data/site";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  projectType: PROJECT_TYPES[0],
  budget: BUDGET_RANGES[1],
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [honeypot, setHoneypot] = useState("");
  const mountedAt = useRef<number>(Date.now());
  const lastSubmitAt = useRef<number>(0);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (formData.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_RE.test(formData.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (formData.message.trim().length < 15) {
      next.message = "Share a few details about your project (at least 15 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    // Spam protection: honeypot & rapid-submit checks
    if (honeypot.trim().length > 0) {
      setSubmitted(true);
      return;
    }
    const elapsedMs = Date.now() - mountedAt.current;
    if (elapsedMs < 2500) {
      setErrorMessage("Please take a moment to review your details before submitting.");
      return;
    }
    if (Date.now() - lastSubmitAt.current < 15000) {
      setErrorMessage("Please wait a few seconds before sending another inquiry.");
      return;
    }

    if (!validate()) return;

    setLoading(true);
    try {
      const payload = {
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        company: formData.company.trim(),
        message: formData.message.trim(),
      };

      await addContactSubmission(payload);

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          website: honeypot,
          elapsedMs,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (res.status === 400 && data?.error) {
          setErrorMessage(data.error);
          setLoading(false);
          return;
        }
      }

      lastSubmitAt.current = Date.now();
      setLoading(false);
      setSubmitted(true);
      setFormData(initialFormData);
      setErrors({});
    } catch {
      setErrorMessage("Something went wrong while submitting. Please email us directly.");
      setLoading(false);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-background min-h-[calc(100vh-80px)]">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Hytz-Style Display Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="eyebrow-label mb-3">Start a project</div>
              <h1 className="condensed-display text-6xl sm:text-7xl md:text-8xl text-cream leading-[0.88]">
                LET&apos;S <br />
                MAKE IT <br />
                <span className="text-accent">HAPPEN.</span>
              </h1>
              <p className="mt-6 text-base sm:text-lg text-muted leading-relaxed max-w-md">
                Tell us what you are building, your timeline, and your ₹ INR budget range. Direct engineer reply within 24–48 hours.
              </p>
            </div>

            {/* Direct Contact Pills */}
            <div className="space-y-3">
              <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
                Direct developer channels
              </div>
              <div className="flex flex-col items-start gap-2.5">
                {SITE_CONFIG.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2.5 rounded-pill bg-elevated border border-cream/15 px-4 py-2 text-sm font-semibold text-cream hover:border-accent hover:text-accent transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-accent shrink-0" />
                    <span>{email}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {SITE_CONFIG.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="inline-flex items-center gap-2 rounded-pill bg-surface border border-cream/12 px-4 py-2 font-mono text-xs font-semibold text-cream/90 hover:border-accent transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-accent" />
                  <span>{phone.label}</span>
                </a>
              ))}
            </div>

            <div className="rounded-card bg-elevated border border-cream/12 p-6 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-accent font-bold">
                <span>Collective Model</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
              <p className="text-sm text-muted leading-relaxed">
                No account managers or middlemen. You talk straight to the engineers shipping your product.
              </p>
            </div>
          </div>

          {/* Right Rounded 20px Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-card bg-elevated border border-cream/15 p-6 sm:p-10 shadow-2xl">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent border border-accent/30">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="section-headline text-3xl text-cream">
                    Inquiry received.
                  </h2>
                  <p className="text-muted text-base max-w-md mx-auto">
                    Thank you for reaching out to SangamX. An engineer from the collective will review your scope and reply shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      mountedAt.current = Date.now();
                      setFormData(initialFormData);
                      setSubmitted(false);
                    }}
                    className="mt-4 rounded-pill bg-cream px-6 py-3 text-sm font-bold text-background hover:bg-accent transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Honeypot field for bot filtering */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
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

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-cream/90">
                        Name <span className="text-accent">*</span>
                      </label>
                      <input
                        id="name"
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
                      <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-cream/90">
                        Email <span className="text-accent">*</span>
                      </label>
                      <input
                        id="email"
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

                  {/* Phone & Company with Hytz-style optional micro-badges */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="phone" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cream/90">
                        <span>Phone</span>
                        <span className="rounded-pill bg-surface px-2 py-0.5 font-mono text-[10px] font-medium lowercase text-muted">
                          optional
                        </span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-xl bg-background border border-cream/15 px-4 py-3 text-sm text-cream placeholder:text-subtle focus:border-accent focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="company" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cream/90">
                        <span>Brand or Company</span>
                        <span className="rounded-pill bg-surface px-2 py-0.5 font-mono text-[10px] font-medium lowercase text-muted">
                          optional
                        </span>
                      </label>
                      <input
                        id="company"
                        type="text"
                        placeholder="What are we building?"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full rounded-xl bg-background border border-cream/15 px-4 py-3 text-sm text-cream placeholder:text-subtle focus:border-accent focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Project Type Pills */}
                  <div className="space-y-2.5">
                    <span className="block text-xs font-bold uppercase tracking-wider text-cream/90">
                      What do you need?
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {PROJECT_TYPES.map((type) => {
                        const active = formData.projectType === type;
                        return (
                          <button
                            type="button"
                            key={type}
                            onClick={() => setFormData({ ...formData, projectType: type })}
                            aria-pressed={active}
                            className={`rounded-pill px-4 py-2 text-xs font-semibold transition-all duration-200 border ${
                              active
                                ? "bg-accent text-[#120c07] border-accent font-bold"
                                : "bg-background text-cream/80 border-cream/20 hover:border-cream/50 hover:text-cream"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* ₹ Budget Range Pills */}
                  <div className="space-y-2.5">
                    <span className="block text-xs font-bold uppercase tracking-wider text-cream/90">
                      Estimated Budget (₹ INR)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {BUDGET_RANGES.map((range) => {
                        const active = formData.budget === range;
                        return (
                          <button
                            type="button"
                            key={range}
                            onClick={() => setFormData({ ...formData, budget: range })}
                            aria-pressed={active}
                            className={`rounded-pill px-4 py-2 font-mono text-xs font-semibold transition-all duration-200 border ${
                              active
                                ? "bg-cream text-[#120c07] border-cream font-bold"
                                : "bg-background text-cream/80 border-cream/20 hover:border-cream/50 hover:text-cream"
                            }`}
                          >
                            {range}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-cream/90">
                      Project overview & timeline <span className="text-accent">*</span>
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Goals, core features, and target launch window. A few lines is plenty."
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      className="w-full rounded-xl bg-background border border-cream/15 px-4 py-3 text-sm text-cream placeholder:text-subtle focus:border-accent focus:outline-none transition-colors resize-none"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-400">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="group w-full rounded-pill bg-accent hover:bg-accent-hover text-[#120c07] py-4 px-6 text-sm font-extrabold tracking-tight transition-all duration-300 ease-expo flex items-center justify-center gap-2.5 shadow-[0_12px_32px_rgba(224,122,47,0.25)] disabled:opacity-60"
                  >
                    <span>{loading ? "Sending inquiry..." : "Send project inquiry"}</span>
                    <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
