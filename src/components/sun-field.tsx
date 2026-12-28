"use client";

import { useEffect, useRef } from "react";
import { darwinNow, sunAltitude, sunTimes } from "@/lib/sun";

/**
 * The hero's particles. Each dot is a real sun position over Darwin: every arc is
 * a day of the year, the brighter arc is today, and the blue dot is the sun now.
 * Plain canvas rather than Three.js, because ~250 flat dots don't need a 3D engine.
 */
type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; r: number; alpha: number };

const DAYS = [172, 203, 233, 264, 294, 325, 355]; // June solstice to December solstice
const FIRST_HOUR = 5.6;
const LAST_HOUR = 19.6;

export function SunField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -9999, y: -9999 };
    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;

    const place = (hour: number, altitude: number) => ({
      x: ((hour - FIRST_HOUR) / (LAST_HOUR - FIRST_HOUR)) * width,
      y: height * (0.9 - (altitude / 90) * 0.8),
    });

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#f5f5f5";
      for (const dot of dots) {
        context.globalAlpha = dot.alpha;
        context.beginPath();
        context.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;

      const { dayOfYear, hour } = darwinNow();
      const altitude = sunAltitude(dayOfYear, hour);
      const up = altitude > 0;
      // After dark an open ring waits at the point where the sun will rise.
      const sun = up ? place(hour, altitude) : place(sunTimes(dayOfYear).sunrise, 0);
      context.beginPath();
      context.arc(sun.x, sun.y, 7, 0, Math.PI * 2);
      if (up) {
        context.fillStyle = "#3b82f6";
        context.fill();
      } else {
        context.strokeStyle = "#3b82f6";
        context.lineWidth = 2;
        context.stroke();
      }
    };

    const step = () => {
      frame = 0;
      let moving = false;
      for (const dot of dots) {
        const dx = dot.x - pointer.x;
        const dy = dot.y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        const push = distance < 110 ? (1 - distance / 110) * 1.6 : 0;
        dot.vx = (dot.vx + (dx / distance) * push + (dot.hx - dot.x) * 0.03) * 0.86;
        dot.vy = (dot.vy + (dy / distance) * push + (dot.hy - dot.y) * 0.03) * 0.86;
        dot.x += dot.vx;
        dot.y += dot.vy;
        if (Math.abs(dot.vx) + Math.abs(dot.vy) > 0.02) moving = true;
      }
      draw();
      // Stops completely once everything has settled, so an idle page costs nothing.
      if (moving && visible) frame = requestAnimationFrame(step);
    };
    const wake = () => {
      if (!frame && visible && !reduced.matches) frame = requestAnimationFrame(step);
    };

    const layout = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const today = darwinNow().dayOfYear;
      const interval = width < 500 ? 0.5 : 1 / 3;
      dots = [];
      for (const day of [...DAYS, today]) {
        for (let hour = FIRST_HOUR; hour <= LAST_HOUR; hour += day === today ? interval / 2 : interval) {
          const altitude = sunAltitude(day, hour);
          if (altitude < 0) continue;
          const { x, y } = place(hour, altitude);
          dots.push({ hx: x, hy: y, x, y, vx: 0, vy: 0, r: day === today ? 1.6 : 1.2, alpha: day === today ? 0.85 : 0.3 });
        }
      }
      draw();
    };

    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      wake();
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
      wake();
    };

    const resize = new ResizeObserver(layout);
    resize.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    seen.observe(canvas);
    const minute = window.setInterval(() => !frame && visible && draw(), 60_000);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(minute);
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
