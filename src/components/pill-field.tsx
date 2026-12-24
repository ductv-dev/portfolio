"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

// Direction of the slanted stroke in the logo: (17, -34) normalised.
const DIR_X = 0.447;
const DIR_Y = -0.894;
const GAP_X = 38;
const GAP_Y = 58;
const WIDTH = 11;
const MAX_LENGTH = 34;
const POINTER_RADIUS = 190;
const RIPPLE_SPEED = 620;
const RIPPLE_LIFE = 2.2;

interface Ripple {
  x: number;
  y: number;
  start: number;
}

/**
 * A field of the logo's slanted pills. A slow wave runs through it, the pills
 * near the pointer stretch and light up, and a click sends out a ripple.
 * It only animates while on screen, and is a still image with reduced motion.
 */
export function PillField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999, strength: 0, target: 0 };
    let ripples: Ripple[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;
    let base = "";
    let lit = "";

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement);
      base = `hsl(${styles.getPropertyValue("--pill")})`;
      lit = `hsl(${styles.getPropertyValue("--pill-lit")})`;
    };

    const draw = (now: number) => {
      const t = now / 1000;
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineWidth = WIDTH;
      pointer.strength += (pointer.target - pointer.strength) * 0.08;
      ripples = ripples.filter((r) => t - r.start < RIPPLE_LIFE);

      const rows = Math.ceil(height / GAP_Y) + 1;
      const cols = Math.ceil(width / GAP_X) + 2;
      for (let row = 0; row < rows; row++) {
        for (let col = -1; col < cols; col++) {
          const x = col * GAP_X + (row % 2) * (GAP_X / 2);
          const y = row * GAP_Y;
          const wave =
            Math.sin(x * 0.0065 + y * 0.004 - t * 0.7) *
            Math.sin(x * 0.0021 - y * 0.0085 + t * 0.35);
          let energy = Math.max(0, wave) * 0.8;

          const d2 = (x - pointer.x) ** 2 + (y - pointer.y) ** 2;
          let glow = Math.exp(-d2 / (POINTER_RADIUS * POINTER_RADIUS * 0.5)) * pointer.strength;

          for (const r of ripples) {
            const age = t - r.start;
            const offset = Math.hypot(x - r.x, y - r.y) - age * RIPPLE_SPEED;
            glow += Math.exp(-(offset * offset) / 4200) * (1 - age / RIPPLE_LIFE);
          }

          glow = Math.min(1, glow);
          energy = Math.min(1, energy + glow);
          const half = (energy * MAX_LENGTH) / 2;
          ctx.globalAlpha = 0.1 + energy * 0.7;
          ctx.strokeStyle = glow > 0.45 ? lit : base;
          ctx.beginPath();
          ctx.moveTo(x - DIR_X * half, y - DIR_Y * half);
          // The extra 0.01 keeps zero-length pills visible as dots
          ctx.lineTo(x + DIR_X * half + 0.01, y + DIR_Y * half);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      if (reduceMotion) draw(3000);
      else if (visible) frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      update();
    };

    const locate = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      return { x, y, inside: x >= 0 && y >= 0 && x <= rect.width && y <= rect.height };
    };

    const onMove = (e: PointerEvent) => {
      if (!visible || e.pointerType !== "mouse") return;
      const { x, y, inside } = locate(e);
      pointer.target = inside ? 1 : 0;
      if (inside) {
        pointer.x = x;
        pointer.y = y;
      }
    };

    const onDown = (e: PointerEvent) => {
      const { x, y, inside } = locate(e);
      if (visible && inside) {
        ripples = [...ripples.slice(-3), { x, y, start: performance.now() / 1000 }];
      }
    };

    readColors();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    viewObserver.observe(canvas);
    const themeObserver = new MutationObserver(() => {
      readColors();
      update();
    });
    themeObserver.observe(document.documentElement, { attributeFilter: ["class"] });
    if (!reduceMotion) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
    }

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    />
  );
}
