"use client";

import type { Experience } from "@/lib/types";

export default function ExperienceSection({ items }: { items: Experience[] }) {
  return (
    <section id="experience" className="py-16">
      <h2 className="hfont text-2xl md:text-3xl">Experience</h2>
      <p className="mt-2 text-white/65">
        Where I’ve worked and what I focused on.
      </p>

      <div className="mt-10 space-y-4">
        {items.map((e) => (
          <div
            key={e.id}
            className="rounded-3xl border border-white/10 bg-white/5 p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="hfont text-lg">{e.role}</p>
                <p className="text-sm text-white/65">{e.company}</p>
              </div>
              {e.current ? (
                <span className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/70">
                  Current
                </span>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
