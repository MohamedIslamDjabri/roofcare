"use client";

import { MessageSquareText } from "lucide-react";
import { cn } from "@/lib/utils";

interface OpenChatButtonProps {
  label: string;
  className?: string;
}

export default function OpenChatButton({
  label,
  className,
}: OpenChatButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("roofcare:open-chat"))}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-md border border-outline-variant bg-surface-container-lowest hover:border-brand-red hover:text-primary text-on-surface text-sm font-semibold px-5 py-3 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] cursor-pointer",
        className
      )}
    >
      <MessageSquareText
        className="w-4 h-4 text-brand-red transition-transform duration-200 group-hover:scale-110"
        aria-hidden="true"
      />
      <span>{label}</span>
    </button>
  );
}
