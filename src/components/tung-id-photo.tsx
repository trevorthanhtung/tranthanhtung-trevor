"use client";

import React, { useEffect, useRef } from "react";

const TUNG = {
  skin: "#dfb088",
  hair: "#181617",
  shirt: "#16171b",
  ink: "#1c1917",
  outline: "#18181b",
  headRx: 83,
  headRy: 93,
  eyeRx: 13.6,
  eyeRy: 9.5,
  pupScale: 0.94,
  browW: 5.6,
} as const;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number | [number, number, number, number],
  fill: string | null,
  stroke: string | null,
  lw = 4
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.lineWidth = lw;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function renderIdPhoto(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  lookDx: number,
  lookDy: number,
  reducedMotion: boolean
) {
  ctx.clearRect(0, 0, w, h);

  // 1. Clean pure white passport/ID studio backdrop matching the real portrait 1:1
  const bg = ctx.createRadialGradient(
    w * 0.5,
    h * 0.36,
    w * 0.1,
    w * 0.5,
    h * 0.48,
    Math.max(w, h) * 0.78
  );
  bg.addColorStop(0, "#ffffff");
  bg.addColorStop(0.75, "#fcfcfd");
  bg.addColorStop(1, "#f3f4f6");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // 2. Match exact 1:1 portrait framing:
  // Hair crown at ~5% from top, chin at ~63%, neck down to ~72%, broad black tee shoulders filling 100% width to bottom!
  // In rig coords: head crown is at y = -206 (relative to head base), chin at y = +9 -> head total ~215u.
  // Desired head height = ~58% of frame height -> scale = (h * 0.58) / 215.
  const scale = Math.min((w * 0.58) / 188, (h * 0.58) / 214);
  const cx = w * 0.5;
  // Place head base (chin ~ +9u from headBase) at y = h * 0.615
  const headBaseScreenY = h * 0.612;
  const breath = reducedMotion ? 0 : Math.sin(t * 1.6) * 0.9;

  ctx.save();
  ctx.translate(cx, headBaseScreenY);
  ctx.scale(scale, scale);

  // 3. Broad, natural human shoulders & black crew-neck tee filling width cleanly like the real photo
  const halfFrameW = w / (2 * scale) + 18;
  const bottomY = (h - headBaseScreenY) / scale + 18;
  const shoulderTopY = 44 + breath;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-halfFrameW, bottomY);
  ctx.lineTo(-halfFrameW, shoulderTopY + 56);
  ctx.bezierCurveTo(
    -halfFrameW * 0.85,
    shoulderTopY + 12,
    -84,
    shoulderTopY + 4,
    -42,
    shoulderTopY - 8
  );
  ctx.lineTo(42, shoulderTopY - 8);
  ctx.bezierCurveTo(
    84,
    shoulderTopY + 4,
    halfFrameW * 0.85,
    shoulderTopY + 12,
    halfFrameW,
    shoulderTopY + 56
  );
  ctx.lineTo(halfFrameW, bottomY);
  ctx.closePath();
  ctx.fillStyle = TUNG.shirt;
  ctx.fill();

  // Subtle matte fabric depth & shoulder light matching studio portrait
  ctx.save();
  ctx.clip();
  const shirtShade = ctx.createLinearGradient(-halfFrameW, shoulderTopY, halfFrameW, bottomY);
  shirtShade.addColorStop(0, "rgba(255, 255, 255, 0.05)");
  shirtShade.addColorStop(0.55, "rgba(0, 0, 0, 0)");
  shirtShade.addColorStop(1, "rgba(0, 0, 0, 0.24)");
  ctx.fillStyle = shirtShade;
  ctx.fillRect(-halfFrameW, shoulderTopY - 20, halfFrameW * 2, bottomY - shoulderTopY + 40);
  ctx.restore();

  ctx.lineWidth = 4.6;
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#09090b";
  ctx.stroke();

  // Realistic ribbed crew-neck collar band
  ctx.beginPath();
  ctx.moveTo(-46, shoulderTopY - 6);
  ctx.quadraticCurveTo(0, shoulderTopY + 44, 46, shoulderTopY - 6);
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.strokeStyle = "#23252c";
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-45, shoulderTopY - 6);
  ctx.quadraticCurveTo(0, shoulderTopY + 43, 45, shoulderTopY - 6);
  ctx.lineWidth = 4.2;
  ctx.strokeStyle = "#09090b";
  ctx.stroke();

  // Exposed collarbone/throat V-dip inside crew-neck
  ctx.beginPath();
  ctx.moveTo(-36, shoulderTopY - 12);
  ctx.quadraticCurveTo(0, shoulderTopY + 34, 36, shoulderTopY - 12);
  ctx.closePath();
  ctx.fillStyle = TUNG.skin;
  ctx.fill();
  ctx.restore();

  // 4. Natural-width neck matching real portrait proportions + soft chin shadow
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-36, -18 + breath);
  ctx.lineTo(-39, shoulderTopY + 12);
  ctx.quadraticCurveTo(0, shoulderTopY + 34, 39, shoulderTopY + 12);
  ctx.lineTo(36, -18 + breath);
  ctx.closePath();
  ctx.fillStyle = TUNG.skin;
  ctx.fill();

  ctx.save();
  ctx.clip();
  // Subtle right-side neck shading + chin cast shadow
  ctx.fillStyle = "rgba(28, 25, 23, 0.12)";
  ctx.fillRect(10, -24 + breath, 36, shoulderTopY + 60);
  ctx.fillStyle = "rgba(28, 25, 23, 0.22)";
  ctx.beginPath();
  ctx.ellipse(0, 6 + breath, 44, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.lineWidth = 4.4;
  ctx.strokeStyle = TUNG.ink;
  ctx.beginPath();
  ctx.moveTo(-36, -12 + breath);
  ctx.lineTo(-38.5, shoulderTopY + 6);
  ctx.moveTo(36, -12 + breath);
  ctx.lineTo(38.5, shoulderTopY + 6);
  ctx.stroke();
  ctx.restore();

  // 5. Head group (Tiệm Đêm Tùng)
  ctx.save();
  ctx.translate(0, breath);

  const headTurn = Math.max(-0.14, Math.min(0.14, lookDx * 0.12));
  const headPitch = Math.max(-0.1, Math.min(0.1, lookDy * 0.09));
  const hasParallax = Math.abs(headTurn) > 0.004 || Math.abs(headPitch) > 0.004;

  // Ears
  const earOff = TUNG.headRx - 1;
  const earY = -78 - headPitch * 3;
  const earRy = 20.5;
  [-earOff, earOff].forEach((ex) => {
    const isFarEar = hasParallax && ex * headTurn > 0;
    const earShiftX = hasParallax
      ? isFarEar
        ? -headTurn * 12
        : -headTurn * 5
      : 0;
    const earRx = isFarEar
      ? Math.max(7, 14.5 * (1 - Math.abs(headTurn) * 0.55))
      : 14.5;
    ctx.beginPath();
    ctx.ellipse(ex + earShiftX, earY, earRx, earRy, 0, 0, Math.PI * 2);
    ctx.fillStyle = TUNG.skin;
    ctx.fill();
    ctx.lineWidth = 4.4;
    ctx.strokeStyle = TUNG.ink;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(
      (ex + earShiftX) * 0.96,
      earY,
      Math.min(6, earRx * 0.45),
      0,
      Math.PI * 2
    );
    ctx.fillStyle = "rgba(120, 53, 15, 0.14)";
    ctx.fill();
  });

  // Head silhouette + soft cel shading
  ctx.beginPath();
  ctx.ellipse(0, -84, TUNG.headRx, TUNG.headRy, 0, 0, Math.PI * 2);
  ctx.fillStyle = TUNG.skin;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = "rgba(28, 25, 23, 0.08)";
  ctx.beginPath();
  ctx.ellipse(66, -72, 62, 102, 0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
  ctx.beginPath();
  ctx.ellipse(-56, -112, 42, 54, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.ellipse(0, -84, TUNG.headRx, TUNG.headRy, 0, 0, Math.PI * 2);
  ctx.lineWidth = 4.8;
  ctx.strokeStyle = TUNG.ink;
  ctx.stroke();

  if (hasParallax) {
    ctx.save();
    ctx.translate(headTurn * 13, headPitch * 8);
    ctx.scale(1 - Math.abs(headTurn) * 0.14, 1);
  }

  // Soft healthy blush
  [-48, 48].forEach((bx) => {
    const bl = ctx.createRadialGradient(bx, -58, 2, bx, -58, 19);
    bl.addColorStop(0, "rgba(239, 118, 122, 0.18)");
    bl.addColorStop(1, "rgba(239, 118, 122, 0)");
    ctx.fillStyle = bl;
    ctx.beginPath();
    ctx.arc(bx, -58, 19, 0, Math.PI * 2);
    ctx.fill();
  });

  // Sculpted natural Vietnamese nose (tung_real)
  ctx.save();
  ctx.fillStyle = "rgba(128, 72, 46, 0.17)";
  ctx.beginPath();
  ctx.ellipse(0, -61.0, 8.2, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 1.9;
  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(28, 25, 23, 0.24)";
  ctx.beginPath();
  ctx.moveTo(-0.8, -75);
  ctx.quadraticCurveTo(1.2, -68, 0.3, -63.5);
  ctx.stroke();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = "rgba(28, 25, 23, 0.44)";
  ctx.beginPath();
  ctx.arc(0, -64.4, 4.7, 0.18 * Math.PI, 0.82 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = "rgba(28, 25, 23, 0.34)";
  ctx.beginPath();
  ctx.ellipse(-5.4, -61.2, 1.8, 1.0, 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(5.4, -61.2, 1.8, 1.0, -0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Eyes (anime_narrow horizontal half-moon with natural blink & subtle cursor tracking)
  const blinkCycle = (t + 0.9) % 4.2;
  const blink = !reducedMotion && blinkCycle > 4.06 && blinkCycle < 4.19;
  const glanceX = Math.max(-1, Math.min(1, lookDx)) * 5.2;
  const glanceY = Math.max(-1, Math.min(1, lookDy)) * 4.4;

  [-32, 32].forEach((ex, i) => {
    const cxEye = ex + glanceX * 0.45;
    const cyEye = -84 + glanceY * 0.5;

    if (blink) {
      ctx.beginPath();
      ctx.moveTo(ex - 13, -82);
      ctx.quadraticCurveTo(ex, -77, ex + 13, -82);
      ctx.lineWidth = 4.5;
      ctx.lineCap = "round";
      ctx.strokeStyle = TUNG.ink;
      ctx.stroke();
    } else {
      const px = cxEye + glanceX * 0.45;
      const py = cyEye + glanceY * 0.35;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(ex - TUNG.eyeRx, -81);
      ctx.quadraticCurveTo(ex, -84 - TUNG.eyeRy * 1.25, ex + TUNG.eyeRx, -81);
      ctx.quadraticCurveTo(ex, -84 + TUNG.eyeRy * 0.72, ex - TUNG.eyeRx, -81);
      ctx.closePath();
      ctx.fillStyle = "#ffffff";
      ctx.fill();

      ctx.save();
      ctx.clip();
      const pupR = 7.8 * TUNG.pupScale;
      const pRy = Math.min(TUNG.eyeRy + 1.5, pupR * 1.16);
      ctx.beginPath();
      ctx.ellipse(px, py, pupR, pRy, 0, 0, Math.PI * 2);
      ctx.fillStyle = TUNG.outline;
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(px, py + pRy * 0.28, pupR * 0.64, pRy * 0.44, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(146, 98, 66, 0.36)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(px - 2.6, py - 3.0, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(px + 2.2, py + 2.2, 1.1, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
      ctx.fill();
      ctx.restore();

      ctx.lineWidth = 1.1;
      ctx.strokeStyle = "rgba(28, 25, 23, 0.32)";
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ex - TUNG.eyeRx - 1, -81);
      ctx.quadraticCurveTo(ex, -84 - TUNG.eyeRy * 1.3, ex + TUNG.eyeRx + 1, -81);
      ctx.lineWidth = 3.6;
      ctx.lineCap = "round";
      ctx.strokeStyle = TUNG.outline;
      ctx.stroke();
      ctx.restore();
    }

    const innerDrop = i === 0 ? 0.5 : -0.5;
    ctx.beginPath();
    ctx.lineCap = "round";
    ctx.moveTo(ex - 16, -110 - innerDrop);
    ctx.quadraticCurveTo(ex, -112.4, ex + 16, -110 + innerDrop);
    ctx.lineWidth = TUNG.browW;
    ctx.strokeStyle = TUNG.ink;
    ctx.stroke();
  });

  // Sculpted warm closed-lip smile (tung_real)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-16.5, -36.5);
  ctx.quadraticCurveTo(-5.5, -42.2, 0, -40.2);
  ctx.quadraticCurveTo(5.5, -42.2, 16.5, -36.5);
  ctx.quadraticCurveTo(0, -35.0, -16.5, -36.5);
  ctx.closePath();
  ctx.fillStyle = "rgba(154, 80, 76, 0.30)";
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-14.5, -36.0);
  ctx.quadraticCurveTo(0, -34.6, 14.5, -36.0);
  ctx.quadraticCurveTo(9.5, -29.8, 0, -29.8);
  ctx.quadraticCurveTo(-9.5, -29.8, -14.5, -36.0);
  ctx.closePath();
  ctx.fillStyle = "rgba(148, 78, 74, 0.22)";
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-17.5, -36.8);
  ctx.quadraticCurveTo(-6, -35.4, 0, -35.8);
  ctx.quadraticCurveTo(6, -35.4, 17.5, -36.8);
  ctx.lineWidth = 3.8;
  ctx.lineCap = "round";
  ctx.strokeStyle = TUNG.ink;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-7.5, -28.0);
  ctx.quadraticCurveTo(0, -25.8, 7.5, -28.0);
  ctx.lineWidth = 2.0;
  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(92, 48, 36, 0.42)";
  ctx.stroke();
  ctx.restore();

  if (hasParallax) {
    ctx.restore();
  }

  // Full-black Boston keyhole acetate glasses (big_rounded_square)
  const gAbsT = hasParallax ? Math.abs(headTurn) : 0;
  const gTx = hasParallax ? headTurn * 18 : 0;
  const gTy = hasParallax ? headPitch * 8 : 0;
  const gScaleL = hasParallax
    ? headTurn < 0
      ? 1 - gAbsT * 0.22
      : 1 - gAbsT * 0.1
    : 1;
  const gScaleR = hasParallax
    ? headTurn > 0
      ? 1 - gAbsT * 0.22
      : 1 - gAbsT * 0.1
    : 1;
  const gx = (v: number) => gTx + v * (v < 0 ? gScaleL : gScaleR);
  const gy = (v: number) => v + gTy;
  const earCreaseY = earY - earRy * 0.68;

  ([-1, 1] as const).forEach((side) => {
    const hx = gx(side * 70);
    const hy = gy(-95);
    const endX = side * (TUNG.headRx - 0.5);
    const endY = earCreaseY;

    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(endX, endY);
    ctx.lineWidth = 4.0;
    ctx.lineCap = "round";
    ctx.strokeStyle = TUNG.outline;
    ctx.stroke();

    const a = gx(side * 8);
    const b = gx(side * 63);
    drawRoundedRect(
      ctx,
      Math.min(a, b),
      gy(-101),
      Math.abs(b - a),
      41,
      [10, 10, 21, 21],
      "rgba(255, 255, 255, 0.08)",
      TUNG.outline,
      4.3
    );

    ctx.beginPath();
    ctx.moveTo(gx(side * 60), gy(-99));
    ctx.lineTo(gx(side * 71), gy(-99));
    ctx.lineTo(gx(side * 69.5), gy(-91.5));
    ctx.lineTo(gx(side * 62), gy(-91.5));
    ctx.closePath();
    ctx.fillStyle = TUNG.outline;
    ctx.fill();
  });

  ctx.beginPath();
  ctx.moveTo(gx(-8), gy(-91));
  ctx.quadraticCurveTo(gTx, gy(-96), gx(8), gy(-91));
  ctx.lineWidth = 4.6;
  ctx.lineCap = "round";
  ctx.strokeStyle = TUNG.outline;
  ctx.stroke();

  ctx.save();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.34)";
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(gx(-54), gy(-92));
  ctx.lineTo(gx(-46), gy(-97));
  ctx.moveTo(gx(17), gy(-92));
  ctx.lineTo(gx(25), gy(-97));
  ctx.stroke();
  ctx.restore();

  // Updated lush 7/3 Korean wavy comma-curtain hair (fluffy_comma)
  ctx.save();
  ctx.translate(hasParallax ? headTurn * 4.5 : 0, hasParallax ? headPitch * 2.5 : 0);
  ctx.fillStyle = TUNG.hair;
  ctx.strokeStyle = TUNG.outline;
  ctx.lineWidth = 4.8;

  const hx = TUNG.headRx;
  ctx.beginPath();
  ctx.moveTo(-hx - 1, -86);
  ctx.quadraticCurveTo(-hx - 5, -114, -hx * 0.88, -140);
  ctx.quadraticCurveTo(-hx * 0.78, -114, -hx * 0.85, -88);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(hx + 1, -86);
  ctx.quadraticCurveTo(hx + 5, -114, hx * 0.88, -140);
  ctx.quadraticCurveTo(hx * 0.78, -114, hx * 0.85, -88);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-hx - 2, -92);
  ctx.bezierCurveTo(-hx - 16, -128, -hx * 0.98, -176, -hx * 0.44, -196);
  ctx.bezierCurveTo(-12, -204, 16, -200, 28, -184);
  ctx.bezierCurveTo(42, -196, 66, -190, hx * 0.86, -168);
  ctx.bezierCurveTo(hx + 15, -144, hx + 14, -112, hx + 2, -92);
  ctx.quadraticCurveTo(hx * 0.9, -110, hx * 0.74, -116);
  ctx.quadraticCurveTo(56, -124, 44, -140);
  ctx.quadraticCurveTo(35, -152, 28, -162);
  ctx.quadraticCurveTo(22, -134, 8, -114);
  ctx.quadraticCurveTo(0, -124, -8, -106);
  ctx.quadraticCurveTo(-22, -118, -36, -104);
  ctx.quadraticCurveTo(-50, -116, -64, -106);
  ctx.quadraticCurveTo(-hx * 0.92, -108, -hx - 2, -92);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.strokeStyle = TUNG.hair;
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(26, -158);
  ctx.quadraticCurveTo(16, -134, 4, -114);
  ctx.moveTo(31, -156);
  ctx.quadraticCurveTo(44, -138, 56, -122);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255, 248, 240, 0.14)";
  ctx.lineWidth = 2.7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-hx * 0.76, -146);
  ctx.quadraticCurveTo(-36, -182, 16, -172);
  ctx.moveTo(-hx * 0.64, -132);
  ctx.quadraticCurveTo(-24, -160, 14, -150);
  ctx.moveTo(-hx * 0.44, -122);
  ctx.quadraticCurveTo(-14, -140, 8, -132);
  ctx.moveTo(36, -170);
  ctx.quadraticCurveTo(58, -170, hx * 0.78, -142);
  ctx.stroke();
  ctx.restore();

  ctx.restore(); // hair
  ctx.restore(); // head
  ctx.restore(); // character root
}

export function TungIdPhotoCanvas({ active }: { active: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const lookRef = useRef({ tx: 0, ty: 0, cx: 0, cy: 0 });

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = mediaQuery.matches;
    const onMotionChange = (ev: MediaQueryListEvent) => {
      reducedMotion = ev.matches;
    };
    mediaQuery.addEventListener("change", onMotionChange);

    let w = 360;
    let h = 450;
    let dpr = 1;

    const syncSize = () => {
      const rect = wrap.getBoundingClientRect();
      w = Math.max(180, rect.width);
      h = Math.max(225, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(w * dpr);
      const ch = Math.round(h * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderIdPhoto(ctx, w, h, 0.4, 0, 0, reducedMotion);
      ctx.restore();
    };
    syncSize();

    const resizeObserver = new ResizeObserver(syncSize);
    resizeObserver.observe(wrap);

    const onPointerMove = (e: PointerEvent) => {
      if (!activeRef.current || reducedMotion) return;
      const rect = wrap.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.36;
      lookRef.current.tx = Math.max(-1, Math.min(1, (e.clientX - cx) / 360));
      lookRef.current.ty = Math.max(-0.7, Math.min(0.7, (e.clientY - cy) / 300));
    };

    const onPointerLeave = () => {
      lookRef.current.tx = 0;
      lookRef.current.ty = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    let rafId = 0;
    const startMs = performance.now();

    const tick = (nowMs: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!activeRef.current) return;

      const t = (nowMs - startMs) / 1000;
      const look = lookRef.current;
      look.cx += (look.tx - look.cx) * 0.1;
      look.cy += (look.ty - look.cy) * 0.1;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderIdPhoto(ctx, w, h, t, look.cx, look.cy, reducedMotion);
      ctx.restore();
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      mediaQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative h-full w-full bg-white">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
