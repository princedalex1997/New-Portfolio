import { Code, Briefcase, Download, Mail, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import emailjs from '@emailjs/browser';

const resumeLink = "https://drive.google.com/file/d/1R42-GfQFv15UFB854U65hEVySqryX3xZ/view?usp=sharing"
const contactEmail = "princedalex.dev@gmail.com";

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
        message: `The contact form isn't configured yet. Please email me directly at ${contactEmail}.`,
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
          message: `Failed to send message. Please try again or email me directly at ${contactEmail}.`,
        });
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus({
        state: "error",
        message: `Failed to send message. Please try again or email me directly at ${contactEmail}.`,
      });
    }
  };

  const fieldClass = (hasError: boolean) =>
    `w-full bg-white/5 border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors ${
      hasError ? "border-red-400" : "border-white/10"
    }`;

  return (
    <footer className="w-full min-h-[80vh] flex flex-col justify-between pt-32 pb-8 px-4 md:px-12 max-w-5xl mx-auto relative overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20 z-10 relative">
        <div>
          <h2 className="text-5xl font-extrabold text-white mb-6">Let's build <br /><span className="text-primary">together.</span></h2>
          <p className="text-gray-400 text-lg mb-8 max-w-md">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <a href={resumeLink} className="inline-flex items-center gap-2 px-8 py-4 glass text-white font-medium hover:bg-white/10 transition-colors relative group overflow-hidden border border-primary/30 shadow-[0_0_15px_rgba(59,130,246,0.5)] hover:shadow-[0_0_25px_rgba(59,130,246,0.8)]">
            <div className="absolute inset-0 bg-primary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <Download size={20} className="relative z-10" />
            <span className="relative z-10">Download Resume</span>
          </a>
        </div>

        <form className="glass p-8 flex flex-col gap-6" onSubmit={handleSubmitForm} noValidate>
          <div>
            <label htmlFor="contact-name" className="text-sm text-gray-400 mb-2 block">Name</label>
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
            <label htmlFor="contact-email" className="text-sm text-gray-400 mb-2 block">Email</label>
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
            <label htmlFor="contact-message" className="text-sm text-gray-400 mb-2 block">Message</label>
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
            className="bg-white text-black font-bold py-4 rounded-lg flex justify-center items-center gap-2 hover:bg-gray-200 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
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

      <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-8 gap-4 text-gray-500 text-sm z-10 relative">
        <p>© {new Date().getFullYear()} Prince D Alex. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="https://github.com/princedalex1997" className="hover:text-white transition-colors flex items-center gap-2"><Code size={18} /> GitHub</a>
          <a href="https://www.linkedin.com/in/prince-d-alex/" className="hover:text-white transition-colors flex items-center gap-2"><Briefcase size={18} /> LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
