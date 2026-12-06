"use client";

import type { FormEvent } from "react";
import { site } from "@/lib/site";

const labelCls = "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink";
const fieldCls =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20";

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
    <form className="space-y-4" id="contact-form" noValidate onSubmit={onSubmit}>
      <div>
        <label className={labelCls} htmlFor="name">
          Name<span aria-hidden="true"> *</span>
        </label>
        <input className={fieldCls} id="name" name="name" type="text" placeholder="Jane Smith" autoComplete="name" required />
      </div>
      <div>
        <label className={labelCls} htmlFor="email">
          Email<span aria-hidden="true"> *</span>
        </label>
        <input className={fieldCls} id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
      </div>
      <div>
        <label className={labelCls} htmlFor="podcast">Podcast name (optional)</label>
        <input className={fieldCls} id="podcast" name="podcast" type="text" placeholder="e.g. The Morning Mic" />
      </div>
      <div>
        <label className={labelCls} htmlFor="subject">
          Subject<span aria-hidden="true"> *</span>
        </label>
        <input className={fieldCls} id="subject" name="subject" type="text" placeholder="e.g. Grow my podcast audience" required />
      </div>
      <div>
        <label className={labelCls} htmlFor="message">
          Message<span aria-hidden="true"> *</span>
        </label>
        <textarea
          className={`${fieldCls} min-h-32`}
          id="message"
          name="message"
          placeholder="Tell us about your show, your goals, and where you'd like help."
          required
        ></textarea>
      </div>
      <button
        className="w-full rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition-all hover:bg-brand-700"
        type="submit"
      >
        Send message
      </button>
      <p className="text-xs text-ink-muted">Sending opens your email app with your message ready.</p>
    </form>
  );
}
