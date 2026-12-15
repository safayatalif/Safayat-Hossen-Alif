"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "./icons";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Prepared for integration: wire this to an email service (Resend, Formspree)
    // or a Next.js route handler at /api/contact.
    setSent(true);
  };

  return (
    <form className="card form" onSubmit={onSubmit}>
      {sent && (
        <div className="form-success">
          <Icon name="check" /> Thanks — your message is ready. Connect this form to your email service to receive it.
        </div>
      )}
      <div className="form-row">
        <div className="field">
          <label htmlFor="nm">Name</label>
          <input id="nm" name="name" type="text" required placeholder="Your name" />
        </div>
        <div className="field">
          <label htmlFor="em">Email</label>
          <input id="em" name="email" type="email" required placeholder="you@company.com" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="sj">Subject</label>
        <input id="sj" name="subject" type="text" placeholder="Project enquiry" />
      </div>
      <div className="field">
        <label htmlFor="ms">Message</label>
        <textarea id="ms" name="message" required placeholder="Tell me about your project…" />
      </div>
      <button className="btn btn-primary" type="submit">
        Send Message <Icon name="send" />
      </button>
    </form>
  );
}
