import { Download, Mail, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { CONTACT_EMAIL, RESUME_LINK, SOCIAL_LINKS } from '../lib/links';

const emailjsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const emailjsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const emailjsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

type FormState = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

type SubmitStatus =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

const emptyForm: FormState = {
  name: "",
  email: "",
  message: "",
};

function validateForm(form: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!form.name.trim()) {
    errors.name = "Please enter your name.";
  }
  if (!form.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!form.message.trim()) {
    errors.message = "Please enter a message.";
  }

  return errors;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });
  const isSubmitting = status.state === "sending";

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const field = name as keyof FormState;

    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });

    if (status.state !== "idle" && status.state !== "sending") {
      setStatus({ state: "idle" });
    }
  };

  const handleSubmitForm = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validateForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ state: "error", message: "Please fix the highlighted fields before sending." });
      return;
    }

    if (!emailjsServiceId || !emailjsTemplateId || !emailjsPublicKey) {
      setStatus({
        state: "error",
        message: `The contact form isn't configured yet. Please email me directly at ${CONTACT_EMAIL}.`,
      });
      return;
    }

    setStatus({ state: "sending" });

    try {
      const result = await emailjs.send(
        emailjsServiceId,
        emailjsTemplateId,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          message: form.message.trim(),
        },
        { publicKey: emailjsPublicKey }
      );

      if (result.status === 200) {
        setForm(emptyForm);
        setStatus({ state: "success", message: "Message sent successfully! I'll get back to you soon." });
      } else {
        setStatus({
          state: "error",
          message: `Failed to send message. Please try again or email me directly at ${CONTACT_EMAIL}.`,
        });
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus({
        state: "error",
        message: `Failed to send message. Please try again or email me directly at ${CONTACT_EMAIL}.`,
      });
    }
  };

  const fieldClass = (hasError: boolean) =>
    `w-full border bg-surface px-4 py-3 text-foreground placeholder:text-slate-600 transition-colors focus:border-accent ${
      hasError ? "border-red-400" : "border-white/10"
    }`;

  return (
    <footer id="contact" className="bg-surface/40 py-section">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Contact</p>
            <h2 className="mt-3 font-display text-display leading-tight text-foreground">
              Let's build <br /><span className="text-accent">together.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <a
              href={RESUME_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 border border-accent/50 px-5 py-3 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-accent hover:text-slate-950"
            >
              <Download size={18} aria-hidden="true" />
              Download Resume
            </a>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6">
              {SOCIAL_LINKS.map((link) => {
                const isExternal = link.url.startsWith("http");
                return (
                  <li key={link.name}>
                    <a
                      href={link.url}
                      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-sm text-muted transition-colors duration-200 hover:text-accent"
                    >
                      {link.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <form className="flex flex-col gap-5 border border-line bg-background p-6 sm:p-8" onSubmit={handleSubmitForm} noValidate>
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-sm text-muted">Name</label>
              <input
                id="contact-name"
                name="name"
                onChange={handleChange}
                value={form.name}
                type="text"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                className={fieldClass(Boolean(errors.name))}
                placeholder="Tony Stark" />
              {errors.name && (
                <p id="contact-name-error" className="mt-2 text-sm text-red-400">{errors.name}</p>
              )}
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block text-sm text-muted">Email</label>
              <input
                id="contact-email"
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                className={fieldClass(Boolean(errors.email))}
                placeholder="Tony3000@gmail.com" />
              {errors.email && (
                <p id="contact-email-error" className="mt-2 text-sm text-red-400">{errors.email}</p>
              )}
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm text-muted">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className={`${fieldClass(Boolean(errors.message))} resize-none`}
                placeholder="Hai Prince...." />
              {errors.message && (
                <p id="contact-message-error" className="mt-2 text-sm text-red-400">{errors.message}</p>
              )}
            </div>

            <div aria-live="polite" role="status" className="min-h-6">
              {status.state === "success" && (
                <p className="flex items-start gap-2 text-sm text-emerald-400">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{status.message}</span>
                </p>
              )}
              {status.state === "error" && (
                <p className="flex items-start gap-2 text-sm text-red-400">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{status.message}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center justify-center gap-2 bg-foreground py-4 font-semibold text-slate-950 transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" aria-hidden="true" /> Sending...
                </>
              ) : (
                <>
                  <Mail size={18} aria-hidden="true" /> Send Message
                </>
              )}
            </button>
          </form>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Prince D Alex. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="https://github.com/princedalex1997" target="_blank" rel="noopener noreferrer" className="transition-colors duration-200 hover:text-accent">GitHub</a>
            <a href="https://www.linkedin.com/in/prince-d-alex/" target="_blank" rel="noopener noreferrer" className="transition-colors duration-200 hover:text-accent">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
