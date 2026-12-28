"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect } from "react";
import portrait from "@/assets/portrait-cutout.webp";
import { SunField } from "./sun-field";

const spring = { stiffness: 60, damping: 20, mass: 0.8 };

/** Three layers at different depths: soft studio light, sun paths, portrait. */
export function Portrait() {
  const reduced = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, spring);
  const y = useSpring(py, spring);
  const nearX = useTransform(x, (v) => v * -12);
  const nearY = useTransform(y, (v) => v * -6);
  const farX = useTransform(x, (v) => v * 10);
  const farY = useTransform(y, (v) => v * 6);

  useEffect(() => {
    if (reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (event: PointerEvent) => {
      px.set((event.clientX / window.innerWidth) * 2 - 1);
      py.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [px, py, reduced]);

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[60svh] max-lg:overflow-hidden sm:h-[68svh] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-full lg:w-[62%]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_52%_48%,#2b2826_0%,#161413_55%,#0a0a0a_100%)]" />
      <motion.div style={{ x: farX, y: farY }} className="absolute inset-0">
        <SunField className="intro-fade size-full" />
      </motion.div>
      <motion.div style={{ x: nearX, y: nearY }} className="absolute inset-x-0 bottom-0 top-[72px] flex justify-center max-lg:mask-[linear-gradient(to_top,transparent_12%,black_62%)] lg:-bottom-3 lg:top-[10%]">
        <Image
          src={portrait}
          alt="Darpan Bhattarai smiling, wearing sunglasses, a black blazer and an open-collared white shirt"
          preload
          fetchPriority="high"
          quality={85}
          sizes="(min-width: 1024px) 60vw, 90vw"
          className="intro-fade h-[118%] w-auto max-w-none object-contain object-top lg:h-full"
        />
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 hidden h-1/5 bg-linear-to-t from-ink to-transparent lg:block" />
    </div>
  );
}
