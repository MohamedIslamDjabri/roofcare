"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export type VoiceVisualState =
  | "idle"
  | "connecting"
  | "listening"
  | "processing"
  | "speaking"
  | "muted"
  | "error"
  | "ended";

interface VoiceWaveformProps {
  state: VoiceVisualState;
  audioLevel?: number;
  className?: string;
}

const BAR_WEIGHTS = [0.35, 0.58, 0.82, 0.52, 0.96, 0.72, 1.0, 0.68, 0.88, 0.48, 0.76, 0.4];

export default function VoiceWaveform({
  state,
  audioLevel = 0,
  className,
}: VoiceWaveformProps) {
  const clampedLevel = Math.max(0, Math.min(1, audioLevel));
  const isLiveAmplitude =
    (state === "listening" || state === "speaking") && clampedLevel > 0.015;
  const isPulseIdle = state === "connecting" || state === "processing";

  const barColorClass =
    state === "listening"
      ? "bg-brand-red"
      : state === "speaking"
      ? "bg-amber-accent"
      : state === "connecting" || state === "processing"
      ? "bg-white/80"
      : state === "error"
      ? "bg-[#FF6B6B]"
      : state === "muted"
      ? "bg-outline/60"
      : "bg-white/30";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex items-center justify-center gap-1.5 h-16 px-4",
        className
      )}
    >
      {BAR_WEIGHTS.map((weight, index) => {
        const restingHeight = state === "ended" ? 4 : 8;

        if (isLiveAmplitude) {
          const targetHeight = Math.max(
            restingHeight,
            Math.round(restingHeight + clampedLevel * 48 * weight)
          );
          return (
            <span
              key={index}
              style={{ height: `${targetHeight}px` }}
              className={cn(
                "w-1.5 rounded-full transition-[height,background-color] duration-75 ease-out",
                barColorClass
              )}
            />
          );
        }

        const isGentleActive = state === "listening" || state === "speaking";

        return (
          <motion.span
            key={index}
            className={cn(
              "w-1.5 rounded-full transition-colors duration-200",
              barColorClass
            )}
            initial={{ height: restingHeight }}
            animate={
              isPulseIdle
                ? {
                    height: [10, 22, 10],
                    opacity: [0.45, 0.95, 0.45],
                  }
                : isGentleActive
                ? {
                    height: [restingHeight, Math.round(restingHeight + 10 * weight), restingHeight],
                    opacity: 0.9,
                  }
                : { height: restingHeight, opacity: state === "ended" ? 0.35 : 0.7 }
            }
            transition={
              isPulseIdle || isGentleActive
                ? {
                    duration: isPulseIdle ? 1.0 : 1.3 + (index % 3) * 0.15,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut",
                    delay: index * 0.05,
                  }
                : { duration: 0.25 }
            }
          />
        );
      })}
    </div>
  );
}
