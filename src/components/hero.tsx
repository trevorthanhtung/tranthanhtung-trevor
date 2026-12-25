"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowDownRight, ArrowRight } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { useTranslation } from "@/components/providers/locale-provider";
import { useVnClock } from "@/lib/vn-clock";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function Hero() {
  const { locale, t } = useTranslation();
  const vnTime = useVnClock();
  const reduced = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const telemetryRef = useRef<HTMLSpanElement>(null);
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const line1X = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const line2X = useTransform(scrollYProgress, [0, 1], [0, 85]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.12]);

  useEffect(() => {
    const onTelemetry = (e: Event) => {
      const detail = (
        e as CustomEvent<{ rx: number; ry: number; scroll: number }>
      ).detail;
      if (!detail || !telemetryRef.current) return;
      const fx = detail.rx.toFixed(0).padStart(4, " ");
      const fy = detail.ry.toFixed(0).padStart(4, " ");
      const sp = String(detail.scroll).padStart(2, "0");
      telemetryRef.current.textContent = `X${fx} - Y${fy} - ${sp}%`;
    };
    const onEndDrag = () => {
      dragRef.current.active = false;
    };
    window.addEventListener("tt:3d-telemetry", onTelemetry);
    window.addEventListener("pointerup", onEndDrag);
    window.addEventListener("pointercancel", onEndDrag);
    window.addEventListener("blur", onEndDrag);
    return () => {
      window.removeEventListener("tt:3d-telemetry", onTelemetry);
      window.removeEventListener("pointerup", onEndDrag);
      window.removeEventListener("pointercancel", onEndDrag);
      window.removeEventListener("blur", onEndDrag);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if ((e.target as HTMLElement).closest("a, button")) return;
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!dragRef.current.active) return;
    if (e.pointerType === "mouse" && e.buttons === 0) {
      dragRef.current.active = false;
      return;
    }
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    window.dispatchEvent(new CustomEvent("tt:3d-drag", { detail: { dx, dy } }));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ touchAction: "pan-y" }}
      className="widget-compact relative flex min-h-[calc(100dvh-3.5rem)] cursor-grab flex-col justify-between overflow-x-clip border-b border-[var(--border-hairline)] pt-7 pb-5 active:cursor-grabbing sm:pt-12 sm:pb-10 lg:pt-14"
    >
      <div className="fold-container lg:my-auto">
        <motion.div
          style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
          className="grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12"
        >
          <div className="flex flex-col gap-5 sm:gap-7 lg:col-span-8">
            {/* Top metadata line */}
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[var(--text-secondary)]"
            >
              <span className="text-[var(--accent)]">00</span>
              <span>{t.hero.kicker}</span>
              {vnTime !== "--:--:--" ? (
                <span className="widget-hide hidden tabular-nums text-[var(--text-muted)] sm:inline">
                  - {t.identity.localTimeLabel} {vnTime}
                </span>
              ) : null}
            </motion.div>

            {/* Sculptural Kinetic Split Display Name */}
            <h1 className="font-display flex flex-col text-[clamp(2.65rem,8.4vw,8.25rem)] font-medium leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)]">
              <span className="overflow-clip pt-[0.14em] -mt-[0.14em] pb-[0.06em]">
                <motion.span
                  style={reduced ? undefined : { x: line1X }}
                  initial={reduced ? undefined : { y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  {t.hero.line1}
                </motion.span>
              </span>
              <span className="overflow-clip pt-[0.14em] -mt-[0.14em] pb-[0.06em]">
                <motion.span
                  style={reduced ? undefined : { x: line2X }}
                  initial={reduced ? undefined : { y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.78,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block sm:pl-16 lg:pl-24"
                >
                  {t.hero.line2}
                </motion.span>
              </span>
            </h1>

            {/* Bio + Actions */}
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col gap-5 sm:gap-6 sm:pl-2"
            >
              <p className="max-w-xl text-[15px] leading-[1.68] text-[var(--text-secondary)] sm:text-lg">
                {portfolioConfig.profile.bio[locale]}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href="#works"
                  className={cn(
                    buttonVariants({ variant: "default", size: "default" }),
                    "h-10 px-4 sm:h-11 sm:px-5"
                  )}
                >
                  <span>{t.hero.viewWorks}</span>
                  <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
                <a
                  href="#connect"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "default" }),
                    "widget-hide stage-panel h-10 px-4 sm:h-11 sm:px-5"
                  )}
                >
                  <span>{t.hero.connectAction}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Open 3D Stage Breathing Column */}
          <div
            aria-hidden="true"
            className="widget-hide min-h-[250px] sm:min-h-[280px] lg:col-span-4 lg:min-h-[420px]"
          />
        </motion.div>
      </div>

      {/* Bottom Interactive 3D Console */}
      <div className="fold-container widget-hide mt-5 sm:mt-8">
        <div className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3.5 sm:pt-4">
          <span className="truncate font-mono text-[11px] text-[var(--text-muted)] sm:text-xs">
            {t.hero.dragHint}
            <span className="hidden sm:inline">
              {" - "}
              <span ref={telemetryRef} className="tabular-nums text-[var(--text-secondary)]">
                X   0 - Y   0 - 00%
              </span>
            </span>
          </span>

          <div className="flex shrink-0 items-center gap-6">
            <span className="hidden font-mono text-xs text-[var(--text-muted)] lg:inline">
              {t.hero.statusShort}
            </span>
            <a
              href="#works"
              className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)] sm:text-xs"
            >
              <span>{t.hero.scrollHint}</span>
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
