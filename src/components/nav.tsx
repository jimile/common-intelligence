"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const navLinks = [
  { href: "#services", label: "What we build" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [condensed, setCondensed] = useState(false);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-40 w-full",
        "transition-[height,background-color,border-color,backdrop-filter] duration-200",
        condensed
          ? "h-14 bg-bg/85 backdrop-blur-md border-b border-line"
          : "h-20 bg-transparent border-b border-transparent",
      ].join(" ")}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-full max-w-6xl items-center justify-between px-6 lg:px-8"
      >
        <Link
          href="#top"
          className="text-fg font-medium tracking-tight text-[15px] hover:opacity-80 transition-opacity"
        >
          Common Intelligence
        </Link>

        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[14px] text-fg/75 hover:text-fg transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full bg-ink px-4 py-1.5 text-[13px] font-medium text-bg hover:opacity-90 transition-opacity"
            >
              Email us
            </a>
          </li>
        </ul>

        <a
          href="#contact"
          className="md:hidden inline-flex items-center rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-medium text-bg"
        >
          Email us
        </a>
      </nav>
    </header>
  );
}
