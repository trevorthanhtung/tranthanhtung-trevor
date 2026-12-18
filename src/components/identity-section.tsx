"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { portfolioConfig } from "@/data/portfolio";
import { useTranslation } from "@/components/providers/locale-provider";
import { useVnClock } from "@/lib/vn-clock";
import { Reveal } from "@/components/motion-reveal";

export function IdentitySection() {
  const { locale, t } = useTranslation();
  const vnTime = useVnClock();
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const portraitScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1, 1.04]);

  const { education, certifications, skillGroups } = portfolioConfig.profile;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="widget-hide relative border-b border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <div className="fold-container">
        <div className="hinge-grid grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Narrative + Applied Math & Certifications Spec Table */}
          <div className="flex flex-col gap-10 lg:col-span-7">
            <Reveal y={14}>
              <p className="font-mono text-xs tabular-nums text-[var(--accent)]">
                {t.identity.index} - {t.nav.about}
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.25rem,4.6vw,4rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[var(--text-primary)]">
                {t.identity.title}
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-[1.75] text-[var(--text-secondary)] sm:text-lg">
                {portfolioConfig.profile.aboutStory[locale]}
              </p>
            </Reveal>

            <Reveal delay={0.08} y={14}>
              <dl className="stage-panel divide-y divide-[var(--border-hairline)] rounded-md px-6">
                <div className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <dt className="shrink-0 font-mono text-xs text-[var(--text-muted)]">
                    {t.identity.educationTitle}
                  </dt>
                  <dd className="text-sm text-[var(--text-primary)] sm:text-right">
                    <span className="font-medium">
                      {education.school} - {education.major[locale]}{" "}
                      <span className="font-mono text-xs font-normal tabular-nums text-[var(--text-muted)]">
                        ({education.period[locale]})
                      </span>
                    </span>
                    <span className="mt-1 block text-xs text-[var(--text-secondary)]">
                      {education.focus[locale]}
                    </span>
                  </dd>
                </div>

                <div className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <dt className="shrink-0 font-mono text-xs text-[var(--text-muted)]">
                    {t.identity.certificationsTitle}
                  </dt>
                  <dd className="flex flex-col gap-1 text-sm text-[var(--text-primary)] sm:text-right">
                    {certifications.map((cert) => (
                      <span key={cert.id}>
                        <span className="font-medium">{cert.name}</span>{" "}
                        <span className="text-xs text-[var(--text-muted)]">
                          ({cert.detail[locale]})
                        </span>
                      </span>
                    ))}
                  </dd>
                </div>

                <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <dt className="shrink-0 pt-0.5 font-mono text-xs text-[var(--text-muted)]">
                    {t.identity.stackTitle}
                  </dt>
                  <dd className="flex flex-col gap-1.5 text-xs sm:text-right">
                    {skillGroups.map((group) => (
                      <div key={group.id}>
                        <span className="text-[var(--text-muted)]">
                          {group.label[locale]}:{" "}
                        </span>
                        <span className="font-mono text-[var(--text-primary)]">
                          {group.items.join(" - ")}
                        </span>
                      </div>
                    ))}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* Right: Scroll-Parallax Portrait Plate */}
          <div className="lg:col-span-5">
            <motion.figure
              style={reduced ? undefined : { y: portraitY }}
              className="stage-panel mx-auto max-w-sm overflow-hidden rounded-md p-3 lg:ml-auto lg:mr-0 lg:max-w-md"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#eceae4]">
                <motion.div
                  style={reduced ? undefined : { scale: portraitScale }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={portfolioConfig.profile.portraitPath}
                    alt={portfolioConfig.profile.name}
                    fill
                    sizes="(max-width: 1024px) 384px, 448px"
                    className="object-cover object-top dark:brightness-[0.93]"
                  />
                </motion.div>
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                <span className="text-[var(--text-primary)]">
                  {portfolioConfig.profile.name}
                </span>
                <span>
                  {vnTime !== "--:--:--"
                    ? `${t.identity.localTimeLabel} ${vnTime} - ${t.identity.captionRole}`
                    : t.identity.captionRole}
                </span>
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}
