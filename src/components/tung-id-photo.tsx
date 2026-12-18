"use client";

import React, { useEffect, useRef } from "react";

const TUNG = {
  skin: "#efc19b",
  hair: "#191a20",
  shirt: "#16171b",
  ink: "#1c1917",
  outline: "#18181b",
  headRx: 86,
  headRy: 93,
  eyeRx: 13.0,
  eyeRy: 12.6,
  pupScale: 0.96,
  baseLid: 3.5,
  browW: 5.0,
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
  const earOff = 85;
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

  // Hook nose
  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(28, 25, 23, 0.36)";
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(0, -72);
  ctx.quadraticCurveTo(4, -64, -2, -60);
  ctx.stroke();
  ctx.restore();

  // Eyes (straight camera gaze with natural blink & subtle cursor tracking)
  const blinkCycle = (t + 0.9) % 4.2;
  const blink = !reducedMotion && blinkCycle > 4.06 && blinkCycle < 4.19;
  const glanceX = Math.max(-1, Math.min(1, lookDx)) * 5.2;
  const glanceY = Math.max(-1, Math.min(1, lookDy)) * 4.4;

  [-32, 32].forEach((ex) => {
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

      ctx.beginPath();
      ctx.ellipse(ex, -84, TUNG.eyeRx, TUNG.eyeRy, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();

      ctx.save();
      ctx.clip();
      const pupR = 8.0 * TUNG.pupScale;
      const pRy = Math.min(TUNG.eyeRy - 1.2, pupR * 1.18);
      ctx.beginPath();
      ctx.ellipse(px, py, pupR, pRy, 0, 0, Math.PI * 2);
      ctx.fillStyle = TUNG.outline;
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(px, py + pRy * 0.28, pupR * 0.64, pRy * 0.44, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(146, 98, 66, 0.36)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(px - 3, cyEye - 4.0, 3.0, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(px + 2.5, cyEye + 3.2, 1.4, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
      ctx.fill();
      ctx.restore();

      ctx.beginPath();
      ctx.ellipse(ex, -84, TUNG.eyeRx, TUNG.eyeRy, 0, 0, Math.PI * 2);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#292524";
      ctx.stroke();

      const lidTop = -84 - TUNG.eyeRy - 3;
      ctx.fillStyle = TUNG.skin;
      ctx.fillRect(
        ex - TUNG.eyeRx - 3,
        lidTop,
        (TUNG.eyeRx + 3) * 2,
        TUNG.baseLid + 2
      );
      ctx.beginPath();
      ctx.moveTo(ex - TUNG.eyeRx - 1, lidTop + TUNG.baseLid + 2);
      ctx.lineTo(ex + TUNG.eyeRx + 1, lidTop + TUNG.baseLid + 2);
      ctx.lineWidth = 2.8;
      ctx.strokeStyle = TUNG.ink;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.lineCap = "round";
    ctx.moveTo(ex - 16, -111);
    ctx.quadraticCurveTo(ex, -118, ex + 16, -111);
    ctx.lineWidth = TUNG.browW;
    ctx.strokeStyle = TUNG.ink;
    ctx.stroke();
  });

  // Calm composed closed-lip smile matching his real ID photo!
  ctx.beginPath();
  ctx.lineCap = "round";
  ctx.moveTo(-16, -37);
  ctx.quadraticCurveTo(0, -32, 16, -37);
  ctx.lineWidth = 4.2;
  ctx.strokeStyle = TUNG.ink;
  ctx.stroke();

  if (hasParallax) {
    ctx.restore();
  }

  // Signature big_rounded_square glasses (Tiệm Đêm Tùng)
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
    const hx = gx(side * 68);
    const hy = gy(-95);
    const endX = side * (TUNG.headRx - 0.5);
    const endY = earCreaseY;
    const dx = endX - hx;
    const dy = endY - hy;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;

    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(endX, endY);
    ctx.lineWidth = 4.3;
    ctx.lineCap = "round";
    ctx.strokeStyle = TUNG.outline;
    ctx.stroke();

    const lEnd = Math.min(5.5, dist * 0.45);
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(hx + ux * lEnd, hy + uy * lEnd);
    ctx.lineWidth = 5.4;
    ctx.strokeStyle = TUNG.outline;
    ctx.stroke();

    const s0 = Math.min(6.3, dist * 0.48);
    const s1 = Math.max(s0, dist - 2.4);
    if (s1 > s0 + 1.5) {
      ctx.beginPath();
      ctx.moveTo(hx + ux * s0, hy + uy * s0);
      ctx.lineTo(hx + ux * s1, hy + uy * s1);
      ctx.lineWidth = 2.0;
      ctx.lineCap = "butt";
      ctx.strokeStyle = "#d4d4d8";
      ctx.stroke();
    }

    const a = gx(side * 8);
    const b = gx(side * 68);
    drawRoundedRect(
      ctx,
      Math.min(a, b),
      gy(-108),
      Math.abs(b - a),
      52,
      [11, 11, 18, 18],
      "rgba(255, 255, 255, 0.14)",
      TUNG.outline,
      4.6
    );
  });

  ctx.beginPath();
  ctx.moveTo(gx(-8), gy(-93));
  ctx.quadraticCurveTo(gTx, gy(-98), gx(8), gy(-93));
  ctx.lineWidth = 4.8;
  ctx.lineCap = "round";
  ctx.strokeStyle = TUNG.outline;
  ctx.stroke();

  ctx.save();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.36)";
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(gx(-59), gy(-98));
  ctx.lineTo(gx(-51), gy(-103));
  ctx.moveTo(gx(17), gy(-98));
  ctx.lineTo(gx(25), gy(-103));
  ctx.stroke();
  ctx.restore();

  // Signature fluffy_comma hair
  ctx.save();
  ctx.translate(hasParallax ? headTurn * 4.5 : 0, hasParallax ? headPitch * 2.5 : 0);
  ctx.fillStyle = TUNG.hair;
  ctx.strokeStyle = TUNG.outline;
  ctx.lineWidth = 4.8;

  ctx.beginPath();
  ctx.moveTo(-87, -95);
  ctx.quadraticCurveTo(-92, -124, -84, -148);
  ctx.quadraticCurveTo(-76, -120, -78, -98);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(87, -95);
  ctx.quadraticCurveTo(92, -124, 84, -148);
  ctx.quadraticCurveTo(76, -120, 78, -98);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-85, -102);
  ctx.quadraticCurveTo(-104, -144, -76, -178);
  ctx.quadraticCurveTo(-56, -198, -28, -190);
  ctx.quadraticCurveTo(6, -210, 54, -194);
  ctx.quadraticCurveTo(96, -178, 98, -134);
  ctx.quadraticCurveTo(96, -110, 84, -100);
  ctx.quadraticCurveTo(68, -118, 52, -110);
  ctx.quadraticCurveTo(38, -122, 24, -108);
  ctx.quadraticCurveTo(6, -120, -6, -110);
  ctx.quadraticCurveTo(-20, -126, -28, -150);
  ctx.quadraticCurveTo(-40, -120, -54, -112);
  ctx.quadraticCurveTo(-70, -122, -85, -102);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-62, -166);
  ctx.quadraticCurveTo(-48, -178, -32, -162);
  ctx.moveTo(-12, -182);
  ctx.quadraticCurveTo(22, -196, 56, -174);
  ctx.moveTo(14, -162);
  ctx.quadraticCurveTo(46, -172, 74, -148);
  ctx.stroke();

  ctx.strokeStyle = TUNG.hair;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-22, -144);
  ctx.quadraticCurveTo(-16, -124, -10, -112);
  ctx.moveTo(-32, -142);
  ctx.quadraticCurveTo(-38, -126, -42, -114);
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
