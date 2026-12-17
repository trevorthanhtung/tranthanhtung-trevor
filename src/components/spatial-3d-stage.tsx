"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useTheme } from "@/components/providers/theme-provider";

export type Spatial3DMode = "chrome" | "wireframe" | "orbital";

let cachedWebGLSupport: boolean | null = null;

function subscribeNoop() {
  return () => {};
}

function getWebGLSnapshot(): boolean {
  if (typeof window === "undefined") return true;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const testCanvas = document.createElement("canvas");
    const gl =
      testCanvas.getContext("webgl2") ||
      testCanvas.getContext("webgl") ||
      testCanvas.getContext("experimental-webgl");
    cachedWebGLSupport = Boolean(gl);
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

function getWebGLServerSnapshot(): boolean {
  return true;
}

export function Spatial3DStage() {
  const { theme } = useTheme();
  const webglSupported = useSyncExternalStore(
    subscribeNoop,
    getWebGLSnapshot,
    getWebGLServerSnapshot
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);
  const modeRef = useRef<Spatial3DMode>("chrome");

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    if (!webglSupported) return;
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const initW = Math.max(container.clientWidth, 300);
    const initH = Math.max(container.clientHeight, 300);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, initW / initH, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const keyLight = new THREE.DirectionalLight(0xe2e8f0, 2.1);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x94a3b8, 1.3);
    rimLight.position.set(-5, -3, -3);
    scene.add(rimLight);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const sculptureGroup = new THREE.Group();
    stageGroup.add(sculptureGroup);

    // 1. Mirror-Smooth Liquid Chrome Sculpture (indexed SphereGeometry for silky normals)
    const chromeGeo = new THREE.SphereGeometry(
      1.36,
      isMobile ? 40 : 64,
      isMobile ? 32 : 48
    );
    const basePositions = new Float32Array(chromeGeo.attributes.position.array);
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0x94a3b8,
      metalness: 1,
      roughness: 0.09,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      iridescence: 0.2,
      iridescenceIOR: 1.32,
      envMapIntensity: 1.05,
    });
    const chromeMesh = new THREE.Mesh(chromeGeo, chromeMat);
    sculptureGroup.add(chromeMesh);

    // 2. Geodesic CAD Wireframe
    const wireGroup = new THREE.Group();
    const wireOuterGeo = new THREE.IcosahedronGeometry(1.52, 3);
    const wireOuterMat = new THREE.MeshBasicMaterial({
      color: 0xcbd5e1,
      wireframe: true,
      transparent: true,
      opacity: 0.36,
    });
    const wireOuter = new THREE.Mesh(wireOuterGeo, wireOuterMat);
    const wireCoreGeo = new THREE.IcosahedronGeometry(1.06, 1);
    const wireCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.92,
      roughness: 0.22,
      flatShading: true,
      envMapIntensity: 1.15,
    });
    const wireCore = new THREE.Mesh(wireCoreGeo, wireCoreMat);
    wireGroup.add(wireOuter, wireCore);
    sculptureGroup.add(wireGroup);

    // 3. Orbital TorusKnot
    const knotGeo = new THREE.TorusKnotGeometry(
      0.96,
      0.26,
      isMobile ? 110 : 180,
      isMobile ? 20 : 32
    );
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x94a3b8,
      metalness: 1,
      roughness: 0.08,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      iridescence: 0.2,
      iridescenceIOR: 1.32,
      envMapIntensity: 1.15,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    sculptureGroup.add(knotMesh);

    // Architectural Orbital Rings
    const ringGeoA = new THREE.TorusGeometry(2.08, 0.007, 8, 128);
    const ringGeoB = new THREE.TorusGeometry(2.38, 0.005, 8, 128);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x64748b,
      transparent: true,
      opacity: 0.36,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMat);
    ringA.rotation.x = Math.PI * 0.38;
    ringA.rotation.y = Math.PI * 0.14;

    const ringB = new THREE.Mesh(ringGeoB, ringMat);
    ringB.rotation.x = -Math.PI * 0.32;
    ringB.rotation.y = -Math.PI * 0.22;
    stageGroup.add(ringA, ringB);

    // Coordinate Point Field
    const pointCount = isMobile ? 55 : 100;
    const pointPositions = new Float32Array(pointCount * 3);
    for (let i = 0; i < pointCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / pointCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.5 + (i % 4) * 0.22;
      pointPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pointPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pointPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(pointPositions, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.025,
      transparent: true,
      opacity: 0.45,
    });
    const pointCloud = new THREE.Points(pointsGeo, pointsMat);
    stageGroup.add(pointCloud);

    let velX = 0;
    let velY = 0;
    let pointerOffsetX = 0;
    let pointerOffsetY = 0;
    let heroScroll = 0;
    let smoothHeroScroll = 0;
    let stageWidth = initW;
    let stageHeight = initH;

    const updateScroll = () => {
      heroScroll = Math.min(1, Math.max(0, window.scrollY / Math.max(1, stageHeight)));
    };
    updateScroll();

    const handleModeEvent = (e: Event) => {
      const detail = (e as CustomEvent<Spatial3DMode>).detail;
      if (detail === "chrome" || detail === "wireframe" || detail === "orbital") {
        modeRef.current = detail;
      }
    };

    const handleDragEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ dx: number; dy: number }>).detail;
      if (!detail) return;
      velY = detail.dx * 0.0085;
      velX = detail.dy * 0.0085;
      sculptureGroup.rotation.y += velY;
      sculptureGroup.rotation.x += velX;
    };

    const handleWindowPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerOffsetX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 0.34;
      pointerOffsetY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 0.34;
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      stageWidth = Math.max(entry.contentRect.width, 280);
      stageHeight = Math.max(entry.contentRect.height, 280);
      camera.aspect = stageWidth / stageHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(stageWidth, stageHeight);
      updateScroll();
    });
    resizeObserver.observe(container);

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", handleWindowPointerMove);
    window.addEventListener("tt:3d-mode", handleModeEvent);
    window.addEventListener("tt:3d-drag", handleDragEvent);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startTime = performance.now();
    let rafId = 0;
    let lastTelemetrySent = 0;

    const syncThemePalette = () => {
      const isDark = themeRef.current === "dark";
      chromeMat.color.setHex(isDark ? 0x94a3b8 : 0x64748b);
      knotMat.color.setHex(isDark ? 0x94a3b8 : 0x64748b);
      wireOuterMat.color.setHex(isDark ? 0xcbd5e1 : 0x334155);
      wireOuterMat.opacity = isDark ? 0.36 : 0.3;
      wireCoreMat.color.setHex(isDark ? 0x0f172a : 0xdbe2ea);
      ringMat.color.setHex(isDark ? 0x64748b : 0x94a3b8);
      ringMat.opacity = isDark ? 0.36 : 0.34;
      pointsMat.color.setHex(isDark ? 0x94a3b8 : 0x475569);
      pointsMat.opacity = isDark ? 0.45 : 0.36;
    };

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (document.hidden) return;

      syncThemePalette();

      const activeMode = modeRef.current;
      chromeMesh.visible = activeMode === "chrome";
      wireGroup.visible = activeMode === "wireframe";
      knotMesh.visible = activeMode === "orbital";

      const elapsed = (performance.now() - startTime) * 0.001;

      if (activeMode === "chrome" && !reducedMotion) {
        const pos = chromeGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < pos.count; i++) {
          const bx = basePositions[i * 3];
          const by = basePositions[i * 3 + 1];
          const bz = basePositions[i * 3 + 2];
          const wave =
            Math.sin(bx * 2.05 + elapsed * 1.1) *
            Math.cos(by * 2.05 + elapsed * 0.9) *
            Math.sin(bz * 1.75 + elapsed * 0.8);
          const scale = 1 + wave * 0.14;
          pos.setXYZ(i, bx * scale, by * scale, bz * scale);
        }
        pos.needsUpdate = true;
        chromeGeo.computeVertexNormals();
      }

      smoothHeroScroll += (heroScroll - smoothHeroScroll) * 0.08;
      const isTablet = stageWidth >= 768 && stageWidth < 1024;
      const isDesktop = stageWidth >= 1024;

      const targetX = isDesktop ? 1.65 : isTablet ? 1.25 : 0;
      const targetY = isDesktop
        ? 0.05 + smoothHeroScroll * 0.45
        : isTablet
          ? 0.04 + smoothHeroScroll * 0.35
          : -0.82 + smoothHeroScroll * 0.2;
      const targetZ = -smoothHeroScroll * 1.1;
      const targetScale = isDesktop
        ? 1.0 - smoothHeroScroll * 0.16
        : isTablet
          ? 0.82 - smoothHeroScroll * 0.14
          : 0.54 - smoothHeroScroll * 0.08;

      stageGroup.position.x += (targetX - stageGroup.position.x) * 0.1;
      stageGroup.position.y += (targetY - stageGroup.position.y) * 0.1;
      stageGroup.position.z += (targetZ - stageGroup.position.z) * 0.1;
      stageGroup.scale.setScalar(
        stageGroup.scale.x + (targetScale - stageGroup.scale.x) * 0.1
      );
      stageGroup.rotation.y = smoothHeroScroll * 0.9;

      sculptureGroup.rotation.y += velY + (reducedMotion ? 0 : 0.0022);
      sculptureGroup.rotation.x += velX;
      velX *= 0.94;
      velY *= 0.94;

      camera.position.x += (pointerOffsetX - camera.position.x) * 0.04;
      camera.position.y += (-pointerOffsetY - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      if (!reducedMotion) {
        ringA.rotation.z += 0.0016;
        ringB.rotation.z -= 0.0012;
        pointCloud.rotation.y -= 0.0009;
        wireOuter.rotation.y += 0.0011;
      }

      renderer.render(scene, camera);

      const now = performance.now();
      if (now - lastTelemetrySent > 120) {
        lastTelemetrySent = now;
        const degX =
          (((sculptureGroup.rotation.x + stageGroup.rotation.x) * 180) / Math.PI) % 360;
        const degY =
          (((sculptureGroup.rotation.y + stageGroup.rotation.y) * 180) / Math.PI) % 360;
        window.dispatchEvent(
          new CustomEvent("tt:3d-telemetry", { detail: { rx: degX, ry: degY } })
        );
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", handleWindowPointerMove);
      window.removeEventListener("tt:3d-mode", handleModeEvent);
      window.removeEventListener("tt:3d-drag", handleDragEvent);

      chromeGeo.dispose();
      chromeMat.dispose();
      wireOuterGeo.dispose();
      wireOuterMat.dispose();
      wireCoreGeo.dispose();
      wireCoreMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      ringGeoA.dispose();
      ringGeoB.dispose();
      ringMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [webglSupported]);

  if (!webglSupported) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
