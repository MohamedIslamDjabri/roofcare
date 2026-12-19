"use client";

import { motion } from "motion/react";

export const PREMIUM_EASE = [0.22, 1, 0.36, 1] as const;

type RevealDirection = "up" | "down" | "left" | "right" | "none";

interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: RevealDirection;
  distance?: number;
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
  duration = 0.55,
  direction = "up",
  distance = 20,
}: MotionRevealProps) {
  const offset = getOffset(direction, distance);

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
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
}

export function MotionItem({
  children,
  className,
  direction = "up",
  distance = 20,
}: MotionItemProps) {
  const offset = getOffset(direction, distance);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, x: offset.x, y: offset.y },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: {
            duration: 0.5,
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
