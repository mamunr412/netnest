"use client";

import type { FormEvent } from "react";
import { site } from "@/lib/site";

export default function ContactForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const v = (k: string) => String(data.get(k) ?? "").trim();
    const body =
      "Name: " + v("name") + "\n" +
      "Email: " + v("email") + "\n" +
      (v("podcast") ? "Podcast name: " + v("podcast") + "\n" : "") +
      "\n" + v("message");
    window.location.href =
      `mailto:${site.email}` +
      "?subject=" + encodeURIComponent(v("subject")) +
      "&body=" + encodeURIComponent(body);
  }

  return (
    <form className="form" id="contact-form" noValidate onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="name">
          Name<span className="req" aria-hidden="true">*</span>
        </label>
        <input id="name" name="name" type="text" placeholder="Jane Smith" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="email">
          Email<span className="req" aria-hidden="true">*</span>
        </label>
        <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="podcast">Podcast name (optional)</label>
        <input id="podcast" name="podcast" type="text" placeholder="e.g. The Morning Mic" />
      </div>
      <div className="field">
        <label htmlFor="subject">
          Subject<span className="req" aria-hidden="true">*</span>
        </label>
        <input id="subject" name="subject" type="text" placeholder="e.g. Grow my podcast audience" required />
      </div>
      <div className="field">
        <label htmlFor="message">
          Message<span className="req" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          placeholder="Tell us about your show, your goals, and where you'd like help."
          required
        ></textarea>
      </div>
      <button className="btn btn-primary" type="submit">
        Send message
      </button>
      <p className="form-note">Sending opens your email app with your message ready.</p>
    </form>
  );
}
