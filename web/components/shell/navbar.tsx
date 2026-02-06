"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-black/10 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="group inline-flex items-center gap-2"
          aria-label="Go to home"
        >
          <span className="hfont text-base tracking-tight">
            Tunde<span className="text-white/50">.</span>
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-white/70">
            portfolio
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const active =
              pathname === "/" && l.href.startsWith("/#")
                ? true
                : pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className="relative rounded-full px-4 py-2 text-sm text-white/70 transition hover:text-white"
              >
                <span className="relative z-10">{l.label}</span>
                <span
                  className={`absolute inset-0 rounded-full transition ${
                    active ? "bg-white/10" : "bg-transparent hover:bg-white/5"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="#contact"
            className="rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-black transition hover:bg-white"
          >
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}
