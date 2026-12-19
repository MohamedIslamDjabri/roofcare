"use client";

import { Mic } from "lucide-react";
import { siteData } from "@/Constants/data";
import { cn } from "@/lib/utils";

interface AiVoiceTriggerButtonProps {
  variant?: "hero" | "banner" | "inline";
  className?: string;
}

export default function AiVoiceTriggerButton({
  variant = "hero",
  className,
}: AiVoiceTriggerButtonProps) {
  const cfg = siteData.aiAssistant.voiceTriggerButton;

  const handleOpenVoice = () => {
    window.dispatchEvent(new CustomEvent("roofcare:open-voice"));
  };

  return (
    <button
      type="button"
      onClick={handleOpenVoice}
      aria-label={cfg.ariaLabel}
      className={cn(
        "group inline-flex items-center justify-center gap-2.5 rounded-md font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer whitespace-nowrap",
        variant === "hero" &&
          "bg-amber-accent hover:bg-amber-400 text-brand-charcoal border border-amber-200/80 text-sm sm:text-[15px] px-5 py-3.5 shadow-md focus-visible:outline-white",
        variant === "banner" &&
          "bg-brand-charcoal hover:bg-secondary text-white border border-white/40 text-sm px-5 py-3.5 shadow-sm focus-visible:outline-white",
        variant === "inline" &&
          "bg-brand-red hover:bg-primary text-white text-sm px-5 py-3 shadow-sm focus-visible:outline-brand-red",
        className
      )}
    >
      <span
        className={cn(
          "relative flex items-center justify-center w-6 h-6 rounded-full shrink-0 transition-transform duration-200 group-hover:scale-110",
          variant === "hero" ? "bg-brand-charcoal/15" : "bg-white/20"
        )}
        aria-hidden="true"
      >
        <Mic className="w-3.5 h-3.5" />
      </span>
      <span className="flex flex-col items-start text-left leading-tight">
        <span>{cfg.label}</span>
        {variant === "hero" && (
          <span className="text-[10px] font-bold opacity-80 tracking-wide">
            {cfg.sublabel}
          </span>
        )}
      </span>
    </button>
  );
}
