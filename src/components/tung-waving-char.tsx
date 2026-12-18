"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  type ActorId,
  type ActorPhysics,
  type CharExpr,
  type IdleMood,
  drawTiMeoRig,
  drawTungRig,
} from "@/components/tiem-dem-rigs";

const IDLE_MOODS: IdleMood[] = ["wave", "glint", "happy"];

const ACTOR_SPEECH: Record<ActorId, Record<CharExpr, { vi: string; en: string }>> = {
  tung: {
    wave: { vi: "hé lô.", en: "hey there." },
    glint: { vi: "ghé tiệm nhé.", en: "drop by." },
    happy: { vi: "mời vô tiệm.", en: "welcome in." },
    worry: { vi: "ủa khoan...", en: "wait a sec..." },
    shock: { vi: "á á thả xuống!", en: "put me down!" },
    dizzy: { vi: "u là trời...", en: "whoa..." },
  },
  timeo: {
    wave: { vi: "meo.", en: "meow." },
    glint: { vi: "méo?", en: "mrrp?" },
    happy: { vi: "prrr.", en: "purrr." },
    worry: { vi: "meo meo!", en: "mew!" },
    shock: { vi: "á meo!!", en: "mrow!!" },
    dizzy: { vi: "mèo méo...", en: "dizzy mew..." },
  },
};

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function stepSpring(
  val: number,
  vel: number,
  target: number,
  stiffness: number,
  damping: number,
  dt: number
): [number, number] {
  const acc = (target - val) * stiffness - vel * damping;
  const nextVel = vel + acc * dt;
  const nextVal = val + nextVel * dt;
  return [nextVal, nextVel];
}

function getPivotH(id: ActorId) {
  return id === "timeo" ? 165 : 300;
}

function createActor(
  id: ActorId,
  x: number,
  startY: number,
  floorY: number,
  scale: number,
  mode: ActorPhysics["mode"],
  phaseOffset: number
): ActorPhysics {
  return {
    id,
    mode,
    cx: x,
    cy: startY,
    vx: 0,
    vy: mode === "fall" ? 60 : 0,
    homeX: x,
    floorY,
    scale,
    bodyAng: 0,
    bodyVel: 0,
    headAng: 0,
    headVel: 0,
    legLAng: 0,
    legLVel: 0,
    legRAng: 0,
    legRVel: 0,
    armRSh: 0.15,
    armRShVel: 0,
    armREl: -0.2,
    armRElVel: 0,
    armLSh: -2.12,
    armLShVel: 0,
    armLEl: -0.35,
    armLElVel: 0,
    squashY: 0,
    squashVel: 0,
    hairLagX: 0,
    hairLagY: 0,
    dragging: false,
    pointerId: null,
    dragStartX: 0,
    dragStartY: 0,
    dragOffsetX: 0,
    dragOffsetY: 0,
    dragMoved: false,
    targetX: x,
    targetY: startY,
    panic: 0,
    recoverTimer: 0,
    walkDir: 1,
    walkPhase: 0,
    moodIdx: 0,
    speechTimer: id === "tung" ? 999 : 3.8,
    phaseOffset,
    puffs: [],
  };
}

export function TungPlayground({
  stageRef,
  anchorRef,
  locale = "vi",
  className,
}: {
  stageRef: React.RefObject<HTMLElement | null>;
  anchorRef: React.RefObject<HTMLDivElement | null>;
  locale?: "vi" | "en";
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hitboxRefs = useRef<Partial<Record<ActorId, HTMLDivElement | null>>>({});
  const bubbleRefs = useRef<Partial<Record<ActorId, HTMLSpanElement | null>>>({});

  const [activeIds, setActiveIds] = useState<ActorId[]>(["tung"]);
  const [hoveredId, setHoveredId] = useState<ActorId | null>(null);
  const [draggingId, setDraggingId] = useState<ActorId | null>(null);
  const [catSummoned, setCatSummoned] = useState(false);
  const [exprMap, setExprMap] = useState<Record<ActorId, CharExpr>>({
    tung: "wave",
    timeo: "wave",
  });

  const actorsRef = useRef<Partial<Record<ActorId, ActorPhysics>>>({});
  const exprMapRef = useRef<Record<ActorId, CharExpr>>({
    tung: "wave",
    timeo: "wave",
  });
  const hoveredIdRef = useRef<ActorId | null>(null);
  const tungClicksRef = useRef(0);
  const tungMovedByUserRef = useRef(false);
  const lastBreakpointRef = useRef<"desktop" | "tablet" | "mobile" | null>(null);
  const catSummonedRef = useRef(false);
  const lookMapRef = useRef<Record<ActorId, { tx: number; ty: number; cx: number; cy: number }>>({
    tung: { tx: 0, ty: 0, cx: 0, cy: 0 },
    timeo: { tx: 0, ty: 0, cx: 0, cy: 0 },
  });
  const boostMapRef = useRef<Record<ActorId, { target: number; current: number }>>({
    tung: { target: 0, current: 0 },
    timeo: { target: 0, current: 0 },
  });
  const stageSizeRef = useRef({ w: 900, h: 440, baseScale: 0.34, floorY: 420 });

  useEffect(() => {
    hoveredIdRef.current = hoveredId;
    (["tung", "timeo"] as const).forEach((id) => {
      boostMapRef.current[id].target = hoveredId === id ? 1 : 0;
    });
  }, [hoveredId]);

  const spawnTiMeo = () => {
    if (catSummonedRef.current) return;
    catSummonedRef.current = true;
    setCatSummoned(true);

    const { w, baseScale, floorY } = stageSizeRef.current;
    const isDesktop = w >= 1024;
    const tung = actorsRef.current.tung;
    const rightPanelStart = isDesktop ? w * (7 / 12) : 0;
    const tungHomeX = tung?.homeX ?? w - 76;

    // Always use the real card bottom floorY so Tí Meo never gets stuck mid-card on mobile!
    const hasSpaceBesideTung = isDesktop && tungHomeX - rightPanelStart > 335;
    const catX = hasSpaceBesideTung
      ? tungHomeX - 86
      : isDesktop
        ? w * 0.29
        : clamp(tungHomeX - 58, w * 0.56, w - 42);
    const catScale = isDesktop ? baseScale * 0.9 : baseScale * 0.74;

    actorsRef.current.timeo = createActor(
      "timeo",
      catX,
      -50,
      floorY,
      catScale,
      "fall",
      2.4
    );

    if (tung) {
      tung.squashY = 0.14;
      tung.squashVel = 2.4;
    }

    setActiveIds(["tung", "timeo"]);
  };

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = mediaQuery.matches;
    const onMotionChange = (ev: MediaQueryListEvent) => {
      reducedMotion = ev.matches;
    };
    mediaQuery.addEventListener("change", onMotionChange);

    let isDarkTheme = document.documentElement.classList.contains("dark");
    const themeObserver = new MutationObserver(() => {
      isDarkTheme = document.documentElement.classList.contains("dark");
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    let stageW = 600;
    let stageH = 440;
    let dpr = 1;

    const computeLayout = () => {
      const stageRect = stage.getBoundingClientRect();
      stageW = Math.max(240, stage.clientWidth || stageRect.width);
      stageH = Math.max(220, stage.clientHeight || stageRect.height);
      const scaleX = stageRect.width > 1 ? stageW / stageRect.width : 1;
      const scaleY = stageRect.height > 1 ? stageH / stageRect.height : 1;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      const cw = Math.round(stageW * dpr);
      const ch = Math.round(stageH * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      const curBreakpoint: "desktop" | "tablet" | "mobile" =
        stageW >= 1024 ? "desktop" : stageW >= 640 ? "tablet" : "mobile";
      const breakpointChanged =
        lastBreakpointRef.current !== null &&
        lastBreakpointRef.current !== curBreakpoint;
      lastBreakpointRef.current = curBreakpoint;
      if (breakpointChanged) {
        tungMovedByUserRef.current = false;
      }

      let baseScale = stageW >= 1024 ? 0.35 : 0.26;
      let homeX = stageW - (stageW >= 1024 ? 76 : 64);
      let homeY = stageH - 18;

      const anchor = anchorRef.current;
      if (anchor) {
        const aRect = anchor.getBoundingClientRect();
        const aWidth = aRect.width * scaleX;
        const aHeight = aRect.height * scaleY;
        if (aWidth > 10 && aHeight > 10) {
          const desiredH = Math.min(205, Math.max(128, aHeight));
          baseScale = desiredH / 565;
          const padRight = Math.max(46, 165 * baseScale);
          const rawHomeX = (aRect.left - stageRect.left) * scaleX + aWidth * 0.5;
          homeX = Math.min(stageW - padRight, rawHomeX);
          homeY = (aRect.bottom - stageRect.top) * scaleY - 8;
        }
      }

      const floorY = Math.min(stageH - 12, Math.max(homeY, stageH - 22));
      stageSizeRef.current = { w: stageW, h: stageH, baseScale, floorY };

      if (!actorsRef.current.tung) {
        actorsRef.current.tung = createActor(
          "tung",
          homeX,
          floorY - 300 * baseScale,
          floorY,
          baseScale,
          "idle",
          0
        );
      } else {
        const tung = actorsRef.current.tung;
        tung.homeX = homeX;
        tung.floorY = floorY;
        tung.scale = baseScale;
        if (!tung.dragging) {
          const padLeft = Math.max(36, 95 * baseScale);
          const padRight = Math.max(46, 165 * baseScale);
          if (!tungMovedByUserRef.current && tung.mode === "idle") {
            tung.cx = homeX;
          } else {
            tung.cx = clamp(tung.cx, padLeft, stageW - padRight);
          }
          if (tung.mode === "idle") {
            tung.cy = floorY - 300 * baseScale;
          }
        }
      }

      const cat = actorsRef.current.timeo;
      if (cat) {
        const isDesktop = stageW >= 1024;
        cat.floorY = floorY;
        cat.scale = isDesktop ? baseScale * 0.9 : baseScale * 0.74;
        if (!cat.dragging) {
          const padX = Math.max(28, 70 * cat.scale);
          cat.cx = clamp(cat.cx, padX, stageW - padX);
          if (cat.mode === "idle") {
            cat.cy = cat.floorY - getPivotH("timeo") * cat.scale;
          }
        }
      }
    };

    computeLayout();
    const layoutRaf = window.requestAnimationFrame(computeLayout);
    window.addEventListener("resize", computeLayout);
    const resizeObserver = new ResizeObserver(computeLayout);
    resizeObserver.observe(stage);
    if (anchorRef.current) resizeObserver.observe(anchorRef.current);

    let inView = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(stage);

    const onPointerMoveWindow = (e: PointerEvent) => {
      if (!inView || reducedMotion) return;
      const rect = stage.getBoundingClientRect();
      (["tung", "timeo"] as const).forEach((id) => {
        const a = actorsRef.current[id];
        if (!a) return;
        const headScreenX = rect.left + a.cx;
        const headScreenY =
          rect.top + a.cy - (id === "timeo" ? 20 : 90) * a.scale;
        lookMapRef.current[id].tx = clamp((e.clientX - headScreenX) / 360, -1, 1);
        lookMapRef.current[id].ty = clamp(
          (e.clientY - headScreenY) / 300,
          -0.7,
          0.7
        );
      });
    };

    const onPointerLeaveWindow = () => {
      (["tung", "timeo"] as const).forEach((id) => {
        lookMapRef.current[id].tx = 0;
        lookMapRef.current[id].ty = 0;
      });
    };

    window.addEventListener("pointermove", onPointerMoveWindow, {
      passive: true,
    });
    window.addEventListener("pointerleave", onPointerLeaveWindow);

    let rafId = 0;
    const startMs = performance.now();
    let prevMs = startMs;
    let renderedFirstFrame = false;

    const tick = (nowMs: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!inView && renderedFirstFrame) {
        prevMs = nowMs;
        return;
      }
      renderedFirstFrame = true;

      const dt = Math.min(0.035, Math.max(0.004, (nowMs - prevMs) / 1000));
      prevMs = nowMs;
      const t = (nowMs - startMs) / 1000;

      const actorOrder: ActorId[] = ["tung", "timeo"];
      let exprDirty = false;
      const nextExprMap = { ...exprMapRef.current };

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, stageW, stageH);

      for (const id of actorOrder) {
        const phys = actorsRef.current[id];
        if (!phys) continue;

        const s = phys.scale;
        const pivotH = getPivotH(id);
        const isCat = id === "timeo";

        const look = lookMapRef.current[id];
        look.cx += (look.tx - look.cx) * Math.min(1, dt * 8);
        look.cy += (look.ty - look.cy) * Math.min(1, dt * 8);

        const boost = boostMapRef.current[id];
        boost.current += (boost.target - boost.current) * Math.min(1, dt * 9);

        if (isCat && phys.speechTimer > 0 && !phys.dragging) {
          phys.speechTimer = Math.max(0, phys.speechTimer - dt);
        }

        const padLeft = Math.max(32, (isCat ? 70 : 95) * s);
        const padRight = Math.max(36, (isCat ? 70 : 185) * s);
        const minCollarY = Math.max(54, (isCat ? 110 : 220) * s);
        const maxCollarY = phys.floorY - pivotH * s;

        const prevVx = phys.vx;
        const prevVy = phys.vy;

        if (phys.mode === "drag") {
          const clampedTx = clamp(phys.targetX, padLeft, stageW - padRight);
          const clampedTy = clamp(
            phys.targetY,
            minCollarY,
            phys.floorY - (isCat ? 110 : 220) * s
          );
          const followRate = Math.min(1, dt * 24);
          const nextCx = phys.cx + (clampedTx - phys.cx) * followRate;
          const nextCy = phys.cy + (clampedTy - phys.cy) * followRate;
          const instVx = (nextCx - phys.cx) / dt;
          const instVy = (nextCy - phys.cy) / dt;
          phys.vx = phys.vx * 0.55 + instVx * 0.45;
          phys.vy = phys.vy * 0.55 + instVy * 0.45;
          phys.cx = nextCx;
          phys.cy = nextCy;

          const speed = Math.hypot(phys.vx, phys.vy);
          if (speed > 460) {
            phys.panic = Math.min(1, phys.panic + dt * 4.5);
          } else {
            phys.panic = Math.max(0, phys.panic - dt * 1.4);
          }
        } else if (phys.mode === "fall") {
          phys.vy += 2450 * dt;
          phys.vx *= Math.pow(0.92, dt * 60);
          phys.cx += phys.vx * dt;
          phys.cy += phys.vy * dt;

          if (phys.cx < padLeft) {
            phys.cx = padLeft;
            phys.vx = Math.abs(phys.vx) * 0.45;
            phys.bodyVel -= 4.5;
          } else if (phys.cx > stageW - padRight) {
            phys.cx = stageW - padRight;
            phys.vx = -Math.abs(phys.vx) * 0.45;
            phys.bodyVel += 4.5;
          }

          if (phys.cy >= maxCollarY) {
            const impact = Math.abs(phys.vy);
            phys.cy = maxCollarY;
            phys.vx = 0;
            phys.vy = 0;

            const squashAmt = clamp(impact / 1500, 0.12, 0.28);
            phys.squashY = -squashAmt;
            phys.squashVel = -squashAmt * 3.5;
            phys.headVel += (Math.random() - 0.5) * 4;

            for (let i = 0; i < 6; i++) {
              const dir = i < 3 ? -1 : 1;
              phys.puffs.push({
                x: phys.cx + dir * (10 + Math.random() * 14),
                y: phys.floorY - 2,
                vx: dir * (35 + Math.random() * 65),
                vy: -(18 + Math.random() * 42),
                r: 3 + Math.random() * 3.5,
                life: 0,
                maxLife: 0.38 + Math.random() * 0.22,
              });
            }

            const isDesktop = stageW >= 1024;
            const rightPanelStart = isDesktop ? stageW * (7 / 12) : 0;
            const tungHomeX = actorsRef.current.tung?.homeX ?? stageW - 76;
            const inButtonZone =
              !isCat &&
              phys.cx >= rightPanelStart - 10 &&
              phys.cx < tungHomeX - 42;
            const wasThrown = phys.panic > 0.2 || impact > 950;
            phys.mode = wasThrown || inButtonZone ? "recover" : "idle";
            phys.recoverTimer = wasThrown ? 0.9 : inButtonZone ? 0.35 : 0;
            phys.panic = 0;
          }
        } else if (phys.mode === "recover") {
          phys.cy = maxCollarY;
          phys.recoverTimer -= dt;
          if (phys.recoverTimer <= 0) {
            const isDesktop = stageW >= 1024;
            const rightPanelStart = isDesktop ? stageW * (7 / 12) : 0;
            const tungHomeX = actorsRef.current.tung?.homeX ?? stageW - 76;
            const inButtonZone =
              !isCat &&
              phys.cx >= rightPanelStart - 10 &&
              phys.cx < tungHomeX - 42;
            if (inButtonZone) {
              phys.mode = "walk";
              phys.walkDir = phys.homeX >= phys.cx ? 1 : -1;
            } else {
              phys.mode = "idle";
            }
          }
        } else if (phys.mode === "walk") {
          const dx = phys.homeX - phys.cx;
          const walkSpeed = 165;
          if (Math.abs(dx) <= 6) {
            phys.cx = phys.homeX;
            phys.cy = maxCollarY;
            phys.mode = "idle";
          } else {
            phys.walkDir = dx > 0 ? 1 : -1;
            phys.cx += phys.walkDir * Math.min(Math.abs(dx), walkSpeed * dt);
            phys.cy = maxCollarY;
            phys.walkPhase += dt * 11.5;
          }
        } else {
          phys.cy = maxCollarY;
          phys.vx = 0;
          phys.vy = 0;
        }

        const ax = clamp((phys.vx - prevVx) / dt, -9000, 9000);
        const ay = clamp((phys.vy - prevVy) / dt, -9000, 9000);

        const isDragging = phys.mode === "drag";
        const isFalling = phys.mode === "fall";

        let bodyTarget = reducedMotion
          ? 0
          : Math.sin(t * 0.9 + phys.phaseOffset) * 0.008;
        if (isDragging) {
          bodyTarget = clamp(-phys.vx / 720, -0.78, 0.78);
          phys.bodyVel += clamp(-ax / 4600, -18, 18) * dt;
        } else if (isFalling) {
          bodyTarget = clamp(phys.vx / 1100, -0.35, 0.35);
        } else if (phys.mode === "walk") {
          bodyTarget = phys.walkDir * 0.06;
        }
        [phys.bodyAng, phys.bodyVel] = stepSpring(
          phys.bodyAng,
          phys.bodyVel,
          bodyTarget,
          isDragging ? 62 : 110,
          isDragging ? 5.6 : 9.5,
          dt
        );
        phys.bodyAng = clamp(phys.bodyAng, -1.05, 1.05);

        let headTarget = reducedMotion
          ? 0
          : Math.sin(t * 0.85 + phys.phaseOffset) * 0.015;
        if (isDragging) {
          headTarget = clamp(
            -phys.bodyAng * 0.45 +
              Math.sin(t * (10 + phys.panic * 14)) * (0.04 + phys.panic * 0.08),
            -0.42,
            0.42
          );
          phys.headVel += clamp(-ax / 6200, -14, 14) * dt;
        } else if (isFalling) {
          headTarget = clamp(-phys.bodyAng * 0.35, -0.3, 0.3);
        } else if (phys.mode === "recover") {
          headTarget = Math.sin(t * 16) * 0.12 * clamp(phys.recoverTimer, 0, 1);
        }
        [phys.headAng, phys.headVel] = stepSpring(
          phys.headAng,
          phys.headVel,
          headTarget,
          130,
          9.2,
          dt
        );

        let legLTarget = 0;
        let legRTarget = 0;
        if (isDragging) {
          const kickFreq = 9.5 + phys.panic * 9;
          const kickAmp = 0.14 + phys.panic * 0.24;
          const inertiaSwing = clamp(-phys.vx / 950, -0.52, 0.52);
          legLTarget = inertiaSwing + Math.sin(t * kickFreq) * kickAmp - 0.08;
          legRTarget =
            inertiaSwing + Math.sin(t * kickFreq + 2.3) * kickAmp + 0.08;
          phys.legLVel += clamp(-ax / 4000, -16, 16) * dt;
          phys.legRVel += clamp(-ax / 4400, -16, 16) * dt;
        } else if (isFalling) {
          legLTarget = -0.22 + Math.sin(t * 14) * 0.12;
          legRTarget = 0.22 - Math.sin(t * 14) * 0.12;
        } else if (phys.mode === "walk") {
          const stride = Math.sin(phys.walkPhase) * 0.34;
          legLTarget = stride;
          legRTarget = -stride;
        }
        [phys.legLAng, phys.legLVel] = stepSpring(
          phys.legLAng,
          phys.legLVel,
          legLTarget,
          isDragging ? 74 : 135,
          isDragging ? 5.2 : 10.5,
          dt
        );
        [phys.legRAng, phys.legRVel] = stepSpring(
          phys.legRAng,
          phys.legRVel,
          legRTarget,
          isDragging ? 64 : 135,
          isDragging ? 4.8 : 10.5,
          dt
        );

        if (!isCat) {
          const mood = IDLE_MOODS[phys.moodIdx];
          let rShT = 0.15;
          let rElT = -0.2;
          let lShT = -2.12;
          let lElT = -0.35;

          if (isDragging) {
            const flailFreq = 11 + phys.panic * 10;
            const flailAmp = 0.24 + phys.panic * 0.42;
            const airLift = clamp(phys.vy / 850, -0.45, 0.9);
            rShT = 1.15 + airLift + Math.sin(t * flailFreq) * flailAmp;
            rElT = -0.55 + Math.cos(t * flailFreq) * (0.28 + phys.panic * 0.3);
            lShT = -1.15 - airLift + Math.sin(t * flailFreq + 2.1) * flailAmp;
            lElT =
              0.55 - Math.cos(t * flailFreq + 2.1) * (0.28 + phys.panic * 0.3);
          } else if (isFalling) {
            rShT = 2.45 + Math.sin(t * 16) * 0.22;
            rElT = 0.25;
            lShT = -2.45 - Math.sin(t * 16) * 0.22;
            lElT = -0.25;
          } else if (phys.mode === "recover") {
            rShT = 0.32;
            rElT = -0.55;
            lShT = -0.32;
            lElT = 0.55;
          } else if (phys.mode === "walk") {
            const swing = Math.sin(phys.walkPhase) * 0.38;
            rShT = 0.15 - swing;
            rElT = -0.3;
            lShT = -0.15 + swing;
            lElT = 0.3;
          } else if (mood === "glint") {
            rShT = 0.62;
            rElT = -2.28;
            lShT = -0.2 + (reducedMotion ? 0 : Math.sin(t * 1.5) * 0.02);
            lElT = 0.28;
          } else {
            const waveCycle = t % 4.6;
            const baseEnv =
              waveCycle < 2.6 ? Math.sin((waveCycle / 2.6) * Math.PI) : 0.16;
            const waveEnv = reducedMotion
              ? 0
              : Math.min(1, Math.max(baseEnv, mood === "happy" ? 0.95 : boost.current));
            const waveFreq = (mood === "happy" ? 9.2 : 7.4) + boost.current * 1.8;
            const waveOsc = reducedMotion ? 0.12 : Math.sin(t * waveFreq);
            const wristLag = reducedMotion ? 0.08 : Math.sin(t * waveFreq - 0.55);

            rShT = 0.15 + (reducedMotion ? 0 : Math.sin(t * 1.4) * 0.018);
            rElT = -0.2;
            lShT =
              -2.12 +
              waveOsc * (0.21 * waveEnv) +
              (reducedMotion ? 0 : Math.sin(t * 1.6) * 0.025);
            lElT = -0.35 + wristLag * (0.18 * waveEnv);
          }

          const armStiff = isDragging ? 95 : 150;
          const armDamp = isDragging ? 7.5 : 13;
          [phys.armRSh, phys.armRShVel] = stepSpring(
            phys.armRSh,
            phys.armRShVel,
            rShT,
            armStiff,
            armDamp,
            dt
          );
          [phys.armREl, phys.armRElVel] = stepSpring(
            phys.armREl,
            phys.armRElVel,
            rElT,
            armStiff,
            armDamp,
            dt
          );
          [phys.armLSh, phys.armLShVel] = stepSpring(
            phys.armLSh,
            phys.armLShVel,
            lShT,
            armStiff,
            armDamp,
            dt
          );
          [phys.armLEl, phys.armLElVel] = stepSpring(
            phys.armLEl,
            phys.armLElVel,
            lElT,
            armStiff,
            armDamp,
            dt
          );
        }

        const stretchTarget = isDragging
          ? clamp(-phys.vy / 2600, -0.05, 0.08)
          : isFalling
            ? clamp(phys.vy / 4000, -0.04, 0.08)
            : 0;
        [phys.squashY, phys.squashVel] = stepSpring(
          phys.squashY,
          phys.squashVel,
          stretchTarget,
          240,
          13,
          dt
        );

        const targetHairX = clamp(-phys.vx / 140 - phys.headVel * 2.2, -9, 9);
        const targetHairY = clamp(-phys.vy / 180 + ay / 1400, -7, 6);
        phys.hairLagX += (targetHairX - phys.hairLagX) * Math.min(1, dt * 12);
        phys.hairLagY += (targetHairY - phys.hairLagY) * Math.min(1, dt * 12);

        for (let i = phys.puffs.length - 1; i >= 0; i--) {
          const p = phys.puffs[i];
          p.life += dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vx *= 0.92;
          p.vy *= 0.92;
          if (p.life >= p.maxLife) {
            phys.puffs.splice(i, 1);
          }
        }

        let expr: CharExpr = IDLE_MOODS[phys.moodIdx];
        if (isDragging) {
          expr = phys.panic > 0.42 ? "shock" : "worry";
        } else if (isFalling) {
          expr = phys.vy > 480 ? "shock" : "happy";
        } else if (phys.mode === "recover") {
          expr = "dizzy";
        } else if (phys.mode === "walk") {
          expr = "wave";
        }
        if (nextExprMap[id] !== expr) {
          nextExprMap[id] = expr;
          exprDirty = true;
        }

        const isDesktop = stageW >= 1024;
        const bannerBottomY = (stageW * 9) / 16;
        const isOverBanner = isDesktop
          ? phys.cx < stageW * (7 / 12)
          : phys.cy < bannerBottomY;
        const overDarkSurface = isDarkTheme || isOverBanner;

        if (isCat) {
          drawTiMeoRig(
            ctx,
            phys,
            expr,
            t,
            look.cx,
            overDarkSurface,
            reducedMotion
          );
        } else {
          drawTungRig(
            ctx,
            phys,
            expr,
            t,
            look.cx,
            look.cy,
            boost.current,
            overDarkSurface,
            reducedMotion
          );
        }

        const hb = hitboxRefs.current[id];
        if (hb) {
          const hbW = Math.round((isCat ? 155 : 230) * s);
          const hbH = Math.round((isCat ? 280 : 525) * s);
          const left = phys.cx - hbW * 0.48;
          const top = phys.cy - (isCat ? 115 : 220) * s;
          hb.style.width = `${hbW}px`;
          hb.style.height = `${hbH}px`;
          hb.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0)`;
        }

        const bb = bubbleRefs.current[id];
        if (bb) {
          const headClearance = isCat ? 112 * s + 12 : 244 * s + 14;
          const bx = clamp(phys.cx, 66, stageW - 66);
          const by = clamp(phys.cy - headClearance, 34, stageH - 36);
          bb.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 0) translate(-50%, -100%)`;

          const showBubble =
            !isCat ||
            phys.dragging ||
            hoveredIdRef.current === id ||
            phys.speechTimer > 0 ||
            phys.mode === "recover";
          bb.style.opacity = showBubble ? "1" : "0";
        }
      }

      ctx.restore();

      if (exprDirty) {
        exprMapRef.current = nextExprMap;
        setExprMap(nextExprMap);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(layoutRaf);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", computeLayout);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      mediaQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("pointermove", onPointerMoveWindow);
      window.removeEventListener("pointerleave", onPointerLeaveWindow);
    };
  }, [stageRef, anchorRef]);

  const handlePointerDown = (
    id: ActorId,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    const stage = stageRef.current;
    const phys = actorsRef.current[id];
    if (!stage || !phys) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;

    const rect = stage.getBoundingClientRect();
    const { w: sw, h: sh } = stageSizeRef.current;
    const sx = rect.width > 1 ? sw / rect.width : 1;
    const sy = rect.height > 1 ? sh / rect.height : 1;
    const px = (e.clientX - rect.left) * sx;
    const py = (e.clientY - rect.top) * sy;

    e.currentTarget.setPointerCapture(e.pointerId);
    phys.pointerId = e.pointerId;
    phys.dragging = true;
    phys.dragMoved = false;
    phys.dragStartX = px;
    phys.dragStartY = py;
    phys.dragOffsetX = clamp(px - phys.cx, -24, 24) * 0.35;
    phys.dragOffsetY = clamp(py - phys.cy, -40, 40) * 0.35;
    phys.targetX = px - phys.dragOffsetX;
    phys.targetY = py - phys.dragOffsetY;
    phys.mode = "drag";
    phys.panic = 0;
    phys.speechTimer = 3.0;
    setDraggingId(id);
  };

  const handlePointerMove = (
    id: ActorId,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    const stage = stageRef.current;
    const phys = actorsRef.current[id];
    if (!stage || !phys || !phys.dragging || phys.pointerId !== e.pointerId) {
      return;
    }

    const rect = stage.getBoundingClientRect();
    const { w: sw, h: sh } = stageSizeRef.current;
    const sx = rect.width > 1 ? sw / rect.width : 1;
    const sy = rect.height > 1 ? sh / rect.height : 1;
    const px = (e.clientX - rect.left) * sx;
    const py = (e.clientY - rect.top) * sy;

    if (
      !phys.dragMoved &&
      Math.hypot(px - phys.dragStartX, py - phys.dragStartY) > 7
    ) {
      phys.dragMoved = true;
      if (id === "tung") {
        tungMovedByUserRef.current = true;
      }
    }

    phys.targetX = px - phys.dragOffsetX;
    phys.targetY = py - phys.dragOffsetY;
  };

  const finishDrag = (id: ActorId, e: React.PointerEvent<HTMLDivElement>) => {
    const phys = actorsRef.current[id];
    if (!phys || !phys.dragging || phys.pointerId !== e.pointerId) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const wasClickOnly = !phys.dragMoved;
    phys.dragging = false;
    phys.pointerId = null;
    setDraggingId(null);

    if (wasClickOnly) {
      phys.mode = "idle";
      phys.vx = 0;
      phys.vy = 0;
      phys.moodIdx = (phys.moodIdx + 1) % IDLE_MOODS.length;
      phys.speechTimer = 3.2;
      boostMapRef.current[id].current = 1;

      if (id === "tung") {
        tungClicksRef.current += 1;
        if (tungClicksRef.current === 3 && !catSummonedRef.current) {
          spawnTiMeo();
        }
      }
      return;
    }

    phys.vx = clamp(phys.vx * 0.42, -620, 620);
    phys.vy = clamp(phys.vy * 0.32, -520, 420);
    phys.mode = "fall";
    phys.speechTimer = 2.6;
  };

  return (
    <div
      className={cn(
        "widget-hide pointer-events-none absolute inset-0 z-20 overflow-hidden",
        className
      )}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      {activeIds.map((id) => {
        const expr = exprMap[id];
        const line =
          id === "tung" && catSummoned && expr === "wave"
            ? locale === "vi"
              ? "có Tí Meo nè."
              : "here's Ti Meo."
            : ACTOR_SPEECH[id][expr][locale];
        const isDraggingThis = draggingId === id;

        return (
          <React.Fragment key={id}>
            <span
              ref={(el) => {
                bubbleRefs.current[id] = el;
              }}
              aria-live="polite"
              className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)] px-2.5 py-1 font-mono text-[11px] leading-none text-[var(--text-secondary)] shadow-xs transition-opacity duration-200"
            >
              {line}
            </span>

            <div
              ref={(el) => {
                hitboxRefs.current[id] = el;
              }}
              role="button"
              tabIndex={0}
              aria-label={
                locale === "vi"
                  ? id === "timeo"
                    ? "Mèo đen Tí Meo (tiệm đêm.) - nhấn hoặc giữ kéo quanh thẻ"
                    : "Nhân vật Tùng (tiệm đêm.) - nhấn để đổi biểu cảm hoặc giữ kéo quanh thẻ"
                  : id === "timeo"
                    ? "Ti Meo black cat (tiem dem.) - click or drag around card"
                    : "Tung character (tiem dem.) - click or drag around card"
              }
              title={
                locale === "vi"
                  ? id === "tung" && !catSummoned
                    ? "Giữ kéo đi chơi hoặc nhấn 3 lần gọi Tí Meo"
                    : "Giữ kéo đi chơi hoặc nhấn để đổi biểu cảm"
                  : id === "tung" && !catSummoned
                    ? "Drag around or click 3 times to summon Ti Meo"
                    : "Drag around or click to change expression"
              }
              onMouseEnter={() => setHoveredId(id)}
              onMouseLeave={() =>
                setHoveredId((prev) => (prev === id ? null : prev))
              }
              onPointerDown={(e) => handlePointerDown(id, e)}
              onPointerMove={(e) => handlePointerMove(id, e)}
              onPointerUp={(e) => finishDrag(id, e)}
              onPointerCancel={(e) => finishDrag(id, e)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  const phys = actorsRef.current[id];
                  if (!phys) return;
                  phys.moodIdx = (phys.moodIdx + 1) % IDLE_MOODS.length;
                  phys.speechTimer = 3.2;
                  boostMapRef.current[id].current = 1;
                  if (id === "tung") {
                    tungClicksRef.current += 1;
                    if (tungClicksRef.current === 3 && !catSummonedRef.current) {
                      spawnTiMeo();
                    }
                  }
                }
              }}
              className={cn(
                "pointer-events-auto absolute left-0 top-0 touch-none select-none rounded-md focus-visible:outline-2 focus-visible:outline-[var(--accent)]",
                isDraggingThis ? "cursor-grabbing" : "cursor-grab"
              )}
            />
          </React.Fragment>
        );
      })}
    </div>
  );
}
