"use client";

import { useState } from "react";
import { site, whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "./icons";

/**
 * A simple form that opens WhatsApp with the visitor's message ready to send.
 * Nothing is stored on this website: no database and no email server.
 */
export default function WhatsAppForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState<string>(site.contactSection.formTopics[0]);
  const [message, setMessage] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = [
      `Hi ${site.name}, my name is ${name.trim() || "(not given)"}.`,
      `I need help with: ${topic}.`,
      message.trim(),
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  const field =
    "mt-2 w-full rounded-xl border border-line bg-ink px-4 py-3.5 text-bone placeholder:text-muted/70 transition-colors focus:border-gold-bright focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <h3 className="display text-3xl text-bone sm:text-4xl">Send us a WhatsApp</h3>
      <p className="mt-2 text-muted">Fill this in and WhatsApp opens with your message ready to send.</p>

      <div className="mt-6 space-y-5">
        <label className="block">
          <span className="text-sm font-semibold text-bone">Your name</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
            placeholder="e.g. Johan"
          />
        </label>

        <label className="block">
          <span className="text-sm font-semibold text-bone">What do you need help with?</span>
          <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={`${field} appearance-none`}>
            {site.contactSection.formTopics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-semibold text-bone">Message (optional)</span>
          <textarea
            name="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={`${field} resize-y`}
            placeholder="Tell us a little about your situation"
          />
        </label>
      </div>

      <button type="submit" className="btn btn-gold mt-7 w-full">
        <WhatsAppIcon className="size-5" />
        Open WhatsApp
      </button>
      <p className="mt-4 text-sm text-muted">
        Your message goes straight to WhatsApp. This website does not save it.
      </p>
    </form>
  );
}
