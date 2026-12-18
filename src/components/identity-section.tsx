"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { portfolioConfig } from "@/data/portfolio";
import { useTranslation } from "@/components/providers/locale-provider";
import { useVnClock } from "@/lib/vn-clock";
import { Reveal } from "@/components/motion-reveal";
import { TungIdPhotoCanvas } from "@/components/tung-id-photo";

export function IdentitySection() {
  const { locale, t } = useTranslation();
  const vnTime = useVnClock();
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [showIdPhoto, setShowIdPhoto] = useState(false);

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
      className="widget-hide relative overflow-x-clip border-b border-[var(--border-hairline)] py-20 sm:py-28"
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

          {/* Right: Scroll-Parallax Portrait Plate (Click to flip to Tiệm Đêm 3x4 ID photo) */}
          <div className="lg:col-span-5">
            <motion.figure
              style={reduced ? undefined : { y: portraitY }}
              className="stage-panel mx-auto max-w-sm overflow-hidden rounded-md p-3 lg:ml-auto lg:mr-0 lg:max-w-md"
            >
              <button
                type="button"
                onClick={() => setShowIdPhoto((prev) => !prev)}
                aria-pressed={showIdPhoto}
                aria-label={
                  locale === "vi"
                    ? showIdPhoto
                      ? "Đang xem ảnh thẻ 3x4 Tiệm Đêm - nhấn để quay lại ảnh chân dung"
                      : "Nhấn vào ảnh để xem ảnh thẻ 3x4 nhân vật Tiệm Đêm"
                    : showIdPhoto
                      ? "Showing Tiệm Đêm 3x4 ID photo - click to switch back to portrait"
                      : "Click portrait to flip to Tiệm Đêm 3x4 ID photo"
                }
                title={
                  locale === "vi"
                    ? showIdPhoto
                      ? "Nhấn để quay lại ảnh thật"
                      : "Nhấn để lật sang ảnh thẻ 3x4 Tiệm Đêm"
                    : showIdPhoto
                      ? "Click to return to portrait"
                      : "Click to flip to Tiệm Đêm 3x4 ID photo"
                }
                style={{ perspective: "1200px" }}
                className="group relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-sm bg-[#eceae4] p-0 text-left focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                <motion.div
                  initial={false}
                  animate={{ rotateY: showIdPhoto ? 180 : 0 }}
                  transition={
                    reduced
                      ? { duration: 0.15 }
                      : { type: "spring", stiffness: 210, damping: 24 }
                  }
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative h-full w-full"
                >
                  {/* Front: Real Studio Portrait */}
                  <div
                    style={{ backfaceVisibility: "hidden" }}
                    className="absolute inset-0 overflow-hidden"
                  >
                    <motion.div
                      style={reduced ? undefined : { scale: portraitScale }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={portfolioConfig.profile.portraitPath}
                        alt={portfolioConfig.profile.name}
                        fill
                        sizes="(max-width: 1024px) 384px, 448px"
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015] dark:brightness-[0.93]"
                      />
                    </motion.div>
                  </div>

                  {/* Back: Tiệm Đêm 3x4 White-Backdrop ID Photo matching portrait 1:1 */}
                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                    className="absolute inset-0 overflow-hidden bg-white dark:brightness-[0.95]"
                  >
                    <TungIdPhotoCanvas active={showIdPhoto} />
                  </div>
                </motion.div>
              </button>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                <span className="text-[var(--text-primary)]">
                  {showIdPhoto
                    ? `${portfolioConfig.profile.name} - 3x4`
                    : portfolioConfig.profile.name}
                </span>
                <span>
                  {showIdPhoto
                    ? "tiệm đêm."
                    : vnTime !== "--:--:--"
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
