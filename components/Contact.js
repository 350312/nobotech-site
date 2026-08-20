
"use client";
 
import { useState } from "react";
 
// Same number used in StickyContactButton.js — keep these in sync,
// or move this into a shared constants file if you'd rather not repeat it.
const WHATSAPP_NUMBER = "8801956130798"; // country code + number, no leading 0 or +
 
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
 
    const text = [
      "Hi! I'd like to know more about Nobotech Solution.",
      "",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Project: ${form.message}`,
    ].join("\n");
 
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      text
    )}`;
 
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
 
    // Optional: clear the form after sending
    // setForm({ name: "", email: "", message: "" });
  };
 
  return (
    <section id="contact" className="border-t border-line bg-white py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
        <div>
          <p className="node-divider mb-4 max-w-fit font-mono text-xs uppercase tracking-widest text-slate">
            <span className="node-dot" />
            Start a project
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
            Tell us what you're building.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate">
            Send a few lines about the problem or project, and we'll reply
            within one business day with next steps.
          </p>
        </div>
 
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full name"
              required
              className="rounded-xl border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-brand-blue"
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Work email"
              required
              className="rounded-xl border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-brand-blue"
            />
          </div>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="What are you looking to build?"
            rows={4}
            required
            className="w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-brand-blue"
          />
          <button
            type="submit"
            className="rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
 