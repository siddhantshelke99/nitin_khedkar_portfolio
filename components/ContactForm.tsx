"use client";

import { useRef, useState, type FormEvent } from "react";
import { Send, ShieldCheck } from "lucide-react";

import { WhatsAppIcon } from "@/components/BrandIcons";
import { buildMailtoUrl, buildWhatsAppFormMessage, buildWhatsAppUrl } from "@/lib/contact-links";

const fieldClass =
  "w-full rounded-2xl border border-line bg-background px-4 py-3.5 text-[15px] text-foreground placeholder:text-muted/55 transition-colors duration-200 hover:border-royal/30 focus:border-royal focus:outline-none focus-visible:ring-4 focus-visible:ring-gold/35 dark:bg-white/[0.04]";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const isValid = () => {
    const form = formRef.current;
    if (!form) return false;
    if (!form.checkValidity()) {
      form.reportValidity();
      return false;
    }
    return true;
  };

  const handleEmailSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid()) return;
    setStatus("Opening your email app with the message ready to send…");
    window.location.href = buildMailtoUrl({ name, email, message });
  };

  const handleWhatsApp = () => {
    if (!isValid()) return;
    setStatus("Opening WhatsApp with your message ready to send…");
    const url = buildWhatsAppUrl(buildWhatsAppFormMessage({ name, email, message }));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="card-surface h-full p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-foreground sm:text-2xl">
            Send a message
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Fill in the form, then choose email or WhatsApp. Your message opens ready to send.
          </p>
        </div>
        <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-royal/[0.07] text-brand sm:inline-flex dark:bg-white/[0.06]">
          <Send className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>

      <form ref={formRef} onSubmit={handleEmailSubmit} className="mt-6 grid gap-5" noValidate={false}>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-foreground/80"
            >
              Your name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              minLength={2}
              autoComplete="name"
              placeholder="Full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={fieldClass}
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-foreground/80"
            >
              Email address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-foreground/80"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={10}
            rows={5}
            placeholder="How can Dr. Khedkar help you?"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className={`${fieldClass} resize-y`}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button type="submit" className="btn btn-primary w-full">
            <Send className="h-[17px] w-[17px]" aria-hidden="true" />
            Send via Email
          </button>
          <button
            type="button"
            onClick={handleWhatsApp}
            className="btn btn-outline w-full !border-[#25D366]/40 hover:!border-[#25D366]"
          >
            <WhatsAppIcon className="h-[19px] w-[19px] text-[#128C4A] dark:text-[#4ADE80]" />
            Send on WhatsApp
          </button>
        </div>

        <p
          role="status"
          aria-live="polite"
          className="min-h-5 text-sm font-semibold text-brand"
        >
          {status}
        </p>

        <p className="flex items-start gap-2.5 rounded-2xl border border-line bg-card-soft px-4 py-3 text-xs leading-relaxed text-muted">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
          This form does not store your data. It opens your email app or WhatsApp with the
          message pre-filled, so nothing is sent until you press send there.
        </p>
      </form>
    </div>
  );
}
