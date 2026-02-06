"use client";

import type { Skill } from "@/lib/types";

export default function SkillsSection({ items }: { items: Skill[] }) {
  const groups = items.reduce<Record<string, Skill[]>>((acc, s) => {
    (acc[s.category] ||= []).push(s);
    return acc;
  }, {});

  const order = ["Frontend", "Mobile", "Backend", "Tools"];

  return (
    <section id="skills" className="py-16">
      <h2 className="hfont text-2xl md:text-3xl">Skills</h2>
      <p className="mt-2 text-white/65">Tools I’m confident shipping with.</p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {order
          .filter((k) => groups[k]?.length)
          .map((k) => (
            <div
              key={k}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <p className="hfont text-lg">{k}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {groups[k].map((s) => (
                  <span
                    key={s.id}
                    className="rounded-full border border-white/10 bg-black/10 px-3 py-1 text-xs text-white/70"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}
