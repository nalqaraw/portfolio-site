"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { Reveal } from "./Reveal";

export function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `Portfolio contact from ${name || "a visitor"}`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <section id="contact" className="mx-auto max-w-4xl border-t border-black/10 px-6 py-14 dark:border-white/10">
      <Reveal>
        <h2 className="mb-2 text-2xl font-bold">Contact</h2>
        <p className="mb-6 text-black/70 dark:text-white/70">
          Fill this in and it opens your email client with the message ready to send &mdash; no
          data is collected here.
        </p>

        <form
          className="flex max-w-md flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = mailtoHref;
          }}
        >
          <label className="flex flex-col gap-1 text-sm font-medium">
            Name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-lg border border-black/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-white/20"
              placeholder="Your name"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">
            Message
            <textarea
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="rounded-lg border border-black/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-white/20"
              placeholder="Say hello..."
            />
          </label>
          <button
            type="submit"
            className="w-fit rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Send
          </button>
        </form>

        <ul className="mt-8 flex flex-col gap-2 text-sm">
          <li>
            Email:{" "}
            <a href={`mailto:${site.email}`} className="text-blue-600 hover:underline dark:text-blue-400">
              {site.email}
            </a>
          </li>
          <li>
            GitHub:{" "}
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline dark:text-blue-400"
            >
              {site.links.github.replace(/^https:\/\/(www\.)?/, "")}
            </a>
          </li>
          <li>
            LinkedIn:{" "}
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline dark:text-blue-400"
            >
              {site.links.linkedin.replace(/^https:\/\/(www\.)?/, "")}
            </a>
          </li>
        </ul>
      </Reveal>
    </section>
  );
}
