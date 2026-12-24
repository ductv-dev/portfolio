"use client";

import { cn } from "@/lib/utils";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

const SPRING = { stiffness: 200, damping: 22 };

/** Card with a highlight that follows the mouse and, optionally, a slight 3D tilt. */
export function SpotlightCard({
  children,
  className,
  tilt = 0,
}: {
  children: React.ReactNode;
  className?: string;
  tilt?: number;
}) {
  const reduceMotion = useReducedMotion();
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const rotateX = useSpring(targetX, SPRING);
  const rotateY = useSpring(targetY, SPRING);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mx", `${x}px`);
    e.currentTarget.style.setProperty("--my", `${y}px`);
    if (tilt && !reduceMotion) {
      targetX.set((0.5 - y / rect.height) * tilt);
      targetY.set((x / rect.width - 0.5) * tilt);
    }
  };

  return (
    <motion.article
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        targetX.set(0);
        targetY.set(0);
      }}
      style={tilt ? { rotateX, rotateY, transformPerspective: 1200 } : undefined}
      className={cn(
        "spotlight group relative h-full overflow-hidden border bg-card transition-colors duration-300 hover:border-primary/60",
        className,
      )}
    >
      {children}
    </motion.article>
  );
}
