import { Download, Mail, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { AnimatePresence, m, type Variants } from 'motion/react';
import emailjs from '@emailjs/browser';
import { CONTACT_EMAIL, RESUME_LINK, SOCIAL_LINKS } from '../lib/links';
import { EASE_OUT, fadeUp, staggerContainer, VIEWPORT_ONCE } from '../lib/motion';
import { Reveal } from './motion/Reveal';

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

const errorVariants: Variants = {
  hidden: { opacity: 0, y: -4 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2, ease: EASE_OUT } },
  exit: { opacity: 0, y: -4, transition: { duration: 0.15, ease: EASE_OUT } },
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

  return (
    <footer id="contact" className="bg-surface/40 py-section">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={staggerContainer(0.09)}
          >
            <m.p variants={fadeUp(12, 0.5)} className="eyebrow">Contact</m.p>
            <m.h2
              variants={fadeUp(22)}
              className="mt-3 font-display text-display leading-tight text-foreground"
            >
              Let&apos;s build <br /><span className="text-accent">together.</span>
            </m.h2>
            <m.p variants={fadeUp(16)} className="mt-6 max-w-md text-base leading-relaxed text-muted">
              I&apos;m currently looking for new opportunities. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
            </m.p>

            <m.div variants={fadeUp(16)} className="mt-8">
              <a
                href={RESUME_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline group border-accent/50"
              >
                <Download
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out group-hover:translate-y-0.5"
                />
                Download Resume
              </a>
            </m.div>

            <m.ul
              variants={fadeUp(14)}
              className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6"
            >
              {SOCIAL_LINKS.map((link) => {
                const isExternal = link.url.startsWith("http");
                return (
                  <li key={link.name}>
                    <a
                      href={link.url}
                      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="link-underline text-sm text-muted transition-colors duration-200 hover:text-accent"
                    >
                      {link.name}
                    </a>
                  </li>
                );
              })}
            </m.ul>
          </m.div>

          <m.form
            className="flex flex-col gap-5 border border-line bg-background p-6 sm:p-8"
            onSubmit={handleSubmitForm}
            noValidate
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.08 }}
          >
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
                className="field"
                placeholder="Tony Stark" />
              <AnimatePresence initial={false}>
                {errors.name && (
                  <m.p
                    id="contact-name-error"
                    variants={errorVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="mt-2 text-sm text-red-400"
                  >
                    {errors.name}
                  </m.p>
                )}
              </AnimatePresence>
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
                className="field"
                placeholder="Tony3000@gmail.com" />
              <AnimatePresence initial={false}>
                {errors.email && (
                  <m.p
                    id="contact-email-error"
                    variants={errorVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="mt-2 text-sm text-red-400"
                  >
                    {errors.email}
                  </m.p>
                )}
              </AnimatePresence>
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
                className="field resize-none"
                placeholder="Hai Prince...." />
              <AnimatePresence initial={false}>
                {errors.message && (
                  <m.p
                    id="contact-message-error"
                    variants={errorVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="mt-2 text-sm text-red-400"
                  >
                    {errors.message}
                  </m.p>
                )}
              </AnimatePresence>
            </div>

            <div aria-live="polite" role="status" className="min-h-12">
              <AnimatePresence mode="wait" initial={false}>
                {status.state === "success" && (
                  <m.p
                    key="success"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: EASE_OUT }}
                    className="flex items-start gap-2 border border-emerald-400/25 bg-emerald-400/[0.06] px-3 py-2.5 text-sm text-emerald-300"
                  >
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{status.message}</span>
                  </m.p>
                )}
                {status.state === "error" && (
                  <m.p
                    key="error"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: EASE_OUT }}
                    className="flex items-start gap-2 border border-red-400/25 bg-red-400/[0.06] px-3 py-2.5 text-sm text-red-300"
                  >
                    <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{status.message}</span>
                  </m.p>
                )}
              </AnimatePresence>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-solid group w-full py-4"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" aria-hidden="true" /> Sending...
                </>
              ) : (
                <>
                  <Mail
                    size={18}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
                  />
                  Send Message
                </>
              )}
            </button>
          </m.form>
        </div>

        <Reveal
          y={14}
          duration={0.55}
          className="mt-16 flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between"
        >
          <p>© {new Date().getFullYear()} Prince D Alex. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/princedalex1997"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline transition-colors duration-200 hover:text-accent"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/prince-d-alex/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline transition-colors duration-200 hover:text-accent"
            >
              LinkedIn
            </a>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
