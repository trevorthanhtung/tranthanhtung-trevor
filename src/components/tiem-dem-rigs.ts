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
  skin: "#dfb088",
  hair: "#181617",
  shirt: "#e3ddd0",
  pants: "#1a1b20",
  shoes: "#f8fafc",
  headRx: 83,
  headRy: 93,
  eyeRx: 13.6,
  eyeRy: 9.5,
  pupScale: 0.94,
  browW: 5.6,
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

  // 1. Wide-leg black trousers (quần đen ống rộng) + crisp white sneakers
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

    ctx.strokeStyle = "rgba(226, 232, 240, 0.14)";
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

  // 2. Light beige-cream vertical-pinstripe short-sleeve button-up shirt
  const torsoW = 128;
  const collarPull = phys.mode === "drag" ? -7 : 0;
  const shirtTop = -295 + breath + collarPull;
  const shirtH = 165 - collarPull * 0.4;
  drawRoundedRect(
    ctx,
    -torsoW / 2,
    shirtTop,
    torsoW,
    shirtH,
    38,
    TUNG.shirt,
    INK,
    5
  );
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(-torsoW / 2 + 2, shirtTop + 2, torsoW - 4, shirtH - 4, 34);
  ctx.clip();
  // Fine vertical beige-taupe pinstripes across torso
  ctx.strokeStyle = "rgba(116, 108, 94, 0.48)";
  ctx.lineWidth = 1.4;
  for (let rx = -torsoW * 0.46; rx <= torsoW * 0.46; rx += 5.4) {
    ctx.beginPath();
    ctx.moveTo(rx, shirtTop + 1);
    ctx.lineTo(rx, shirtTop + shirtH);
    ctx.stroke();
  }
  // Subtle cylindrical cel shade
  ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
  ctx.fillRect(torsoW * 0.22, shirtTop, torsoW * 0.34, shirtH + 6);
  ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
  ctx.fillRect(-torsoW * 0.5, shirtTop, torsoW * 0.15, shirtH + 6);

  // Crisp vertical front button placket strip + 4 clean white pearl buttons
  ctx.fillStyle = "#e7e1d5";
  ctx.fillRect(-6, -268 + breath + collarPull * 0.7, 12, 138);
  ctx.strokeStyle = "rgba(116, 108, 94, 0.42)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-6, -268 + breath + collarPull * 0.7);
  ctx.lineTo(-6, -138 + breath);
  ctx.moveTo(6, -268 + breath + collarPull * 0.7);
  ctx.lineTo(6, -138 + breath);
  ctx.stroke();
  [-246, -214, -182, -152].forEach((by) => {
    ctx.beginPath();
    ctx.arc(0, by + breath + collarPull * 0.35, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 1.1;
    ctx.strokeStyle = "#a8a29e";
    ctx.stroke();
  });

  // Relaxed untucked inverted-V hem notch exposing black trousers
  ctx.beginPath();
  ctx.moveTo(-6.5, -130 + breath);
  ctx.lineTo(0, -141 + breath);
  ctx.lineTo(6.5, -130 + breath);
  ctx.closePath();
  ctx.fillStyle = TUNG.pants;
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.lineJoin = "round";
  ctx.strokeStyle = OUTLINE;
  ctx.stroke();
  ctx.restore();

  // Relaxed unbuttoned-top V-throat skin peek + crisp folded pointed beige-cream shirt collar flaps
  ctx.beginPath();
  ctx.moveTo(-12, -298 + breath + collarPull);
  ctx.lineTo(0, -267 + breath + collarPull * 0.7);
  ctx.lineTo(12, -298 + breath + collarPull);
  ctx.closePath();
  ctx.fillStyle = TUNG.skin;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-12, -295 + breath + collarPull);
  ctx.lineTo(0, -267 + breath + collarPull * 0.7);
  ctx.lineTo(12, -295 + breath + collarPull);
  ctx.lineWidth = 2.2;
  ctx.lineJoin = "round";
  ctx.strokeStyle = OUTLINE;
  ctx.stroke();

  ([-1, 1] as const).forEach((cs) => {
    ctx.beginPath();
    ctx.moveTo(cs * 12, -296 + breath + collarPull);
    ctx.lineTo(cs * 25, -296 + breath + collarPull);
    ctx.lineTo(cs * 34, -269 + breath + collarPull * 0.75);
    ctx.lineTo(cs * 11, -264 + breath + collarPull * 0.75);
    ctx.lineTo(0, -269 + breath + collarPull * 0.75);
    ctx.lineTo(cs * 8, -282 + breath + collarPull * 0.85);
    ctx.closePath();
    ctx.fillStyle = "#eae4d8";
    ctx.fill();
    ctx.lineWidth = 2.8;
    ctx.lineJoin = "round";
    ctx.strokeStyle = OUTLINE;
    ctx.stroke();
  });

  // 3. Articulated arms with tailored pinstripe short sleeves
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
    const shortSlW = armW + 5;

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

    drawRoundedRect(
      ctx,
      -shortSlW / 2,
      -13,
      shortSlW,
      44,
      [shortSlW * 0.48, shortSlW * 0.48, 3.5, 3.5],
      TUNG.shirt,
      INK,
      4.4
    );

    if (Math.abs(shAng) < 0.85) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(-side * 4.5, 2, armW * 0.42, armW * 0.48, 0, 0, Math.PI * 2);
      ctx.fillStyle = TUNG.shirt;
      ctx.fill();
      ctx.restore();
    }

    // Crisp continuous vertical beige-taupe pinstripes across flat-hem short sleeve
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(
      -shortSlW / 2 + 2,
      -11,
      shortSlW - 4,
      40,
      [shortSlW * 0.44, shortSlW * 0.44, 2, 2]
    );
    ctx.clip();
    ctx.strokeStyle = "rgba(116, 108, 94, 0.48)";
    ctx.lineWidth = 1.4;
    [-9, -4.5, 0, 4.5, 9].forEach((rx) => {
      ctx.beginPath();
      ctx.moveTo(rx, -11);
      ctx.lineTo(rx, 29);
      ctx.stroke();
    });
    ctx.restore();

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
  const earOff = TUNG.headRx - 1;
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

  // Sculpted natural Vietnamese nose (tung_real)
  ctx.save();
  const noseDir = hasParallax && headTurn < -0.22 ? -1 : 1;
  ctx.fillStyle = "rgba(128, 72, 46, 0.17)";
  ctx.beginPath();
  ctx.ellipse(0, -61.0, 8.2, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 1.9;
  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(28, 25, 23, 0.24)";
  ctx.beginPath();
  ctx.moveTo(-0.8 * noseDir, -75);
  ctx.quadraticCurveTo(1.2 * noseDir, -68, 0.3 * noseDir, -63.5);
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

  // Eyes (anime_narrow horizontal half-moon) & Flat Brows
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
      const pupR =
        (expr === "worry" ? 6.8 : expr === "glint" ? 7.0 : 7.8) * TUNG.pupScale;
      const pRy = Math.min(TUNG.eyeRy + 1.5, pupR * 1.16);
      ctx.beginPath();
      ctx.ellipse(px, py, pupR, pRy, 0, 0, Math.PI * 2);
      ctx.fillStyle = OUTLINE;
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
      ctx.lineWidth = expr === "glint" ? 4.0 : 3.6;
      ctx.lineCap = "round";
      ctx.strokeStyle = OUTLINE;
      ctx.stroke();
      ctx.restore();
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
        -114 + lift * 0.6,
        ex + 16,
        -110 + (i === 0 ? -2 : 2)
      );
    } else if (expr === "happy") {
      ctx.moveTo(ex - 16, -113);
      ctx.quadraticCurveTo(ex, -120, ex + 16, -113);
    } else {
      const innerDrop = i === 0 ? 0.5 : -0.5;
      const lift = excitedBoost * 1.8;
      ctx.moveTo(ex - 16, -110 - innerDrop - lift);
      ctx.quadraticCurveTo(ex, -112.4 - lift, ex + 16, -110 + innerDrop - lift);
    }
    ctx.lineWidth = TUNG.browW;
    ctx.strokeStyle = INK;
    ctx.stroke();
  });

  // Mouth (tung_real sculpted warm closed-lip smile + expressions)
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
  } else if (expr === "glint") {
    ctx.beginPath();
    ctx.lineCap = "round";
    ctx.moveTo(-16, -37);
    ctx.quadraticCurveTo(6, -28, 20, -43);
    ctx.lineWidth = 4.2;
    ctx.strokeStyle = INK;
    ctx.stroke();
  } else if (expr === "happy") {
    ctx.beginPath();
    ctx.lineCap = "round";
    ctx.moveTo(-20, -40);
    ctx.quadraticCurveTo(0, -22, 20, -40);
    ctx.lineWidth = 4.2;
    ctx.strokeStyle = INK;
    ctx.stroke();
  } else {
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

    const smW = 17.5 + excitedBoost * 1.6;
    const smDip = -35.2 + excitedBoost * 2.4;
    ctx.beginPath();
    ctx.moveTo(-smW, -37.2);
    ctx.quadraticCurveTo(-6, smDip, 0, smDip - 0.4);
    ctx.quadraticCurveTo(6, smDip, smW, -37.2);
    ctx.lineWidth = 3.8;
    ctx.lineCap = "round";
    ctx.strokeStyle = INK;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-7.5, -28.0);
    ctx.quadraticCurveTo(0, -25.8, 7.5, -28.0);
    ctx.lineWidth = 2.0;
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(92, 48, 36, 0.42)";
    ctx.stroke();
    ctx.restore();
  }

  if (hasParallax) {
    ctx.restore();
  }

  // 6. Full-black Boston keyhole acetate glasses (big_rounded_square)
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
    ? "rgba(255, 255, 255, 0.58)"
    : "rgba(255, 255, 255, 0.08)";

  ([-1, 1] as const).forEach((side) => {
    const isFar = hasParallax && side * headTurn > 0;
    const lugVis = isFar ? Math.max(0, 1 - gAbsT / 0.26) : 1;
    const hx = gx(side * (64 + 6 * lugVis));
    const hy = gySide(-95, side);

    if (!isFar || gAbsT < 0.22) {
      const farVis = isFar ? Math.max(0, 1 - gAbsT / 0.22) : 1;
      const endX = isFar
        ? hx + (side * (TUNG.headRx - 1) - hx) * farVis
        : side * (TUNG.headRx - 0.5);
      const endY = isFar ? hy + (earCreaseY - hy) * farVis : earCreaseY;

      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(endX, endY);
      ctx.lineWidth = 4.0;
      ctx.lineCap = "round";
      ctx.strokeStyle = OUTLINE;
      ctx.stroke();
    }

    const a = gx(side * 8);
    const b = gx(side * 63);
    drawRoundedRect(
      ctx,
      Math.min(a, b),
      gySide(-101, side),
      Math.abs(b - a),
      41 * gScaleYFor(side),
      [10, 10, 21, 21],
      lensFill,
      OUTLINE,
      4.3
    );

    if (lugVis > 0.14) {
      const lugOut = 63 + 8 * lugVis;
      ctx.beginPath();
      ctx.moveTo(gx(side * 60), gySide(-99, side));
      ctx.lineTo(gx(side * lugOut), gySide(-99, side));
      ctx.lineTo(gx(side * (lugOut - 1.5)), gySide(-91.5, side));
      ctx.lineTo(gx(side * 62), gySide(-91.5, side));
      ctx.closePath();
      ctx.fillStyle = OUTLINE;
      ctx.fill();
    }
  });

  // Classic arched keyhole nose bridge
  ctx.beginPath();
  ctx.moveTo(gx(-8), gy(-91));
  ctx.quadraticCurveTo(gTx, gy(-96), gx(8), gy(-91));
  ctx.lineWidth = 4.6;
  ctx.lineCap = "round";
  ctx.strokeStyle = OUTLINE;
  ctx.stroke();

  if (glint) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
    ctx.beginPath();
    ctx.moveTo(gx(-54), gy(-98));
    ctx.lineTo(gx(-34), gy(-98));
    ctx.lineTo(gx(-48), gy(-62));
    ctx.lineTo(gx(-58), gy(-62));
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(gx(18), gy(-98));
    ctx.lineTo(gx(38), gy(-98));
    ctx.lineTo(gx(24), gy(-62));
    ctx.lineTo(gx(14), gy(-62));
    ctx.closePath();
    ctx.fill();
  } else {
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
  }

  // 7. Updated lush 7/3 Korean wavy comma-curtain hair (fluffy_comma)
  const hairBob = reducedMotion ? 0 : Math.sin(animT * 1.9 - 0.65) * 1.1;
  ctx.save();
  ctx.translate(
    (hasParallax ? headTurn * 5.5 : 0) + phys.hairLagX,
    (hasParallax ? headPitch * 3.5 : 0) + hairBob + phys.hairLagY
  );
  ctx.fillStyle = TUNG.hair;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 5;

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

// === TÍ MEO (Official Tiệm Đêm Void-Black Bobtail Cat - Engine v2) ===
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
  const tailWag = reducedMotion ? 0 : Math.sin(animT * 3.4) * 3.0;
  const earTwitch = reducedMotion
    ? 0
    : Math.pow(Math.max(0, Math.sin(animT * 1.7 + 1.2)), 14) * 0.12;

  const fur = "#211e1d";
  const catOutline = "#121111";
  const celShadow = "rgba(0, 0, 0, 0.24)";
  const innerEar = "#5c493e";
  const eyeGold = "#e4dc58";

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

  // Outlined stubby bobtail pom-pom peeking neatly beside right hip
  ctx.beginPath();
  ctx.arc(52 + tailWag * 0.65, -24 + breath * 0.2, 16, 0, Math.PI * 2);
  ctx.fillStyle = fur;
  ctx.fill();
  ctx.lineWidth = 4.8;
  ctx.strokeStyle = catOutline;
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
    ctx.strokeStyle = catOutline;
    ctx.stroke();
    ctx.restore();
  });

  // Neck bridge
  drawRoundedRect(ctx, -15, -158 + breath, 30, 24, 10, fur, catOutline, 4.6);

  // Modular sitting torso + flat right-side cel-shading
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
  ctx.strokeStyle = catOutline;
  ctx.stroke();

  // Front legs + paws (raises right paw on wave/happy)
  [-16, 16].forEach((px, idx) => {
    if (isAirborne) {
      const dang = idx === 0 ? phys.legLAng : phys.legRAng;
      ctx.save();
      ctx.translate(px, -96);
      ctx.rotate(dang * 0.85);
      drawRoundedRect(ctx, -10, 0, 20, 74, 9, fur, catOutline, 4.4);
      ctx.beginPath();
      ctx.ellipse(0, 74, 14, 9, 0, 0, Math.PI * 2);
      ctx.fillStyle = fur;
      ctx.fill();
      ctx.lineWidth = 4.4;
      ctx.strokeStyle = catOutline;
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (idx === 1 && (expr === "wave" || expr === "happy")) {
      const waveX = 44 + (reducedMotion ? 0 : Math.sin(animT * 7.2) * 7);
      ctx.strokeStyle = catOutline;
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
      ctx.strokeStyle = catOutline;
      ctx.stroke();
      return;
    }

    drawRoundedRect(
      ctx,
      px - 10,
      -92 + breath * 0.4,
      20,
      82,
      9,
      fur,
      catOutline,
      4.4
    );
    ctx.beginPath();
    ctx.ellipse(px, -10, 14.5, 9.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = fur;
    ctx.fill();
    ctx.lineWidth = 4.4;
    ctx.strokeStyle = catOutline;
    ctx.stroke();
  });

  // Head group (Engine v2: tall wide-flared bat ears, 60x48 head, wide-staring lemon eyes, sculpted nose, derpy mouth, 3 sweeping whiskers)
  ctx.save();
  ctx.translate(0, -180 + breath);
  ctx.rotate(phys.headAng);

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

  // Tall wide-flared pointed bat-like black cat ears + warm smoky-brown inner fur
  [-1, 1].forEach((dir) => {
    ctx.save();
    if (dir === 1) ctx.rotate(earTwitch);
    traceEar(dir * 50, -12, dir * 64, -86, dir * 12, -40);
    ctx.fillStyle = fur;
    ctx.fill();
    ctx.lineWidth = 4.8;
    ctx.lineJoin = "round";
    ctx.strokeStyle = catOutline;
    ctx.stroke();

    traceEar(dir * 42, -20, dir * 53, -69, dir * 19, -37);
    ctx.fillStyle = innerEar;
    ctx.fill();
    ctx.restore();
  });

  // Rounded fuller 60x48 void-cat head + flat right-side cel-shadow
  ctx.beginPath();
  ctx.ellipse(0, -2, 60, 48, 0, 0, Math.PI * 2);
  ctx.fillStyle = fur;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = celShadow;
  ctx.beginPath();
  ctx.ellipse(40, -2, 34, 54, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.beginPath();
  ctx.ellipse(0, -2, 60, 48, 0, 0, Math.PI * 2);
  ctx.lineWidth = 5;
  ctx.strokeStyle = catOutline;
  ctx.stroke();

  // Subtle single top-crown fur sheen
  ctx.strokeStyle = "rgba(255, 250, 240, 0.09)";
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-26, -38);
  ctx.quadraticCurveTo(0, -44, 26, -38);
  ctx.stroke();

  const catLook = clamp(lookDx, -1, 1) * 4.5;
  ctx.save();
  ctx.translate(catLook, 0);

  // Soft puffy cat whisker pads flanking nose
  ctx.fillStyle = "rgba(255, 245, 235, 0.06)";
  ctx.beginPath();
  ctx.ellipse(-14, 14, 15, 10.5, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(14, 14, 15, 10.5, 0.1, 0, Math.PI * 2);
  ctx.fill();

  if (expr === "happy") {
    ctx.fillStyle = "rgba(244, 114, 182, 0.22)";
    ctx.beginPath();
    ctx.ellipse(-34, 13, 11, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(34, 13, 11, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Iconic wide-staring pale lemon-yellow cat eyes (#e4dc58) with compact staring pupils
  const blink = !reducedMotion && expr !== "shock" && (animT + 2.1) % 4.0 > 3.86;
  [-22.5, 22.5].forEach((ex, i) => {
    const ey = -7;
    const rx = 14.6;
    const ry = 13.8;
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

    // Subtle warm-olive outer iris depth ring
    ctx.beginPath();
    ctx.ellipse(ex, ey, rx - 0.8, ry - 0.8, 0, 0, Math.PI * 2);
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = "rgba(138, 126, 30, 0.44)";
    ctx.stroke();

    const isShock = expr === "shock";
    const jitX = isShock ? Math.sin(animT * 42 + i) * 1.3 : 0;
    const jitY = isShock ? Math.cos(animT * 38 + i) * 1.1 : 0;
    const px = ex + jitX;
    const py = ey - 0.4 + jitY;
    const pupRx = isShock ? rx * 0.22 : rx * 0.36;
    const pupRy = isShock ? ry * 0.34 : ry * 0.45;
    ctx.beginPath();
    ctx.ellipse(px, py, pupRx, pupRy, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#141313";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(
      px - rx * 0.14,
      py - ry * 0.16,
      isShock ? 1.5 : 2.2,
      0,
      Math.PI * 2
    );
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.fill();
    if (!isShock) {
      ctx.beginPath();
      ctx.arc(px + rx * 0.1, py + ry * 0.14, 1.0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
      ctx.fill();
    }
    ctx.restore();

    ctx.beginPath();
    ctx.ellipse(ex, ey, rx, ry, 0, 0, Math.PI * 2);
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = catOutline;
    ctx.stroke();
    ctx.restore();
  });

  // Sculpted charcoal cat nose with nostrils & top sheen
  ctx.beginPath();
  ctx.moveTo(-7.2, 4.0);
  ctx.quadraticCurveTo(0, 1.8, 7.2, 4.0);
  ctx.quadraticCurveTo(6.4, 8.8, 0, 11.2);
  ctx.quadraticCurveTo(-6.4, 8.8, -7.2, 4.0);
  ctx.closePath();
  ctx.fillStyle = "#363130";
  ctx.fill();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = catOutline;
  ctx.stroke();
  ctx.fillStyle = catOutline;
  ctx.beginPath();
  ctx.ellipse(-3.1, 6.8, 1.4, 0.9, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(3.1, 6.8, 1.4, 0.9, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 250, 240, 0.18)";
  ctx.lineWidth = 1.3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-3.6, 4.4);
  ctx.quadraticCurveTo(0, 3.4, 3.6, 4.4);
  ctx.stroke();

  // Vertical philtrum line
  ctx.strokeStyle = catOutline;
  ctx.lineWidth = 2.0;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 11.0);
  ctx.lineTo(0, 16.0);
  ctx.stroke();

  // Real-photo Tí Meo mouth: slightly-parted blank staring mouth on idle/wave, happy :3 on happy, frown on worry/shock
  if (expr === "worry" || expr === "shock") {
    ctx.strokeStyle = "#b8b0a8";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-9.5, 20);
    ctx.quadraticCurveTo(0, 14, 9.5, 20);
    ctx.stroke();
  } else if (expr === "happy") {
    ctx.strokeStyle = "#b8b0a8";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(-6.4, 13.5, 6.4, 0.1 * Math.PI, 0.92 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(6.4, 13.5, 6.4, 0.08 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.ellipse(0, 18.8, 4.0, 2.8, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#141111";
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, 20.0, 3.0, 1.9, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#a87d81";
    ctx.fill();
    ctx.strokeStyle = "#5c5550";
    ctx.lineWidth = 2.0;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 16.0);
    ctx.quadraticCurveTo(-5.8, 17.6, -12.0, 20.6);
    ctx.moveTo(0, 16.0);
    ctx.quadraticCurveTo(5.8, 17.6, 12.0, 20.6);
    ctx.stroke();
  }

  // 3 fine graceful dual-tone sweeping whiskers fanning from each whisker pad
  [-1, 1].forEach((dir) => {
    ctx.strokeStyle = "rgba(40, 36, 34, 0.72)";
    ctx.lineWidth = 1.9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(dir * 26, 11);
    ctx.quadraticCurveTo(dir * 52, 6, dir * 74, 8);
    ctx.moveTo(dir * 27, 15);
    ctx.quadraticCurveTo(dir * 54, 13, dir * 76, 18);
    ctx.moveTo(dir * 25, 19);
    ctx.quadraticCurveTo(dir * 48, 20, dir * 68, 28);
    ctx.stroke();

    ctx.strokeStyle = "rgba(226, 222, 216, 0.56)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(dir * 24, 11);
    ctx.quadraticCurveTo(dir * 42, 8, dir * 56, 7);
    ctx.moveTo(dir * 25, 15);
    ctx.quadraticCurveTo(dir * 43, 14, dir * 57, 15);
    ctx.moveTo(dir * 23, 19);
    ctx.quadraticCurveTo(dir * 39, 20, dir * 53, 23);
    ctx.stroke();
  });

  ctx.restore();

  // Subtle rim light hugging cleanly inside 60x48 head ellipse (never crossing ears)
  ctx.strokeStyle = "rgba(226, 232, 240, 0.14)";
  ctx.lineWidth = 2.0;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.ellipse(0, -2, 58, 46, 0, -Math.PI * 0.76, -Math.PI * 0.24);
  ctx.stroke();

  ctx.restore();
  ctx.restore();
}
