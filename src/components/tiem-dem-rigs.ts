export type ActorId = "tung" | "timeo";
export type IdleMood = "wave" | "glint" | "happy";
export type CharExpr = "wave" | "glint" | "happy" | "worry" | "shock" | "dizzy";
export type CharMode = "idle" | "drag" | "fall" | "recover" | "walk";

export interface DustPuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
}

export interface ActorPhysics {
  id: ActorId;
  mode: CharMode;
  cx: number;
  cy: number;
  vx: number;
  vy: number;
  homeX: number;
  floorY: number;
  scale: number;
  bodyAng: number;
  bodyVel: number;
  headAng: number;
  headVel: number;
  legLAng: number;
  legLVel: number;
  legRAng: number;
  legRVel: number;
  armRSh: number;
  armRShVel: number;
  armREl: number;
  armRElVel: number;
  armLSh: number;
  armLShVel: number;
  armLEl: number;
  armLElVel: number;
  squashY: number;
  squashVel: number;
  hairLagX: number;
  hairLagY: number;
  dragging: boolean;
  pointerId: number | null;
  dragStartX: number;
  dragStartY: number;
  dragOffsetX: number;
  dragOffsetY: number;
  dragMoved: boolean;
  targetX: number;
  targetY: number;
  panic: number;
  recoverTimer: number;
  walkDir: number;
  walkPhase: number;
  moodIdx: number;
  speechTimer: number;
  phaseOffset: number;
  puffs: DustPuff[];
}

const TUNG = {
  skin: "#efc19b",
  hair: "#191a20",
  shirt: "#1d1f26",
  pants: "#cfd4dc",
  shoes: "#f8fafc",
  headRx: 86,
  headRy: 93,
  eyeRx: 13.0,
  eyeRy: 12.6,
  pupScale: 0.96,
  baseLid: 3.5,
  browW: 5.0,
} as const;

const INK = "#1c1917";
const OUTLINE = "#18181b";

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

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

function drawPuffs(
  ctx: CanvasRenderingContext2D,
  puffs: DustPuff[],
  overDarkSurface: boolean
) {
  for (const p of puffs) {
    const a =
      clamp(1 - p.life / p.maxLife, 0, 1) * (overDarkSurface ? 0.35 : 0.28);
    ctx.save();
    ctx.fillStyle = overDarkSurface
      ? `rgba(226, 232, 240, ${a.toFixed(3)})`
      : `rgba(120, 113, 108, ${a.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * (0.7 + (p.life / p.maxLife) * 0.8), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function drawTungRig(
  ctx: CanvasRenderingContext2D,
  phys: ActorPhysics,
  expr: CharExpr,
  t: number,
  lookDx: number,
  lookDy: number,
  excitedBoost: number,
  overDarkSurface: boolean,
  reducedMotion: boolean
) {
  const s = phys.scale;
  const animT = reducedMotion ? 0.55 : t + phys.phaseOffset;
  const isAirborne = phys.mode === "drag" || phys.mode === "fall";
  const breath =
    reducedMotion || isAirborne ? 0 : Math.sin(animT * 1.9) * 2.2;
  const happyBounce =
    !reducedMotion && phys.mode === "idle" && expr === "happy"
      ? -Math.abs(Math.sin(animT * 7.5)) * 4.2
      : 0;
  const walkBounce =
    phys.mode === "walk" ? -Math.abs(Math.sin(phys.walkPhase)) * 7.0 : 0;

  const feetWorldY = phys.cy + Math.cos(phys.bodyAng) * (300 * s);
  const feetWorldX = phys.cx - Math.sin(phys.bodyAng) * (300 * s);
  const airHeight = Math.max(0, phys.floorY - feetWorldY);
  const airFactor = clamp(airHeight / 260, 0, 1);

  ctx.save();
  const shadowRx = 66 * s * (1 - airFactor * 0.42);
  const shadowRy = 11 * s * (1 - airFactor * 0.45);
  const shadowAlpha =
    (overDarkSurface ? 0.44 : 0.16) * (1 - airFactor * 0.65);
  ctx.fillStyle = `rgba(12, 10, 9, ${shadowAlpha.toFixed(3)})`;
  ctx.beginPath();
  ctx.ellipse(feetWorldX, phys.floorY, shadowRx, shadowRy, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  drawPuffs(ctx, phys.puffs, overDarkSurface);

  ctx.save();
  const stretchY = 1 + phys.squashY;
  const squashX = 1 / clamp(stretchY, 0.78, 1.24);

  if (isAirborne) {
    ctx.translate(phys.cx, phys.cy);
    ctx.scale(s * squashX, s * stretchY);
    ctx.rotate(phys.bodyAng);
    ctx.translate(0, 300);
  } else {
    ctx.translate(phys.cx, phys.floorY + (happyBounce + walkBounce) * s);
    ctx.scale(s * squashX, s * stretchY);
    ctx.translate(0, -300);
    ctx.rotate(phys.bodyAng);
    ctx.translate(0, 300);
  }

  if (overDarkSurface) {
    ctx.save();
    const glow = ctx.createRadialGradient(4, -295, 22, 4, -295, 225);
    glow.addColorStop(0, "rgba(226, 232, 240, 0.18)");
    glow.addColorStop(0.55, "rgba(148, 163, 184, 0.06)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(4, -295, 225, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  if (phys.mode === "drag") {
    ctx.save();
    ctx.strokeStyle = overDarkSurface
      ? "rgba(244, 244, 245, 0.32)"
      : "rgba(24, 24, 27, 0.24)";
    ctx.lineWidth = 3.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-26, -304);
    ctx.quadraticCurveTo(0, -318, 26, -304);
    ctx.stroke();
    ctx.restore();
  }

  // 1. Wide-leg light heather-gray trousers + crisp white sneakers
  const legW = 42;
  const legAngles = [phys.legLAng, phys.legRAng];
  [-26, 26].forEach((lx, idx) => {
    ctx.save();
    ctx.translate(lx, -145);
    ctx.rotate(legAngles[idx]);

    ctx.beginPath();
    ctx.moveTo(-legW * 0.46, 0);
    ctx.lineTo(legW * 0.46, 0);
    ctx.lineTo(legW * 0.58, 125);
    ctx.lineTo(-legW * 0.58, 125);
    ctx.closePath();
    ctx.fillStyle = TUNG.pants;
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.lineJoin = "round";
    ctx.strokeStyle = OUTLINE;
    ctx.stroke();

    ctx.strokeStyle = "rgba(71, 85, 105, 0.22)";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(idx === 0 ? -4 : 4, 26);
    ctx.lineTo(idx === 0 ? -7 : 7, 106);
    ctx.moveTo(-legW * 0.46, 117);
    ctx.lineTo(legW * 0.46, 117);
    ctx.stroke();

    drawRoundedRect(ctx, -22, 120, 46, 24, 11, TUNG.shoes, OUTLINE, 4.6);
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-16, 139);
    ctx.lineTo(18, 139);
    ctx.stroke();

    ctx.restore();
  });

  // 2. Matte charcoal-black tee
  const torsoW = 128;
  const collarPull = phys.mode === "drag" ? -7 : 0;
  drawRoundedRect(
    ctx,
    -torsoW / 2,
    -295 + breath + collarPull,
    torsoW,
    165 - collarPull * 0.4,
    38,
    TUNG.shirt,
    INK,
    5
  );
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(
    -torsoW / 2 + 2,
    -293 + breath + collarPull,
    torsoW - 4,
    161 - collarPull * 0.4,
    36
  );
  ctx.clip();
  ctx.fillStyle = "rgba(0, 0, 0, 0.14)";
  ctx.fillRect(torsoW * 0.18, -295 + breath, torsoW * 0.4, 170);
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.fillRect(-torsoW * 0.5, -295 + breath, torsoW * 0.16, 170);
  ctx.restore();

  // 3. Articulated arms
  const drawArm = (side: -1 | 1, shAng: number, elAng: number) => {
    ctx.save();
    ctx.translate(side * (torsoW * 0.45), -263 + breath + collarPull * 0.8);
    ctx.rotate(shAng);

    const uLen = 64;
    const fLen = 64;
    const ex = 0;
    const ey = uLen;
    const wx = -Math.sin(elAng) * fLen;
    const wy = ey + Math.cos(elAng) * fLen;
    const armW = 24.5;

    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = INK;
    ctx.lineWidth = armW + 9;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(ex, ey, wx, wy);
    ctx.stroke();

    ctx.strokeStyle = TUNG.skin;
    ctx.lineWidth = armW;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(ex, ey, wx, wy);
    ctx.stroke();

    ctx.strokeStyle = INK;
    ctx.lineWidth = armW + 10.5;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.lineTo(0, 24);
    ctx.stroke();

    ctx.strokeStyle = TUNG.shirt;
    ctx.lineWidth = armW + 2;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.lineTo(0, 24);
    ctx.stroke();

    if (Math.abs(shAng) < 0.85) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(-side * 4.5, 2, armW * 0.42, armW * 0.48, 0, 0, Math.PI * 2);
      ctx.fillStyle = TUNG.shirt;
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(wx, wy);
    ctx.rotate(elAng);
    ctx.beginPath();
    ctx.arc(0, 6, 15.5, 0, Math.PI * 2);
    ctx.fillStyle = TUNG.skin;
    ctx.fill();
    ctx.lineWidth = 4.4;
    ctx.strokeStyle = INK;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(-side * 11.2, 2, 6.0, 0, Math.PI * 2);
    ctx.fillStyle = TUNG.skin;
    ctx.fill();
    ctx.lineWidth = 3.4;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  };

  const drawRightArmOverHead = phys.mode === "idle" && expr === "glint";
  if (!drawRightArmOverHead) {
    drawArm(-1, phys.armRSh, phys.armREl);
  }
  drawArm(1, phys.armLSh, phys.armLEl);

  // 4. Neck
  const neckDip = phys.mode === "drag" ? 8 : 0;
  drawRoundedRect(ctx, -21, -326 + breath + neckDip, 42, 42, 14, TUNG.skin, INK, 4.5);
  ctx.fillStyle = "rgba(28, 25, 23, 0.22)";
  ctx.beginPath();
  ctx.ellipse(0, -304 + breath + neckDip, 20.16, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // 5. Head
  ctx.save();
  ctx.translate(0, -320 + breath + neckDip);
  ctx.rotate(phys.headAng);

  const headTurn = isAirborne
    ? clamp(phys.vx / 900, -0.28, 0.28)
    : clamp(lookDx * 0.22, -0.26, 0.26);
  const headPitch = isAirborne
    ? clamp(phys.vy / 1100, -0.2, 0.22)
    : clamp(lookDy * 0.16, -0.18, 0.18);
  const hasParallax = Math.abs(headTurn) > 0.006 || Math.abs(headPitch) > 0.006;

  // Ears
  const earOff = 85;
  const earY = -78 - headPitch * 4;
  const earRy = 20.5;
  [-earOff, earOff].forEach((ex) => {
    const isFarEar = hasParallax && ex * headTurn > 0;
    const earShiftX = hasParallax
      ? isFarEar
        ? -headTurn * 14
        : -headTurn * 6
      : 0;
    const earRx = isFarEar
      ? Math.max(5.5, 14.5 * (1 - Math.abs(headTurn) * 0.65))
      : 14.5;
    ctx.beginPath();
    ctx.ellipse(ex + earShiftX, earY, earRx, earRy, 0, 0, Math.PI * 2);
    ctx.fillStyle = TUNG.skin;
    ctx.fill();
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = INK;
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

  // Head silhouette + cel shading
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
  ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
  ctx.beginPath();
  ctx.ellipse(-56, -112, 42, 54, -0.25, 0, Math.PI * 2);
  ctx.fill();
  if (expr === "shock") {
    const paleGrad = ctx.createLinearGradient(0, -180, 0, -55);
    paleGrad.addColorStop(0, "rgba(30, 58, 138, 0.22)");
    paleGrad.addColorStop(1, "rgba(30, 58, 138, 0)");
    ctx.fillStyle = paleGrad;
    ctx.fillRect(-TUNG.headRx, -182, TUNG.headRx * 2, 130);
  }
  ctx.restore();

  ctx.beginPath();
  ctx.ellipse(0, -84, TUNG.headRx, TUNG.headRy, 0, 0, Math.PI * 2);
  ctx.lineWidth = 5;
  ctx.strokeStyle = INK;
  ctx.stroke();

  if (hasParallax) {
    ctx.save();
    ctx.translate(headTurn * 15.5, headPitch * 10);
    ctx.scale(1 - Math.abs(headTurn) * 0.16, 1);
  }

  // Blush
  const blushAlpha =
    expr === "happy"
      ? 0.34
      : expr === "worry" || expr === "dizzy"
        ? 0.28
        : expr === "shock"
          ? 0.08
          : 0.2 + excitedBoost * 0.08;
  [-48, 48].forEach((bx) => {
    const bl = ctx.createRadialGradient(bx, -58, 2, bx, -58, 19);
    bl.addColorStop(0, `rgba(239, 118, 122, ${blushAlpha.toFixed(2)})`);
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
  const noseDir = hasParallax && headTurn < -0.22 ? -1 : 1;
  ctx.beginPath();
  ctx.moveTo(0, -72);
  ctx.quadraticCurveTo(4 * noseDir, -64, -2 * noseDir, -60);
  ctx.stroke();
  ctx.restore();

  // Eyes & Brows
  const blinkCycle = (animT + 1.2) % 3.7;
  const blink =
    !reducedMotion &&
    expr !== "shock" &&
    expr !== "dizzy" &&
    blinkCycle > 3.56 &&
    blinkCycle < 3.69;
  const glanceX = isAirborne
    ? clamp(phys.vx / 650, -1, 1) * 7
    : clamp(lookDx, -1, 1) * 7.5;
  const glanceY = isAirborne
    ? clamp(phys.vy / 800, -1, 1) * 6 - 2
    : clamp(lookDy, -1, 1) * 6.5;

  [-32, 32].forEach((ex, i) => {
    const cxEye = ex + glanceX * 0.45;
    const cyEye = -84 + glanceY * 0.5;

    if (expr === "dizzy") {
      ctx.beginPath();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 4.4;
      ctx.strokeStyle = INK;
      if (i === 0) {
        ctx.moveTo(ex - 11, -92);
        ctx.lineTo(ex + 9, -84);
        ctx.lineTo(ex - 11, -76);
      } else {
        ctx.moveTo(ex + 11, -92);
        ctx.lineTo(ex - 9, -84);
        ctx.lineTo(ex + 11, -76);
      }
      ctx.stroke();
    } else if (expr === "shock") {
      const jitX = Math.sin(animT * 42 + i * 1.7) * 1.6;
      const jitY = Math.cos(animT * 38 + i * 2.1) * 1.4;
      ctx.beginPath();
      ctx.arc(ex, -84, 15.2, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.lineWidth = 3.8;
      ctx.strokeStyle = INK;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(ex + jitX, -84 + jitY, 4.8, 0, Math.PI * 2);
      ctx.fillStyle = INK;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(ex + jitX - 1.6, -86 + jitY, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
    } else if (expr === "happy") {
      ctx.beginPath();
      ctx.moveTo(ex - 14, -80);
      ctx.quadraticCurveTo(ex, -96, ex + 14, -80);
      ctx.lineWidth = 5.0;
      ctx.lineCap = "round";
      ctx.strokeStyle = INK;
      ctx.stroke();
    } else if (blink) {
      ctx.beginPath();
      ctx.moveTo(ex - 13, -82);
      ctx.quadraticCurveTo(ex, -77, ex + 13, -82);
      ctx.lineWidth = 4.5;
      ctx.lineCap = "round";
      ctx.strokeStyle = INK;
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
      const pupR =
        (expr === "worry" ? 7.0 : expr === "glint" ? 7.2 : 8.0) * TUNG.pupScale;
      const pRy = Math.min(TUNG.eyeRy - 1.2, pupR * 1.18);
      ctx.beginPath();
      ctx.ellipse(px, py, pupR, pRy, 0, 0, Math.PI * 2);
      ctx.fillStyle = OUTLINE;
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

      if (expr !== "worry") {
        const lidAmt = expr === "glint" ? 7.5 : TUNG.baseLid;
        const lidTop = -84 - TUNG.eyeRy - 3;
        ctx.fillStyle = TUNG.skin;
        ctx.fillRect(
          ex - TUNG.eyeRx - 3,
          lidTop,
          (TUNG.eyeRx + 3) * 2,
          lidAmt + 2
        );
        ctx.beginPath();
        ctx.moveTo(ex - TUNG.eyeRx - 1, lidTop + lidAmt + 2);
        ctx.lineTo(ex + TUNG.eyeRx + 1, lidTop + lidAmt + 2);
        ctx.lineWidth = expr === "glint" ? 3.2 : 2.8;
        ctx.strokeStyle = INK;
        ctx.stroke();
      }
    }

    ctx.beginPath();
    ctx.lineCap = "round";
    if (expr === "worry" || expr === "shock" || expr === "dizzy") {
      const tilt = i === 0 ? -9 : 9;
      ctx.moveTo(ex - 16, -112 - tilt * 0.55);
      ctx.quadraticCurveTo(ex, -115, ex + 16, -112 + tilt * 0.55);
    } else if (expr === "glint") {
      const lift = i === 0 ? -7 : 2;
      ctx.moveTo(ex - 16, -110 + lift);
      ctx.quadraticCurveTo(
        ex,
        -115 + lift * 0.6,
        ex + 16,
        -110 + (i === 0 ? -2 : 2)
      );
    } else {
      const browLift = (expr === "happy" ? 3.5 : 1.5) + excitedBoost * 2.0;
      ctx.moveTo(ex - 16, -112 - browLift);
      ctx.quadraticCurveTo(ex, -120 - browLift, ex + 16, -112 - browLift);
    }
    ctx.lineWidth = TUNG.browW;
    ctx.strokeStyle = INK;
    ctx.stroke();
  });

  // Mouth
  if (expr === "shock") {
    ctx.beginPath();
    ctx.ellipse(0, -35, 11, 14, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#6b1d23";
    ctx.fill();
    ctx.lineWidth = 4.4;
    ctx.strokeStyle = INK;
    ctx.stroke();
  } else if (expr === "worry" || expr === "dizzy") {
    ctx.beginPath();
    ctx.lineCap = "round";
    ctx.moveTo(-20, -33);
    ctx.quadraticCurveTo(-10, -43, 0, -33);
    ctx.quadraticCurveTo(10, -23, 20, -33);
    ctx.lineWidth = 4.4;
    ctx.strokeStyle = INK;
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.lineCap = "round";
    if (expr === "glint") {
      ctx.moveTo(-16, -37);
      ctx.quadraticCurveTo(6, -27, 21, -44);
    } else if (expr === "happy") {
      ctx.moveTo(-21, -41);
      ctx.quadraticCurveTo(0, -21, 21, -41);
    } else {
      const smW = 18 + excitedBoost * 2.5;
      const smDepth = -26 + excitedBoost * 3.5;
      ctx.moveTo(-smW, -40);
      ctx.quadraticCurveTo(0, smDepth, smW, -40);
    }
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = INK;
    ctx.stroke();
  }

  if (hasParallax) {
    ctx.restore();
  }

  // 6. Signature big_rounded_square glasses
  const glint = expr === "glint";
  const gAbsT = hasParallax ? Math.abs(headTurn) : 0;
  const gTx = hasParallax ? headTurn * 22.0 : 0;
  const gTy = hasParallax ? headPitch * 10.5 : 0;
  const gScaleL = hasParallax
    ? headTurn < 0
      ? 1 - gAbsT * 0.27
      : 1 - gAbsT * 0.13
    : 1;
  const gScaleR = hasParallax
    ? headTurn > 0
      ? 1 - gAbsT * 0.27
      : 1 - gAbsT * 0.13
    : 1;
  const gx = (v: number) => gTx + v * (v < 0 ? gScaleL : gScaleR);
  const gy = (v: number) => v + gTy;
  const gScaleYFor = (side: -1 | 1) => {
    const isFar = hasParallax && side * headTurn > 0;
    return isFar ? 1 - gAbsT * 0.045 : 1;
  };
  const gySide = (v: number, side: -1 | 1) =>
    -84 + (v + 84) * gScaleYFor(side) + gTy;
  const earCreaseY = earY - earRy * 0.68;

  const lensFill = glint
    ? "rgba(255, 255, 255, 0.56)"
    : "rgba(255, 255, 255, 0.11)";

  ([-1, 1] as const).forEach((side) => {
    const isFar = hasParallax && side * headTurn > 0;
    const hx = gx(side * 68);
    const hy = gySide(-95, side);
    if (!isFar || gAbsT < 0.22) {
      const farVis = isFar ? Math.max(0, 1 - gAbsT / 0.22) : 1;
      const endX = isFar
        ? hx + (side * (TUNG.headRx - 1) - hx) * farVis
        : side * (TUNG.headRx - 0.5);
      const endY = isFar ? hy + (earCreaseY - hy) * farVis : earCreaseY;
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
      ctx.strokeStyle = OUTLINE;
      ctx.stroke();

      if (!isFar) {
        const lEnd = Math.min(5.5, dist * 0.45);
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(hx + ux * lEnd, hy + uy * lEnd);
        ctx.lineWidth = 5.4;
        ctx.lineCap = "round";
        ctx.strokeStyle = OUTLINE;
        ctx.stroke();
      }

      const s0 = Math.min(6.3 * farVis, dist * 0.48);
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
    }

    const a = gx(side * 8);
    const b = gx(side * 68);
    drawRoundedRect(
      ctx,
      Math.min(a, b),
      gySide(-108, side),
      Math.abs(b - a),
      52 * gScaleYFor(side),
      [11, 11, 18, 18],
      lensFill,
      OUTLINE,
      4.6
    );
  });

  ctx.beginPath();
  ctx.moveTo(gx(-8), gy(-93));
  ctx.quadraticCurveTo(gTx, gy(-98), gx(8), gy(-93));
  ctx.lineWidth = 4.8;
  ctx.lineCap = "round";
  ctx.strokeStyle = OUTLINE;
  ctx.stroke();

  if (glint) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
    ctx.beginPath();
    ctx.moveTo(gx(-58), gy(-105));
    ctx.lineTo(gx(-36), gy(-105));
    ctx.lineTo(gx(-54), gy(-59));
    ctx.lineTo(gx(-64), gy(-59));
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(gx(18), gy(-105));
    ctx.lineTo(gx(40), gy(-105));
    ctx.lineTo(gx(22), gy(-59));
    ctx.lineTo(gx(12), gy(-59));
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(gx(-59), gy(-98));
    ctx.lineTo(gx(-51), gy(-103));
    ctx.moveTo(gx(17), gy(-98));
    ctx.lineTo(gx(25), gy(-103));
    ctx.stroke();
    ctx.restore();
  }

  // 7. Signature fluffy_comma hair
  const hairBob = reducedMotion ? 0 : Math.sin(animT * 1.9 - 0.65) * 1.1;
  ctx.save();
  ctx.translate(
    (hasParallax ? headTurn * 5.5 : 0) + phys.hairLagX,
    (hasParallax ? headPitch * 3.5 : 0) + hairBob + phys.hairLagY
  );
  ctx.fillStyle = TUNG.hair;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 5;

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

  if (expr === "worry" || expr === "shock") {
    const dropShift = ((animT * 26) % 10) * 0.8;
    ctx.save();
    ctx.translate(78, -138 + dropShift);
    ctx.beginPath();
    ctx.moveTo(0, -11);
    ctx.quadraticCurveTo(10, 2, 0, 11);
    ctx.quadraticCurveTo(-10, 2, 0, -11);
    ctx.closePath();
    ctx.fillStyle = "#38bdf8";
    ctx.fill();
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore(); // hair
  ctx.restore(); // head

  if (drawRightArmOverHead) {
    drawArm(-1, phys.armRSh, phys.armREl);
  }

  ctx.restore(); // character root
}

// === TÍ MEO (Official Tiệm Đêm Charcoal-Black Bobtail Cat) ===
export function drawTiMeoRig(
  ctx: CanvasRenderingContext2D,
  phys: ActorPhysics,
  expr: CharExpr,
  t: number,
  lookDx: number,
  overDarkSurface: boolean,
  reducedMotion: boolean
) {
  const s = phys.scale;
  const animT = reducedMotion ? 0.55 : t + phys.phaseOffset;
  const isAirborne = phys.mode === "drag" || phys.mode === "fall";
  const breath =
    reducedMotion || isAirborne ? 0 : Math.sin(animT * 2.1) * 2.0;
  const tailWag = reducedMotion ? 0 : Math.sin(animT * 3.8) * 3.5;
  const earTwitch = reducedMotion
    ? 0
    : Math.pow(Math.max(0, Math.sin(animT * 1.7 + 1.2)), 14) * 0.14;

  const fur = "#23252d";
  const celShadow = "rgba(0, 0, 0, 0.22)";
  const innerEar = "#5c4b46";
  const eyeGold = "#facc15";

  const pivotH = 165;
  const feetWorldY = phys.cy + Math.cos(phys.bodyAng) * (pivotH * s);
  const feetWorldX = phys.cx - Math.sin(phys.bodyAng) * (pivotH * s);
  const airHeight = Math.max(0, phys.floorY - feetWorldY);
  const airFactor = clamp(airHeight / 220, 0, 1);

  ctx.save();
  ctx.fillStyle = `rgba(12, 10, 9, ${((overDarkSurface ? 0.44 : 0.18) * (1 - airFactor * 0.65)).toFixed(3)})`;
  ctx.beginPath();
  ctx.ellipse(
    feetWorldX,
    phys.floorY,
    54 * s * (1 - airFactor * 0.4),
    10 * s * (1 - airFactor * 0.45),
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();
  ctx.restore();

  drawPuffs(ctx, phys.puffs, overDarkSurface);

  const stretchY = 1 + phys.squashY;
  const squashX = 1 / clamp(stretchY, 0.78, 1.24);

  ctx.save();
  if (isAirborne) {
    ctx.translate(phys.cx, phys.cy);
    ctx.scale(s * squashX, s * stretchY);
    ctx.rotate(phys.bodyAng);
    ctx.translate(0, pivotH);
  } else {
    ctx.translate(phys.cx, phys.floorY);
    ctx.scale(s * squashX, s * stretchY);
    ctx.translate(0, -pivotH);
    ctx.rotate(phys.bodyAng);
    ctx.translate(0, pivotH);
  }

  if (overDarkSurface) {
    ctx.save();
    const glow = ctx.createRadialGradient(0, -125, 16, 0, -125, 130);
    glow.addColorStop(0, "rgba(226, 232, 240, 0.22)");
    glow.addColorStop(0.55, "rgba(148, 163, 184, 0.06)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -125, 130, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Stubby bobtail pom-pom
  ctx.beginPath();
  ctx.arc(52 + tailWag * 0.7, -24 + breath * 0.2, 16, 0, Math.PI * 2);
  ctx.fillStyle = fur;
  ctx.fill();
  ctx.lineWidth = 4.8;
  ctx.strokeStyle = OUTLINE;
  ctx.stroke();

  // Sitting hind haunches
  const hindSwing = isAirborne ? phys.legLAng * 0.55 : 0;
  [-34, 34].forEach((hx, idx) => {
    ctx.save();
    ctx.translate(hx, -34);
    ctx.rotate((hx < 0 ? 0.14 : -0.14) + (idx === 0 ? hindSwing : -hindSwing));
    ctx.beginPath();
    ctx.ellipse(0, 0, 20, 27, 0, 0, Math.PI * 2);
    ctx.fillStyle = fur;
    ctx.fill();
    ctx.lineWidth = 4.8;
    ctx.strokeStyle = OUTLINE;
    ctx.stroke();
    ctx.restore();
  });

  // Neck bridge
  drawRoundedRect(ctx, -15, -158 + breath, 30, 24, 10, fur, OUTLINE, 4.6);

  // Modular sitting torso
  const traceTorso = () => {
    ctx.beginPath();
    ctx.moveTo(-29, -142 + breath);
    ctx.quadraticCurveTo(0, -150 + breath, 29, -142 + breath);
    ctx.quadraticCurveTo(42, -90 + breath * 0.5, 40, -14);
    ctx.quadraticCurveTo(0, -5, -40, -14);
    ctx.quadraticCurveTo(-42, -90 + breath * 0.5, -29, -142 + breath);
    ctx.closePath();
  };
  traceTorso();
  ctx.fillStyle = fur;
  ctx.fill();
  ctx.save();
  traceTorso();
  ctx.clip();
  ctx.fillStyle = celShadow;
  ctx.fillRect(10, -152 + breath, 38, 150);
  ctx.restore();
  traceTorso();
  ctx.lineWidth = 5;
  ctx.lineJoin = "round";
  ctx.strokeStyle = OUTLINE;
  ctx.stroke();

  // Front legs + paws
  [-16, 16].forEach((px, idx) => {
    if (isAirborne) {
      const dang = idx === 0 ? phys.legLAng : phys.legRAng;
      ctx.save();
      ctx.translate(px, -96);
      ctx.rotate(dang * 0.85);
      drawRoundedRect(ctx, -10, 0, 20, 74, 9, fur, OUTLINE, 4.4);
      ctx.beginPath();
      ctx.ellipse(0, 74, 14, 9, 0, 0, Math.PI * 2);
      ctx.fillStyle = fur;
      ctx.fill();
      ctx.lineWidth = 4.4;
      ctx.strokeStyle = OUTLINE;
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (idx === 1 && (expr === "wave" || expr === "happy")) {
      const waveX = 44 + (reducedMotion ? 0 : Math.sin(animT * 7.2) * 7);
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 24;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(22, -104 + breath);
      ctx.lineTo(waveX, -134 + breath);
      ctx.stroke();

      ctx.strokeStyle = fur;
      ctx.lineWidth = 14.5;
      ctx.beginPath();
      ctx.moveTo(22, -104 + breath);
      ctx.lineTo(waveX, -134 + breath);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(waveX, -136 + breath, 10.5, 0, Math.PI * 2);
      ctx.fillStyle = fur;
      ctx.fill();
      ctx.lineWidth = 4.2;
      ctx.strokeStyle = OUTLINE;
      ctx.stroke();
      return;
    }

    drawRoundedRect(ctx, px - 10, -92 + breath * 0.4, 20, 82, 9, fur, OUTLINE, 4.4);
    ctx.beginPath();
    ctx.ellipse(px, -10, 14.5, 9.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = fur;
    ctx.fill();
    ctx.lineWidth = 4.4;
    ctx.strokeStyle = OUTLINE;
    ctx.stroke();
  });

  // Head
  ctx.save();
  ctx.translate(0, -180 + breath);
  ctx.rotate(phys.headAng);

  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.8;
  ctx.lineCap = "round";
  [-1, 1].forEach((dir) => {
    ctx.beginPath();
    ctx.moveTo(dir * 54, 4);
    ctx.lineTo(dir * 69, 0);
    ctx.moveTo(dir * 54, 12);
    ctx.lineTo(dir * 68, 15);
    ctx.stroke();
  });

  const traceEar = (
    x1: number,
    y1: number,
    tx: number,
    ty: number,
    x2: number,
    y2: number
  ) => {
    const lx = x1 + (tx - x1) * 0.82;
    const ly = y1 + (ty - y1) * 0.82;
    const rx = x2 + (tx - x2) * 0.82;
    const ry = y2 + (ty - y2) * 0.82;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(lx, ly);
    ctx.quadraticCurveTo(tx, ty, rx, ry);
    ctx.lineTo(x2, y2);
    ctx.closePath();
  };

  [-1, 1].forEach((dir) => {
    ctx.save();
    if (dir === 1) ctx.rotate(earTwitch);
    traceEar(dir * 46, -12, dir * 50, -78, dir * 10, -42);
    ctx.fillStyle = fur;
    ctx.fill();
    ctx.lineWidth = 4.8;
    ctx.lineJoin = "round";
    ctx.strokeStyle = OUTLINE;
    ctx.stroke();

    traceEar(dir * 38, -20, dir * 42, -62, dir * 17, -37);
    ctx.fillStyle = innerEar;
    ctx.fill();
    ctx.restore();
  });

  ctx.beginPath();
  ctx.ellipse(0, -2, 58, 48, 0, 0, Math.PI * 2);
  ctx.fillStyle = fur;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = celShadow;
  ctx.beginPath();
  ctx.ellipse(38, -2, 34, 54, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.beginPath();
  ctx.ellipse(0, -2, 58, 48, 0, 0, Math.PI * 2);
  ctx.lineWidth = 5;
  ctx.strokeStyle = OUTLINE;
  ctx.stroke();

  ctx.strokeStyle = "rgba(226, 232, 240, 0.16)";
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(0, -2, 55, -Math.PI * 0.78, -Math.PI * 0.22);
  ctx.stroke();

  const catLook = clamp(lookDx, -1, 1) * 4.5;
  ctx.save();
  ctx.translate(catLook, 0);

  ctx.fillStyle = "rgba(244, 114, 182, 0.20)";
  ctx.beginPath();
  ctx.ellipse(-34, 13, 11, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(34, 13, 11, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  const blink = !reducedMotion && expr !== "shock" && (animT + 2.1) % 4.0 > 3.86;
  [-22, 22].forEach((ex, i) => {
    const ey = -7;
    const rx = 14.2;
    const ry = 13.6;
    if (expr === "dizzy" || expr === "happy") {
      ctx.beginPath();
      ctx.moveTo(ex - rx * 0.84, ey + 3);
      ctx.quadraticCurveTo(ex, ey - 10, ex + rx * 0.84, ey + 3);
      ctx.strokeStyle = eyeGold;
      ctx.lineWidth = 4.0;
      ctx.lineCap = "round";
      ctx.stroke();
      return;
    }
    if (blink) {
      ctx.beginPath();
      ctx.moveTo(ex - rx * 0.82, ey + 1);
      ctx.quadraticCurveTo(ex, ey + 6.0, ex + rx * 0.82, ey + 1);
      ctx.strokeStyle = eyeGold;
      ctx.lineWidth = 3.6;
      ctx.lineCap = "round";
      ctx.stroke();
      return;
    }

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(ex, ey, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = eyeGold;
    ctx.fill();
    ctx.save();
    ctx.clip();
    const isShock = expr === "shock";
    const jitX = isShock ? Math.sin(animT * 42 + i) * 1.3 : 0;
    const jitY = isShock ? Math.cos(animT * 38 + i) * 1.1 : 0;
    const pupRx = isShock ? rx * 0.26 : rx * 0.54;
    const pupRy = isShock ? ry * 0.54 : ry * 0.74;
    ctx.beginPath();
    ctx.ellipse(ex + jitX, ey + jitY, pupRx, pupRy, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#14151a";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(ex + jitX - rx * 0.22, ey + jitY - ry * 0.26, isShock ? 1.8 : 3.2, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.restore();
    ctx.restore();
  });

  ctx.beginPath();
  ctx.moveTo(-5.2, 5.5);
  ctx.lineTo(5.2, 5.5);
  ctx.lineTo(0, 10.6);
  ctx.closePath();
  ctx.fillStyle = "#3f3f46";
  ctx.fill();

  const showBlep = expr !== "shock" && expr !== "worry";
  if (showBlep) {
    ctx.beginPath();
    ctx.ellipse(0, 19.5, 5.2, 6.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#fb7185";
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = OUTLINE;
    ctx.stroke();
  }
  ctx.strokeStyle = "#d4d4d8";
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  if (expr === "worry" || expr === "shock") {
    ctx.beginPath();
    ctx.moveTo(-9, 19);
    ctx.quadraticCurveTo(0, 13, 9, 19);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(-6.4, 13.0, 6.4, 0.1 * Math.PI, 0.92 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(6.4, 13.0, 6.4, 0.08 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
  ctx.restore();
}
