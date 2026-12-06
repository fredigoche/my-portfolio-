"use client";

import type { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { contact } from "@/lib/portfolio-data";

export function ContactForm() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const subject = `Portfolio message from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const query = new URLSearchParams({ subject, body });

    window.location.href = `mailto:${contact.email}?${query.toString()}`;
  };

  return (
    <form
      className="contact-form"
      id="contact-form"
      onSubmit={handleSubmit}
      aria-describedby="contact-form-note"
    >
      <h3>Send a message</h3>
      <div className="contact-form-fields">
        <div className="form-field">
          <label htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Your email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
          />
        </div>
        <div className="form-field form-field-message">
          <label htmlFor="contact-message">How can I help?</label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            maxLength={3000}
            required
          />
        </div>
      </div>
      <button className="button button-contact-submit" type="submit">
        Open email draft <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>
      <p className="contact-form-note" id="contact-form-note">
        Your email app will open with the message details prefilled. This form does not send data to a server.
      </p>
    </form>
  );
}
