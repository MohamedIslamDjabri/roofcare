"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { PREMIUM_EASE } from "@/Components/MotionReveal";

interface HeroParallaxProps {
  children: React.ReactNode;
  background: React.ReactNode;
}

export function HeroParallaxFrame({ children, background }: HeroParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[540px] lg:min-h-[610px] flex items-center overflow-hidden"
    >
      <motion.div
        initial={{ scale: 1.08, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.25, ease: PREMIUM_EASE }}
        style={{ y, scale }}
        className="absolute inset-0 will-change-transform"
      >
        {background}
      </motion.div>
      {children}
    </div>
  );
}

interface HeroEntranceProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "right" | "none";
}

export function HeroEntrance({
  children,
  delay = 0,
  className,
  direction = "up",
}: HeroEntranceProps) {
  const initialX = direction === "right" ? 24 : 0;
  const initialY = direction === "up" ? 18 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: initialY }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        duration: 0.6,
        delay,
        ease: PREMIUM_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
