import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Send } from "lucide-react";
import { PROFILE } from "../../data/profile";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as
  | string
  | undefined;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as
  | string
  | undefined;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as
  | string
  | undefined;

const HAS_EMAILJS = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);

interface FormState {
  name: string;
  email: string;
  message: string;
}

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFeedback({
        type: "error",
        text: "Please complete your name, email, and message before sending.",
      });
      return;
    }

    if (!HAS_EMAILJS) {
      const subject = encodeURIComponent(
        `Portfolio inquiry from ${form.name.trim()}`
      );
      const body = encodeURIComponent(
        `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setFeedback({
        type: "success",
        text: "Opening your email client with your prefilled message.",
      });
      return;
    }

    setSubmitting(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID!,
        EMAILJS_TEMPLATE_ID!,
        {
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        },
        EMAILJS_PUBLIC_KEY!
      );
      setFeedback({
        type: "success",
        text: "Message sent successfully. I will respond promptly.",
      });
      setForm({ name: "", email: "", message: "" });
    } catch {
      setFeedback({
        type: "error",
        text: `Could not send right now. Please email ${PROFILE.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="surface-card rounded-2xl p-6 sm:p-7">
      <h3 className="text-base font-semibold text-ink">Send a Message</h3>
      <p className="mt-1 text-sm text-ink-muted">
        {HAS_EMAILJS
          ? "Send a message directly from this form or reach out by email."
          : "Compose your message below to open a prefilled email in your default mail client."}
      </p>

      {feedback ? (
        <div
          role="status"
          aria-live="polite"
          className={`mt-4 rounded-lg border px-4 py-3 text-sm ${
            feedback.type === "success"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 [data-theme=light]_&:text-emerald-800"
              : "border-rose-500/40 bg-rose-500/10 text-rose-300 [data-theme=light]_&:text-rose-800"
          }`}
        >
          {feedback.text}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-ink-secondary"
            >
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="Your name"
              className="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-ink-secondary"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder="you@company.com"
              className="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-ink-secondary"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            value={form.message}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, message: e.target.value }))
            }
            placeholder="Share details about a role, engineering problem, or collaboration..."
            className="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-strong disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>
            {submitting
              ? "Sending..."
              : HAS_EMAILJS
                ? "Send Message"
                : "Compose Email"}
          </span>
        </button>
      </form>
    </div>
  );
}
