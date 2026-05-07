"use client";

import { useState, useRef, useEffect } from "react";

type FormData = {
  name: string;
  email: string;
  company: string;
  role: string;
  useCase: string;
  message: string;
  website: string; // Honeypot field — hidden from users
};

const initialFormData: FormData = {
  name: "",
  email: "",
  company: "",
  role: "",
  useCase: "",
  message: "",
  website: "",
};

const useCaseOptions = [
  "AI Inference API",
  "AI Chatbot Builder",
  "Knowledge Base Assistant",
  "Model Gateway",
  "Enterprise AI Deployment",
  "Other",
];

type ContactFormProps = {
  intent?: string;
};

const intentLabels: Record<string, string> = {
  waitlist: "Join the waitlist",
  access: "Request early access",
  demo: "Book a demo",
  sales: "Contact sales",
};

export function ContactForm({ intent }: ContactFormProps) {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Record when the form was first rendered (for submission time check)
  const startedAtRef = useRef<string>("");

  useEffect(() => {
    startedAtRef.current = new Date().toISOString();
  }, []);

  const formTitle = intent ? intentLabels[intent] || "Join the waitlist" : "Join the waitlist";

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const validateEmail = (email: string) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!formData.email.trim() || !validateEmail(formData.email)) {
      setError("Please enter a valid work email.");
      return;
    }

    if (!formData.useCase) {
      setError("Please select a use case.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim() || undefined,
          role: formData.role.trim() || undefined,
          useCase: formData.useCase,
          message: formData.message.trim() || undefined,
          intent: intent || "waitlist",
          website: formData.website, // Honeypot — always send
          startedAt: startedAtRef.current, // For submission time check
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Something went wrong. Please try again.",
        );
      }

      setIsSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setIsSubmitted(false);
    setError("");
    startedAtRef.current = new Date().toISOString();
  };

  if (isSubmitted) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <svg
              className="h-8 w-8 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
          </div>
          <h3 className="mt-6 text-2xl font-bold text-slate-950">
            Thanks — we'll get back to you soon.
          </h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            We've received your submission and will review your use case.
            Selected early users will receive onboarding details.
          </p>
          <button
            onClick={handleReset}
            className="mt-8 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
          >
            Submit another response
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
      <h3 className="text-xl font-bold text-slate-950">{formTitle}</h3>
      <p className="mt-1 text-sm text-slate-600">
        Share a few details and we'll get back to you.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        {/* Honeypot field — hidden from real users, visible to bots */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website}
            onChange={handleChange}
          />
        </div>

        {/* Name */}
        <div>
          <label htmlFor="name" className="text-sm font-medium text-slate-700">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Jane Doe"
            value={formData.name}
            onChange={handleChange}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="text-sm font-medium text-slate-700"
          >
            Work Email <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="jane@company.com"
            value={formData.email}
            onChange={handleChange}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>

        {/* Company */}
        <div>
          <label
            htmlFor="company"
            className="text-sm font-medium text-slate-700"
          >
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder="Acme Inc."
            value={formData.company}
            onChange={handleChange}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>

        {/* Role */}
        <div>
          <label htmlFor="role" className="text-sm font-medium text-slate-700">
            Role
          </label>
          <input
            id="role"
            name="role"
            type="text"
            placeholder="Founder, Engineer, Product Manager..."
            value={formData.role}
            onChange={handleChange}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>

        {/* Use Case */}
        <div>
          <label
            htmlFor="useCase"
            className="text-sm font-medium text-slate-700"
          >
            Use Case <span className="text-red-500">*</span>
          </label>
          <select
            id="useCase"
            name="useCase"
            required
            value={formData.useCase}
            onChange={handleChange}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          >
            <option value="" disabled>
              Select a use case...
            </option>
            {useCaseOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="text-sm font-medium text-slate-700"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="Tell us what you're building..."
            value={formData.message}
            onChange={handleChange}
            className="mt-2 min-h-32 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>

        {/* Error */}
        {error && <p className="text-sm font-medium text-red-500">{error}</p>}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>

        {/* Privacy notice */}
        <p className="text-xs leading-5 text-slate-400">
          By submitting this form, you agree that we may contact you about
          ChatInfer early access.
        </p>
      </form>
    </div>
  );
}
