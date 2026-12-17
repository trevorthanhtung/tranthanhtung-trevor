"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowDownRight } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { useTranslation } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/magnetic";
import { Spatial3DStage, type Spatial3DMode } from "@/components/spatial-3d-stage";

export function Hero() {
  const { locale, t } = useTranslation();
  const [mode, setMode] = useState<Spatial3DMode>("chrome");
  const sectionRef = useRef<HTMLElement>(null);
  const telemetryDomRef = useRef<HTMLSpanElement>(null);
  const dragStateRef = useRef({ active: false, lastX: 0, lastY: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  useEffect(() => {
    const handleTelemetry = (event: Event) => {
      const detail = (event as CustomEvent<{ rx: number; ry: number }>).detail;
      if (!detail || !telemetryDomRef.current) return;
      const fx = detail.rx.toFixed(1).padStart(5, " ");
      const fy = detail.ry.toFixed(1).padStart(5, " ");
      telemetryDomRef.current.textContent = `X${fx} - Y${fy}`;
    };

    window.addEventListener("tt:3d-telemetry", handleTelemetry);
    return () => window.removeEventListener("tt:3d-telemetry", handleTelemetry);
  }, []);

  const handleModeChange = (next: Spatial3DMode) => {
    setMode(next);
    window.dispatchEvent(new CustomEvent("tt:3d-mode", { detail: next }));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;
    dragStateRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.lastX;
    const dy = e.clientY - dragStateRef.current.lastY;
    dragStateRef.current.lastX = e.clientX;
    dragStateRef.current.lastY = e.clientY;
    window.dispatchEvent(new CustomEvent("tt:3d-drag", { detail: { dx, dy } }));
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
  };

  const modes: Spatial3DMode[] = ["chrome", "wireframe", "orbital"];

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ touchAction: "pan-y" }}
      className="spatial-grid widget-compact relative flex min-h-[calc(100dvh-3.5rem)] flex-col justify-between overflow-hidden border-b border-zinc-200/80 py-10 dark:border-slate-800/70 sm:py-14"
    >
      <Spatial3DStage />

      <div className="fold-container relative z-10 my-auto">
        <motion.div
          style={{ opacity: heroOpacity }}
          className="grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]"
        >
          <motion.div style={{ y: textY }} className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono text-zinc-900 dark:text-slate-100">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                {portfolioConfig.profile.role[locale]}
              </span>
              <span className="widget-hide text-zinc-400 dark:text-slate-600">-</span>
              <span className="widget-hide font-mono text-xs text-zinc-500 dark:text-slate-400">
                {t.hero.eyebrow}
              </span>
            </div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-4xl font-semibold tracking-[-0.04em] leading-[0.94] text-zinc-900 dark:text-slate-100 sm:text-6xl lg:text-[4.75rem]"
              >
                {portfolioConfig.profile.brandWordmark}
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="widget-hide font-mono text-xs text-zinc-600 dark:text-slate-400"
            >
              {portfolioConfig.profile.status[locale]}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-lg text-sm leading-relaxed text-zinc-600 dark:text-slate-300 sm:text-base"
            >
              {portfolioConfig.profile.bio[locale]}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <Magnetic>
                <a href="#works">
                  <Button type="button" size="default" className="gap-1.5">
                    <span>{t.hero.viewWorks}</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </Button>
                </a>
              </Magnetic>

              <Magnetic className="widget-hide">
                <a href="#connect">
                  <Button
                    type="button"
                    variant="outline"
                    size="default"
                    className="bg-[#f6f7f9]/90 dark:bg-[#06080e]/90"
                  >
                    {t.hero.connectAction}
                  </Button>
                </a>
              </Magnetic>
            </motion.div>
          </motion.div>

          {/* Open Interactive 3D Stage Drag Zone */}
          <div
            aria-hidden="true"
            className="widget-hide min-h-[210px] cursor-grab active:cursor-grabbing sm:min-h-[260px] md:min-h-[420px]"
          />
        </motion.div>
      </div>

      {/* Bottom Spatial HUD Controls */}
      <div className="fold-container widget-hide relative z-10 mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-4 dark:border-slate-800/70">
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label={t.hero.modeLabel}
              className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white/90 p-0.5 dark:border-slate-800 dark:bg-[#0c1018]/90"
            >
              {modes.map((item) => {
                const isActive = mode === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleModeChange(item)}
                    className={cn(
                      "rounded-sm px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer",
                      isActive
                        ? "bg-zinc-900 text-zinc-50 dark:bg-slate-100 dark:text-slate-950"
                        : "text-zinc-600 hover:text-zinc-900 dark:text-slate-400 dark:hover:text-slate-100"
                    )}
                  >
                    {t.hero.modes[item]}
                  </button>
                );
              })}
            </div>

            <span className="hidden font-mono text-[11px] text-zinc-500 dark:text-slate-400 sm:inline">
              {t.hero.dragHint} -{" "}
              <span ref={telemetryDomRef} className="tabular-nums">
                X  0.0 - Y  0.0
              </span>
            </span>
          </div>

          <a
            href="#works"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500 transition-colors hover:text-zinc-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            <span>{t.hero.scrollHint}</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
