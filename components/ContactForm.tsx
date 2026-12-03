"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  service: siteConfig.services[0].title,
  message: "",
};

export default function ContactForm({
  defaultService,
}: {
  defaultService?: string;
}) {
  const [form, setForm] = useState<FormState>({
    ...initialForm,
    service: defaultService || siteConfig.services[0].title,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [serverMessage, setServerMessage] = useState("");

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid work or personal email address.";
    }
    if (form.phone.trim().length < 7) {
      nextErrors.phone = "Please enter a valid contact phone number.";
    }
    if (!form.service) {
      nextErrors.service = "Please select a service.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please share a short note (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerMessage("");
    if (!validate()) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setServerMessage(
          data.error || "Unable to send your message. Please verify your details."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ||
          "Thank you! Our team has received your inquiry and will respond within 1 business day."
      );
      setForm({
        ...initialForm,
        service: defaultService || siteConfig.services[0].title,
      });
      setErrors({});
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error occurred. Please try again or reach us directly by email."
      );
    }
  };

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-royal/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-royal focus:outline-none focus:ring-2 focus:ring-sky/30";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-royal/10 bg-white p-6 shadow-card sm:p-8"
    >
      <h3 className="font-heading text-xl font-bold text-ink">
        Send Us a Message
      </h3>
      <p className="mt-1 text-sm text-muted">
        Tell us about your requirements and receive a tailored consultation.
      </p>

      {status === "success" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="font-semibold">Inquiry Received</p>
            <p className="mt-0.5 text-emerald-800">{serverMessage}</p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <div>
            <p className="font-semibold">Submission Error</p>
            <p className="mt-0.5 text-red-800">{serverMessage}</p>
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="John Carter"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            className={inputClass}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            className={inputClass}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Phone Number *
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            placeholder="+1 (555) 234-5678"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            className={inputClass}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Service Interested In *
          </label>
          <select
            id="contact-service"
            name="service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            aria-invalid={Boolean(errors.service)}
            className={inputClass}
          >
            {siteConfig.services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Multiple / Custom IT & BPO Package">
              Multiple / Custom IT &amp; BPO Package
            </option>
          </select>
          {errors.service && (
            <p className="mt-1 text-xs text-red-600">{errors.service}</p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-wider text-ink"
        >
          Project Details *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder="Briefly describe your goals, timeline, or volume requirements..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          className={inputClass}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message}</p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          We respect your privacy and follow strict data confidentiality
          practices.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary shrink-0 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>



          ) : (
            <>
              <span>Send Message</span>
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
