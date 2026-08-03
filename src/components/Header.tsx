"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-black/10 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-black/60">
      <nav className="mx-auto flex max-w-4xl items-center gap-6 px-6 py-4">
        <a href="#top" className="mr-auto text-lg font-bold">
          {site.name}
        </a>

        <ul className="hidden gap-5 text-sm font-medium text-black/70 md:flex dark:text-white/70">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="hover:text-black dark:hover:text-white">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <ThemeToggle />

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-md border border-black/10 md:hidden dark:border-white/15"
        >
          <span className="block h-0.5 w-4 bg-current" />
          <span className="block h-0.5 w-4 bg-current" />
          <span className="block h-0.5 w-4 bg-current" />
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col gap-4 border-t border-black/10 px-6 py-4 text-sm font-medium md:hidden dark:border-white/10">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
