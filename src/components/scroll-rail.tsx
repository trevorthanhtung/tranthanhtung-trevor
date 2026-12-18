"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useTranslation } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";

const SECTION_IDS = ["hero", "works", "about", "connect"] as const;
type SectionId = (typeof SECTION_IDS)[number];

export function ScrollRail() {
  const { t } = useTranslation();
  const [active, setActive] = useState<SectionId>("hero");
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as SectionId;
            if (SECTION_IDS.includes(id)) {
              setActive(id);
            }
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const labels: Record<SectionId, string> = {
    hero: t.rail.hero,
    works: t.rail.works,
    about: t.rail.about,
    connect: t.rail.connect,
  };

  return (
    <aside
      aria-label="Scroll progress"
      className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 xl:flex"
    >
      <div className="relative h-24 w-px bg-[var(--border-hairline)]">
        <motion.div
          style={{ scaleY }}
          className="h-full w-full origin-top bg-[var(--accent)]"
        />
      </div>

      <nav className="flex flex-col items-end gap-2">
        {SECTION_IDS.map((id, idx) => {
          const isCurrent = active === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-label={labels[id]}
              className={cn(
                "group flex items-center gap-2 font-mono text-[11px] tabular-nums transition-colors duration-150",
                isCurrent
                  ? "text-[var(--accent)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              )}
            >
              <span
                className={cn(
                  "text-[10px] transition-opacity duration-150",
                  isCurrent ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                )}
              >
                {labels[id]}
              </span>
              <span>0{idx}</span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
