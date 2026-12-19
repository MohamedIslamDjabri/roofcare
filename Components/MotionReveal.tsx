"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/utils";

export const PREMIUM_EASE = [0.22, 1, 0.36, 1] as const;
export const SNAPPY_EASE = [0.2, 0.9, 0.25, 1] as const;

type RevealDirection = "up" | "down" | "left" | "right" | "none";

interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: RevealDirection;
  distance?: number;
  scale?: number;
}

function getOffset(direction: RevealDirection, distance: number) {
  switch (direction) {
    case "up":
      return { x: 0, y: distance };
    case "down":
      return { x: 0, y: -distance };
    case "left":
      return { x: distance, y: 0 };
    case "right":
      return { x: -distance, y: 0 };
    case "none":
      return { x: 0, y: 0 };
  }
}

export default function MotionReveal({
  children,
  className,
  delay = 0,
  duration = 0.58,
  direction = "up",
  distance = 22,
  scale = 1,
}: MotionRevealProps) {
  const offset = getOffset(direction, distance);

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration,
        delay,
        ease: PREMIUM_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MotionStaggerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  initialDelay?: number;
}

export function MotionStagger({
  children,
  className,
  staggerDelay = 0.08,
  initialDelay = 0.04,
}: MotionStaggerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: initialDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MotionItemProps {
  children: React.ReactNode;
  className?: string;
  direction?: RevealDirection;
  distance?: number;
  scale?: number;
}

export function MotionItem({
  children,
  className,
  direction = "up",
  distance = 20,
  scale = 0.98,
}: MotionItemProps) {
  const offset = getOffset(direction, distance);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, x: offset.x, y: offset.y, scale },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.52,
            ease: PREMIUM_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedAccentLineProps {
  className?: string;
  origin?: "left" | "center" | "right";
  delay?: number;
  immediate?: boolean;
}

export function AnimatedAccentLine({
  className,
  origin = "left",
  delay = 0.08,
  immediate = false,
}: AnimatedAccentLineProps) {
  const originClass =
    origin === "right"
      ? "origin-right"
      : origin === "center"
      ? "origin-center"
      : "origin-left";

  if (immediate) {
    return (
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.65, delay, ease: PREMIUM_EASE }}
        className={cn(originClass, "will-change-transform", className)}
      />
    );
  }

  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.6, delay, ease: PREMIUM_EASE }}
      className={cn(originClass, "will-change-transform", className)}
    />
  );
}

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ImageReveal({
  children,
  className,
  delay = 0.05,
}: ImageRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, clipPath: "inset(0% 0% 10% 0% round 8px)" }}
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 8px)" }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.72, delay, ease: PREMIUM_EASE }}
      className={className}
    >
      <motion.div
        initial={{ scale: 1.07 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.95, delay, ease: PREMIUM_EASE }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

interface AnimatedCounterProps {
  value: string;
  className?: string;
  duration?: number;
}

/**
 * Counts up numeric prefixes/values such as "30+", "80+", "5.0", or "5+ yrs"
 * when scrolled into view while preserving non-numeric strings as-is.
 */
export function AnimatedCounter({
  value,
  className,
  duration = 1.25,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const shouldReduceMotion = useReducedMotion();

  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const hasNumber = Boolean(match);
  const numericTarget = match ? parseFloat(match[1]) : 0;
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;
  const suffix = match ? match[2] : "";

  useEffect(() => {
    const node = ref.current;
    if (!node || !hasNumber || !inView) return;

    if (shouldReduceMotion) {
      node.textContent = value;
      return;
    }

    const controls = animate(0, numericTarget, {
      duration,
      ease: PREMIUM_EASE,
      onUpdate(latest) {
        node.textContent = `${latest.toFixed(decimals)}${suffix}`;
      },
      onComplete() {
        node.textContent = value;
      },
    });

    return () => controls.stop();
  }, [inView, shouldReduceMotion, hasNumber, numericTarget, decimals, suffix, value, duration]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
