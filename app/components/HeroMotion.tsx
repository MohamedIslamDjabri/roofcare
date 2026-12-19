"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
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

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const bgY = useTransform(smoothProgress, [0, 1], ["0%", "16%"]);
  const bgScale = useTransform(smoothProgress, [0, 1], [1.01, 1.09]);
  const contentY = useTransform(smoothProgress, [0, 1], ["0%", "8%"]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.2]);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[540px] lg:min-h-[610px] flex items-center overflow-hidden"
    >
      <motion.div
        initial={{ scale: 1.09, opacity: 0.8 }}
        animate={{ scale: 1.01, opacity: 1 }}
        transition={{ duration: 1.35, ease: PREMIUM_EASE }}
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        {background}
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface HeroHeadlineRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function HeroHeadlineReveal({
  children,
  delay = 0.14,
  className,
}: HeroHeadlineRevealProps) {
  return (
    <div className="overflow-hidden pb-1">
      <motion.div
        initial={{ y: "105%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.72, delay, ease: PREMIUM_EASE }}
        className={className}
      >
        {children}
      </motion.div>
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
  const initialX = direction === "right" ? 28 : 0;
  const initialY = direction === "up" ? 20 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: initialY }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        duration: 0.62,
        delay,
        ease: PREMIUM_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
