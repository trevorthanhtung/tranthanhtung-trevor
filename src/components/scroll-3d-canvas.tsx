"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useTheme } from "@/components/providers/theme-provider";

let cachedWebGL: boolean | null = null;

function subscribeNoop() {
  return () => {};
}

function getWebGLSnapshot(): boolean {
  if (typeof window === "undefined") return true;
  if (cachedWebGL !== null) return cachedWebGL;
  try {
    const c = document.createElement("canvas");
    cachedWebGL = Boolean(
      c.getContext("webgl2") ||
        c.getContext("webgl") ||
        c.getContext("experimental-webgl")
    );
  } catch {
    cachedWebGL = false;
  }
  return cachedWebGL;
}

function getWebGLServerSnapshot(): boolean {
  return true;
}

export function Scroll3DCanvas() {
  const { theme } = useTheme();
  const webglOk = useSyncExternalStore(
    subscribeNoop,
    getWebGLSnapshot,
    getWebGLServerSnapshot
  );

  const mountRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    if (!webglOk) return;
    const mount = mountRef.current;
    if (!mount) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }
    const initW = mount.clientWidth || document.documentElement.clientWidth || window.innerWidth;
    const initH = mount.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      initW / Math.max(1, initH),
      0.1,
      100
    );
    camera.position.set(0, 0, 6.8);

    // Studio IBL lighting for realistic liquid titanium / ceramic reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.035);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.2);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    // Subtle jade teal rim light matching the portfolio accent
    const jadeRimLight = new THREE.DirectionalLight(0x2dd4bf, 1.45);
    jadeRimLight.position.set(-6, -3, 2);
    scene.add(jadeRimLight);

    const coolBackLight = new THREE.DirectionalLight(0x94a3b8, 1.1);
    coolBackLight.position.set(0, 5, -6);
    scene.add(coolBackLight);

    // World root controlled by scroll choreography
    const rig = new THREE.Group();
    scene.add(rig);

    // Interactive object group controlled by drag + idle spin
    const core = new THREE.Group();
    rig.add(core);

    // 1. Primary Mathematical Sculpture: 3D Liquid Chrome Cancer Zodiac Symbol (♋)
    const sculptureGroup = new THREE.Group();
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbd5e1,
      metalness: 1,
      roughness: 0.08,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      iridescence: 0.16,
      iridescenceIOR: 1.35,
      envMapIntensity: 1.25,
    });

    const buildTaperedArcGeometry = (
      points: THREE.Vector3[],
      tubularSegments: number,
      radialSegments: number,
      radiusFn: (t: number) => number
    ) => {
      const curve = new THREE.CatmullRomCurve3(points, false, "centripetal", 0.5);
      const frames = curve.computeFrenetFrames(tubularSegments, false);
      const positions: number[] = [];
      const uvs: number[] = [];
      const indices: number[] = [];

      const P = new THREE.Vector3();
      const N = new THREE.Vector3();
      const B = new THREE.Vector3();

      for (let i = 0; i <= tubularSegments; i++) {
        const t = i / tubularSegments;
        curve.getPointAt(t, P);
        N.copy(frames.normals[i]);
        B.copy(frames.binormals[i]);
        const r = radiusFn(t);

        for (let j = 0; j <= radialSegments; j++) {
          const v = (j / radialSegments) * Math.PI * 2;
          const sin = Math.sin(v);
          const cos = -Math.cos(v);
          const vx = P.x + r * (cos * N.x + sin * B.x);
          const vy = P.y + r * (cos * N.y + sin * B.y);
          const vz = P.z + r * (cos * N.z + sin * B.z);
          positions.push(vx, vy, vz);
          uvs.push(t, j / radialSegments);
        }
      }

      const stride = radialSegments + 1;
      for (let i = 0; i < tubularSegments; i++) {
        for (let j = 0; j < radialSegments; j++) {
          const a = i * stride + j;
          const b = (i + 1) * stride + j;
          const c = (i + 1) * stride + (j + 1);
          const d = i * stride + (j + 1);
          indices.push(a, b, d);
          indices.push(b, c, d);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    };

    const ringRadius = 0.42;
    const tubeRadius = 0.165;
    const cancerRingGeo = new THREE.TorusGeometry(
      ringRadius,
      tubeRadius,
      isMobile ? 28 : 44,
      isMobile ? 64 : 108
    );

    const tipCapGeo = new THREE.SphereGeometry(
      tubeRadius * 0.66,
      isMobile ? 20 : 32,
      isMobile ? 16 : 24
    );

    const createCancerHalf = (zSign: 1 | -1) => {
      const half = new THREE.Group();

      const ringMesh = new THREE.Mesh(cancerRingGeo, chromeMat);
      ringMesh.position.set(-0.68, 0.38, 0.13 * zSign);
      half.add(ringMesh);

      const arcPts = [
        new THREE.Vector3(-0.78, 0.78, 0.13 * zSign),
        new THREE.Vector3(-0.62, 0.81, 0.13 * zSign),
        new THREE.Vector3(-0.08, 0.9, 0.08 * zSign),
        new THREE.Vector3(0.56, 0.76, -0.02 * zSign),
        new THREE.Vector3(1.06, 0.38, -0.11 * zSign),
        new THREE.Vector3(1.3, 0.0, -0.16 * zSign),
      ];

      const arcGeo = buildTaperedArcGeometry(
        arcPts,
        isMobile ? 64 : 112,
        isMobile ? 24 : 36,
        (t) => {
          const belly = Math.sin(t * Math.PI) * 0.032;
          const taper = 1 - Math.pow(t, 2.2) * 0.34;
          return tubeRadius * taper + belly;
        }
      );

      const arcMesh = new THREE.Mesh(arcGeo, chromeMat);
      half.add(arcMesh);

      const tipCap = new THREE.Mesh(tipCapGeo, chromeMat);
      tipCap.position.copy(arcPts[arcPts.length - 1]);
      half.add(tipCap);

      return { half, arcGeo };
    };

    const upperBuilt = createCancerHalf(1);
    const lowerBuilt = createCancerHalf(-1);
    // Rotate 180deg around Z while using negative zSign for positive-determinant true 3D symmetry
    lowerBuilt.half.rotation.z = Math.PI;

    sculptureGroup.add(upperBuilt.half, lowerBuilt.half);
    sculptureGroup.scale.setScalar(1.08);
    core.rotation.y = -0.22;
    core.add(sculptureGroup);

    // 2. Outer Geodesic Mathematical Lattice (expands smoothly on scroll)
    const latticeOuterGeo = new THREE.IcosahedronGeometry(1.88, isMobile ? 2 : 3);
    const latticeOuterMat = new THREE.MeshBasicMaterial({
      color: 0xe2e8f0,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const latticeOuter = new THREE.Mesh(latticeOuterGeo, latticeOuterMat);
    core.add(latticeOuter);

    // Precision Orbital Rings + Jade Teal Meridian Ring
    const ringGeo1 = new THREE.TorusGeometry(2.35, 0.008, 8, 160);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x64748b,
      transparent: true,
      opacity: 0.34,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI * 0.38, Math.PI * 0.12, 0);

    const ringGeo2 = new THREE.TorusGeometry(2.72, 0.006, 8, 160);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x2dd4bf,
      transparent: true,
      opacity: 0.32,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI * 0.32, -Math.PI * 0.24, 0);

    rig.add(ring1, ring2);

    // Fibonacci Mathematical Starfield / Coordinate Lattice
    const count = isMobile ? 80 : 180;
    const pts = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.9 + (i % 6) * 0.42;
      pts[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pts[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pts[i * 3 + 2] = r * Math.cos(phi);
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute("position", new THREE.BufferAttribute(pts, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.026,
      transparent: true,
      opacity: 0.45,
    });
    const pointField = new THREE.Points(ptsGeo, ptsMat);
    rig.add(pointField);

    // State
    let scrollProgress = 0;
    let smoothScroll = 0;
    let pointerX = 0;
    let pointerY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let vw = window.innerWidth;
    let vh = window.innerHeight;

    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    updateScroll();

    const handleResize = () => {
      vw = mount.clientWidth || document.documentElement.clientWidth || window.innerWidth;
      vh = Math.max(1, mount.clientHeight || window.innerHeight);
      camera.aspect = vw / vh;
      camera.updateProjectionMatrix();
      renderer.setSize(vw, vh, false);
      updateScroll();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerX = (e.clientX / Math.max(1, vw) - 0.5) * 0.55;
      pointerY = (e.clientY / Math.max(1, vh) - 0.5) * 0.45;
    };

    const handleDrag = (e: Event) => {
      const detail = (e as CustomEvent<{ dx: number; dy: number }>).detail;
      if (!detail) return;
      dragVelY = detail.dx * 0.008;
      dragVelX = detail.dy * 0.008;
      core.rotation.y += dragVelY;
      core.rotation.x += dragVelX;
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("tt:3d-drag", handleDrag);

    const syncTheme = () => {
      const isDark = themeRef.current === "dark";
      chromeMat.color.setHex(isDark ? 0xcbd5e1 : 0x52525b);
      chromeMat.roughness = isDark ? 0.08 : 0.14;
      chromeMat.envMapIntensity = isDark ? 1.25 : 1.05;
      latticeOuterMat.color.setHex(isDark ? 0xe2e8f0 : 0x18181b);
      ringMat1.color.setHex(isDark ? 0x64748b : 0x71717a);
      ringMat2.color.setHex(isDark ? 0x2dd4bf : 0x0d8a7e);
      ptsMat.color.setHex(isDark ? 0x94a3b8 : 0x52525b);
      jadeRimLight.intensity = isDark ? 1.45 : 0.85;
    };

    const startTime = performance.now();
    let rafId = 0;
    let lastTelemetry = 0;

    // Interpolate keyframes along full-page scroll (0..1)
    const sampleRigPose = (s: number) => {
      const desktop = vw >= 1024;
      const tablet = vw >= 768 && vw < 1024;
      const compactCover = vw < 360;

      // Chapter 0 (Hero 0.0): Prominent right-center sculpture
      // Chapter 1 (Works 0.36): Glides left-back & opens lattice shell
      // Chapter 2 (Profile 0.68): Sweeps right-low architectural angle
      // Chapter 3 (Connect 1.0): Centers calmly behind finale
      const keyframes = desktop
        ? [
            { t: 0.0, x: 1.98, y: 0.08, z: -0.25, scale: 0.78, ry: 0.0, rx: 0.15, lattice: 0.13, canvasOpacity: 1.0 },
            { t: 0.36, x: -2.45, y: -0.22, z: -2.25, scale: 0.74, ry: Math.PI * 0.85, rx: 0.45, lattice: 0.19, canvasOpacity: 0.92 },
            { t: 0.68, x: 2.45, y: 0.18, z: -2.15, scale: 0.72, ry: Math.PI * 1.65, rx: -0.25, lattice: 0.17, canvasOpacity: 0.9 },
            { t: 1.0, x: 0.0, y: -0.18, z: -2.7, scale: 0.76, ry: Math.PI * 2.2, rx: 0.1, lattice: 0.14, canvasOpacity: 0.88 },
          ]
        : tablet
          ? [
              { t: 0.0, x: 1.05, y: 0.0, z: -0.8, scale: 0.56, ry: 0.0, rx: 0.15, lattice: 0.11, canvasOpacity: 1.0 },
              { t: 0.45, x: -1.1, y: -0.1, z: -2.6, scale: 0.46, ry: Math.PI, rx: 0.3, lattice: 0.12, canvasOpacity: 0.5 },
              { t: 1.0, x: 0.0, y: -0.1, z: -2.8, scale: 0.48, ry: Math.PI * 2.0, rx: 0.1, lattice: 0.1, canvasOpacity: 0.45 },
            ]
          : [
              // Mobile portrait: framed cleanly inside the Hero breathing window (never overlaps CTAs, Scroll bar, or 01 - Works)
              { t: 0.0, x: 0.0, y: -1.04, z: -1.25, scale: 0.4, ry: 0.0, rx: 0.15, lattice: 0.09, canvasOpacity: compactCover ? 0.3 : 1.0 },
              { t: 0.22, x: 0.18, y: -0.35, z: -3.9, scale: 0.28, ry: Math.PI * 0.65, rx: 0.28, lattice: 0.07, canvasOpacity: 0.28 },
              { t: 0.65, x: -0.18, y: 0.1, z: -4.1, scale: 0.27, ry: Math.PI * 1.45, rx: -0.12, lattice: 0.06, canvasOpacity: 0.24 },
              { t: 1.0, x: 0.0, y: -0.1, z: -4.2, scale: 0.28, ry: Math.PI * 2.0, rx: 0.1, lattice: 0.06, canvasOpacity: 0.26 },
            ];

      let a = keyframes[0];
      let b = keyframes[keyframes.length - 1];
      for (let i = 0; i < keyframes.length - 1; i++) {
        if (s >= keyframes[i].t && s <= keyframes[i + 1].t) {
          a = keyframes[i];
          b = keyframes[i + 1];
          break;
        }
      }
      const span = Math.max(0.0001, b.t - a.t);
      const rawU = Math.min(1, Math.max(0, (s - a.t) / span));
      // Smoothstep easing for silky scroll camera choreography
      const u = rawU * rawU * (3 - 2 * rawU);
      const lerp = (v0: number, v1: number) => v0 + (v1 - v0) * u;

      return {
        x: lerp(a.x, b.x),
        y: lerp(a.y, b.y),
        z: lerp(a.z, b.z),
        scale: lerp(a.scale, b.scale),
        ry: lerp(a.ry, b.ry),
        rx: lerp(a.rx, b.rx),
        lattice: lerp(a.lattice, b.lattice),
        canvasOpacity: lerp(a.canvasOpacity, b.canvasOpacity),
      };
    };

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (document.hidden) return;

      syncTheme();

      const elapsed = (performance.now() - startTime) * 0.001;
      smoothScroll += (scrollProgress - smoothScroll) * 0.07;

      // Subtle living breathing motion on the Cancer sculpture
      if (!reducedMotion) {
        const breathing = 1.08 + Math.sin(elapsed * 1.1) * 0.025;
        sculptureGroup.scale.setScalar(breathing);
        sculptureGroup.rotation.z = Math.sin(elapsed * 0.65) * 0.05;
      }

      const pose = sampleRigPose(smoothScroll);
      rig.position.x += (pose.x - rig.position.x) * 0.09;
      rig.position.y += (pose.y - rig.position.y) * 0.09;
      rig.position.z += (pose.z - rig.position.z) * 0.09;
      const nextScale = rig.scale.x + (pose.scale - rig.scale.x) * 0.09;
      rig.scale.setScalar(nextScale);
      rig.rotation.y = pose.ry;
      rig.rotation.x = pose.rx;
      mount.style.opacity = pose.canvasOpacity.toFixed(3);

      // Expand outer geodesic lattice as you scroll deeper
      const latticeScale = 1.02 + Math.sin(smoothScroll * Math.PI) * 0.22;
      latticeOuter.scale.setScalar(
        latticeOuter.scale.x + (latticeScale - latticeOuter.scale.x) * 0.08
      );
      latticeOuterMat.opacity = pose.lattice;

      // Idle spin + drag inertia
      core.rotation.y += dragVelY + (reducedMotion ? 0 : 0.0026);
      core.rotation.x += dragVelX + (reducedMotion ? 0 : 0.0006);
      dragVelX *= 0.93;
      dragVelY *= 0.93;

      if (!reducedMotion) {
        ring1.rotation.z += 0.0018;
        ring2.rotation.z -= 0.0014;
        pointField.rotation.y -= 0.0008;
        latticeOuter.rotation.y += 0.0012;
      }

      // Smooth pointer parallax on camera
      camera.position.x += (pointerX - camera.position.x) * 0.045;
      camera.position.y += (-pointerY - camera.position.y) * 0.045;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);

      const now = performance.now();
      if (now - lastTelemetry > 110) {
        lastTelemetry = now;
        const degX = (((core.rotation.x + rig.rotation.x) * 180) / Math.PI) % 360;
        const degY = (((core.rotation.y + rig.rotation.y) * 180) / Math.PI) % 360;
        window.dispatchEvent(
          new CustomEvent("tt:3d-telemetry", {
            detail: { rx: degX, ry: degY, scroll: Math.round(smoothScroll * 100) },
          })
        );
      }
    };

    // Snap initial pose on frame 0 so mobile never flashes oversized before lerping
    const initialPose = sampleRigPose(scrollProgress);
    rig.position.set(initialPose.x, initialPose.y, initialPose.z);
    rig.scale.setScalar(initialPose.scale);
    rig.rotation.y = initialPose.ry;
    rig.rotation.x = initialPose.rx;
    mount.style.opacity = initialPose.canvasOpacity.toFixed(3);

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("tt:3d-drag", handleDrag);

      cancerRingGeo.dispose();
      upperBuilt.arcGeo.dispose();
      lowerBuilt.arcGeo.dispose();
      tipCapGeo.dispose();
      chromeMat.dispose();
      latticeOuterGeo.dispose();
      latticeOuterMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();

      if (canvas.parentNode === mount) {
        mount.removeChild(canvas);
      }
    };
  }, [webglOk]);

  if (!webglOk) return null;

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
