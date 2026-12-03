"use client";

import { useEffect, useRef, useState } from "react";
import createGlobe from "cobe";
import GlobeFallback from "./GlobeFallback";

interface HubNode {
  name: string;
  code: string;
  lat: number;
  lng: number;
  isOrigin?: boolean;
}

const HUBS: HubNode[] = [
  { name: "India Hub", code: "IN", lat: 19.08, lng: 77.59, isOrigin: true },
  { name: "United States", code: "US", lat: 38.9, lng: -95.71 },
  { name: "United Kingdom", code: "UK", lat: 51.51, lng: -0.13 },
  { name: "UAE", code: "AE", lat: 25.2, lng: 55.27 },
  { name: "Australia", code: "AU", lat: -25.27, lng: 133.77 },
];

type Vec3 = [number, number, number];

function latLngToVec3(lat: number, lng: number): Vec3 {
  const latRad = (lat * Math.PI) / 180;
  const lngRad = (lng * Math.PI) / 180 - Math.PI;
  const cosLat = Math.cos(latRad);
  return [
    -cosLat * Math.cos(lngRad),
    Math.sin(latRad),
    cosLat * Math.sin(lngRad),
  ];
}

function projectToScreen(
  v: Vec3,
  phi: number,
  theta: number,
  width: number,
  height: number,
  altitude = 1
) {
  const cp = Math.cos(phi);
  const sp = Math.sin(phi);
  const ct = Math.cos(theta);
  const st = Math.sin(theta);

  const [mx, my, mz] = v;
  const lx = mx * cp + my * sp * st - mz * sp * ct;
  const ly = my * ct + mz * st;
  const lz = mx * sp - my * cp * st + mz * cp * ct;

  const radius = width * 0.4;
  return {
    x: width / 2 + lx * radius * altitude,
    y: height / 2 - ly * radius * altitude,
    z: lz,
  };
}

function slerp(a: Vec3, b: Vec3, t: number): Vec3 {
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  if (omega < 0.0001) return a;
  const sinOmega = Math.sin(omega);
  const w1 = Math.sin((1 - t) * omega) / sinOmega;
  const w2 = Math.sin(t * omega) / sinOmega;
  return [
    a[0] * w1 + b[0] * w2,
    a[1] * w1 + b[1] * w2,
    a[2] * w1 + b[2] * w2,
  ];
}

export default function InteractiveGlobe() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const webglCanvasRef = useRef<HTMLCanvasElement>(null);
  const arcCanvasRef = useRef<HTMLCanvasElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const phiRef = useRef(3.35);
  const thetaRef = useRef(0.24);
  const targetTiltRef = useRef({ x: 0, y: 0 });
  const currentTiltRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const canvas = webglCanvasRef.current;
    const arcCanvas = arcCanvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !arcCanvas || !wrapper) return;

    // Check WebGL availability cleanly before initializing cobe
    const testGl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    if (!testGl) {
      setWebglFailed(true);
      return;
    }

    const arcCtx = arcCanvas.getContext("2d");
    let size = wrapper.clientWidth || 440;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const syncArcSize = () => {
      size = wrapper.clientWidth || 440;
      arcCanvas.width = size * dpr;
      arcCanvas.height = size * dpr;
      arcCanvas.style.width = `${size}px`;
      arcCanvas.style.height = `${size}px`;
      if (arcCtx) {
        arcCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    syncArcSize();

    const originVec = latLngToVec3(HUBS[0].lat, HUBS[0].lng);
    const targetVecs = HUBS.slice(1).map((hub) => ({
      hub,
      vec: latLngToVec3(hub.lat, hub.lng),
    }));

    let pulsePhase = 0;
    let globe: ReturnType<typeof createGlobe> | null = null;

    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: size * dpr,
        height: size * dpr,
        phi: phiRef.current,
        theta: thetaRef.current,
        dark: 0.92,
        diffuse: 1.5,
        mapSamples: 16000,
        mapBrightness: 7.5,
        mapBaseBrightness: 0.08,
        baseColor: [0.043, 0.31, 0.847], // Royal blue #0B4FD8
        markerColor: [0.0, 0.72, 1.0], // Sky blue glow
        glowColor: [0.0, 0.659, 1.0], // #00A8FF
        opacity: 0.96,
        markers: HUBS.map((h) => ({
          location: [h.lat, h.lng],
          size: h.isOrigin ? 0.095 : 0.065,
          color: h.isOrigin ? [0.65, 0.93, 1.0] : [0.0, 0.78, 1.0],
        })),
        onRender: (state) => {
          if (!reducedMotion) {
            phiRef.current += 0.0032;
            pulsePhase = (pulsePhase + 0.0065) % 1;
          }

          // Smooth desktop mouse tilt interpolation
          currentTiltRef.current.x +=
            (targetTiltRef.current.x - currentTiltRef.current.x) * 0.06;
          currentTiltRef.current.y +=
            (targetTiltRef.current.y - currentTiltRef.current.y) * 0.06;

          const activePhi = phiRef.current + currentTiltRef.current.x;
          const activeTheta = thetaRef.current + currentTiltRef.current.y;

          state.phi = activePhi;
          state.theta = activeTheta;
          state.width = size * dpr;
          state.height = size * dpr;

          // Draw synchronized 3D great-circle arcs & hub labels on overlay canvas
          if (arcCtx) {
            arcCtx.clearRect(0, 0, size, size);

            targetVecs.forEach(({ hub, vec }, idx) => {
              const steps = 36;
              const pts: { x: number; y: number; z: number }[] = [];
              for (let i = 0; i <= steps; i++) {
                const t = i / steps;
                const p = slerp(originVec, vec, t);
                const arch = 1 + Math.sin(Math.PI * t) * 0.16;
                pts.push(
                  projectToScreen(p, activePhi, activeTheta, size, size, arch)
                );
              }

              // Draw visible arc segments
              arcCtx.beginPath();
              let started = false;
              for (let i = 0; i < pts.length; i++) {
                const pt = pts[i];
                if (pt.z > -0.12) {
                  if (!started) {
                    arcCtx.moveTo(pt.x, pt.y);
                    started = true;
                  } else {
                    arcCtx.lineTo(pt.x, pt.y);
                  }
                } else {
                  started = false;
                }
              }
              arcCtx.strokeStyle = "rgba(0, 168, 255, 0.45)";
              arcCtx.lineWidth = 1.6;
              arcCtx.stroke();

              // Animated traveling light pulse along the arc
              const travelT = (pulsePhase + idx * 0.23) % 1;
              const travelVec = slerp(originVec, vec, travelT);
              const travelArch = 1 + Math.sin(Math.PI * travelT) * 0.16;
              const travelPt = projectToScreen(
                travelVec,
                activePhi,
                activeTheta,
                size,
                size,
                travelArch
              );

              if (travelPt.z > 0) {
                const grad = arcCtx.createRadialGradient(
                  travelPt.x,
                  travelPt.y,
                  0,
                  travelPt.x,
                  travelPt.y,
                  9
                );
                grad.addColorStop(0, "rgba(255, 255, 255, 0.98)");
                grad.addColorStop(0.45, "rgba(0, 168, 255, 0.85)");
                grad.addColorStop(1, "rgba(0, 168, 255, 0)");
                arcCtx.beginPath();
                arcCtx.arc(travelPt.x, travelPt.y, 9, 0, Math.PI * 2);
                arcCtx.fillStyle = grad;
                arcCtx.fill();
              }

              // Subtle destination label when facing viewer
              const endPt = projectToScreen(
                vec,
                activePhi,
                activeTheta,
                size,
                size,
                1.02
              );
              if (endPt.z > 0.22) {
                arcCtx.font = "600 10px Inter, system-ui, sans-serif";
                arcCtx.fillStyle = "rgba(234, 244, 255, 0.88)";
                arcCtx.fillText(hub.code, endPt.x + 8, endPt.y + 3);
              }
            });

            // Origin India hub subtle halo & label
            const originPt = projectToScreen(
              originVec,
              activePhi,
              activeTheta,
              size,
              size,
              1.02
            );
            if (originPt.z > 0.15) {
              arcCtx.beginPath();
              arcCtx.arc(originPt.x, originPt.y, 8, 0, Math.PI * 2);
              arcCtx.strokeStyle = "rgba(127, 227, 255, 0.7)";
              arcCtx.lineWidth = 1.4;
              arcCtx.stroke();

              arcCtx.font = "700 10px Inter, system-ui, sans-serif";
              arcCtx.fillStyle = "#FFFFFF";
              arcCtx.fillText("IN", originPt.x + 10, originPt.y + 3);
            }
          }
        },
      });
    } catch {
      setWebglFailed(true);
    }

    const onResize = () => syncArcSize();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      globe?.destroy();
    };
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    if (window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetTiltRef.current = {
      x: nx * 0.32,
      y: -ny * 0.24,
    };
  };

  const handlePointerLeave = () => {
    targetTiltRef.current = { x: 0, y: 0 };
  };

  if (webglFailed) {
    return <GlobeFallback />;
  }

  return (
    <div
      ref={wrapperRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex aspect-square w-full max-w-[290px] select-none items-center justify-center sm:max-w-[360px] lg:max-w-[490px]"
      role="img"
      aria-label="Interactive 3D global connectivity globe linking India with the US, UK, Australia, and UAE"
    >
      {/* Soft Royal & Sky Blue Aura Behind the Globe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(0,168,255,0.36) 0%, rgba(11,79,216,0.24) 50%, rgba(5,14,46,0) 76%)",
        }}
      />

      {/* Two Thin Glowing Orbit Rings Inspired by Logo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 500 500"
        className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)]"
        fill="none"
      >
        <defs>
          <linearGradient id="ringA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00A8FF" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0B4FD8" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="ringB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#66CCFF" stopOpacity="0.75" />
            <stop offset="55%" stopColor="#00A8FF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        <g transform="rotate(-17 250 250)">
          <ellipse
            cx="250"
            cy="250"
            rx="232"
            ry="72"
            stroke="url(#ringA)"
            strokeWidth="1.6"
          />
          {!reducedMotion && (
            <circle r="4.5" fill="#FFFFFF">
              <animateMotion
                dur="11s"
                repeatCount="indefinite"
                path="M 18 250 A 232 72 0 1 1 482 250 A 232 72 0 1 1 18 250"
              />
            </circle>
          )}
        </g>

        <g transform="rotate(22 250 250)">
          <ellipse
            cx="250"
            cy="250"
            rx="218"
            ry="62"
            stroke="url(#ringB)"
            strokeWidth="1.4"
            strokeOpacity="0.8"
          />
          {!reducedMotion && (
            <circle r="3.8" fill="#00A8FF">
              <animateMotion
                dur="14s"
                repeatCount="indefinite"
                path="M 468 250 A 218 62 0 1 0 32 250 A 218 62 0 1 0 468 250"
              />
            </circle>
          )}
        </g>
      </svg>

      {/* cobe WebGL 3D Globe */}
      <canvas
        ref={webglCanvasRef}
        className="relative z-10 h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Synchronized Great-Circle Arcs Overlay */}
      <canvas
        ref={arcCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />
    </div>
  );
}
