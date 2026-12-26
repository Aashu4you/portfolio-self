"use client";

import { FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";
import { Loader2, Send } from "lucide-react";
import { emailJsConfig } from "@/lib/emailjs";

type Status = "idle" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("idle");
    setFeedback("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const body = String(formData.get("message") ?? "").trim();

    if (!name || !email || !subject || !body) {
      setStatus("error");
      setFeedback("Please fill out all fields before sending.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);

    try {
      await emailjs.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        {
          from_name: name,
          from_email: email,
          subject,
          message: body,
        },
        { publicKey: emailJsConfig.publicKey },
      );

      form.reset();
      setStatus("success");
      setFeedback("Your message has been sent successfully!");
    } catch {
      setStatus("error");
      setFeedback("Failed to send message. Please email me directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form" noValidate>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" required autoComplete="name" placeholder="Your name" className="input" />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="input"
          />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="subject">Subject</label>
        <input id="subject" name="subject" required placeholder="Project inquiry" className="input" />
      </div>
      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell me about your project…"
          className="input resize-none"
        />
      </div>
      <button type="submit" disabled={submitting} className="button-primary w-full justify-center">
        {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {submitting ? "Sending…" : "Send Message"}
      </button>
      <div className="sr-only" aria-live="polite">
        {feedback}
      </div>
      {feedback ? (
        <div className={status === "success" ? "form-success show" : "form-error show"} role="status">
          {feedback}
        </div>
      ) : null}
    </form>
  );
}
