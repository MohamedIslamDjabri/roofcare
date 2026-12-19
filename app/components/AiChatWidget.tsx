"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  Calendar,
  ClipboardCheck,
  Headphones,
  MessageSquareText,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import BookingSummaryPanel from "@/Components/BookingSummaryPanel";
import { siteData } from "@/Constants/data";
import {
  BOOKING_FIELD_KEYS,
  countCapturedFields,
  createEmptyBooking,
} from "@/lib/booking";
import { cn } from "@/lib/utils";
import type {
  BookingConfirmation,
  BookingDetails,
} from "@/types";

interface ChatEntry {
  id: string;
  role: "assistant" | "user";
  text: string;
  timestamp: string;
}

interface AiChatWidgetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenVoice: () => void;
}

function nowTimeLabel(): string {
  return new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function createInitialMessages(): ChatEntry[] {
  return [
    {
      id: "welcome-1",
      role: "assistant",
      text: siteData.aiAssistant.chat.welcomeMessage,
      timestamp: nowTimeLabel(),
    },
  ];
}

export default function AiChatWidget({
  open,
  onOpenChange,
  onOpenVoice,
}: AiChatWidgetProps) {
  const [messages, setMessages] = useState<ChatEntry[]>(() =>
    createInitialMessages()
  );
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [bookingDetails, setBookingDetails] = useState<BookingDetails>(() =>
    createEmptyBooking()
  );
  const [showSummary, setShowSummary] = useState(false);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const msgCounterRef = useRef(2);
  const abortRef = useRef<AbortController | null>(null);

  const chatCfg = siteData.aiAssistant.chat;
  const totalFields = BOOKING_FIELD_KEYS.length;
  const capturedCount = countCapturedFields(bookingDetails);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending, showSummary, confirmation, errorMsg]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 150);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.clearTimeout(focusTimer);
    };
  }, [open, onOpenChange]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const appendMessage = (role: "assistant" | "user", text: string): ChatEntry => {
    const entry: ChatEntry = {
      id: `msg-${msgCounterRef.current++}`,
      role,
      text,
      timestamp: nowTimeLabel(),
    };
    setMessages((prev) => [...prev, entry]);
    return entry;
  };

  const sendMessageToGemini = async (
    textToSend: string,
    baseHistory?: ChatEntry[]
  ) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isSending) return;

    setErrorMsg(null);
    setLastFailedPrompt(null);
    setInput("");

    let historyForRequest: ChatEntry[];
    if (baseHistory) {
      historyForRequest = baseHistory;
    } else {
      const userEntry = appendMessage("user", trimmed);
      historyForRequest = [...messages, userEntry];
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setIsSending(true);
    try {
      const response = await fetch("/api/assistant/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: historyForRequest
            .filter((m) => m.id !== "welcome-1")
            .map((m) => ({ role: m.role, text: m.text })),
          currentDetails: bookingDetails,
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        details?: BookingDetails;
        readyForConfirmation?: boolean;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        setErrorMsg(data.error ?? chatCfg.errorFallback);
        setLastFailedPrompt(trimmed);
        return;
      }

      if (data.details) {
        setBookingDetails(data.details);
      }

      appendMessage("assistant", data.reply);

      if (data.readyForConfirmation) {
        setShowSummary(true);
      }
    } catch (error) {
      if ((error as Error)?.name === "AbortError") return;
      setErrorMsg(chatCfg.errorFallback);
      setLastFailedPrompt(trimmed);
    } finally {
      setIsSending(false);
    }
  };

  const handleRetry = () => {
    if (!lastFailedPrompt || isSending) return;
    void sendMessageToGemini(lastFailedPrompt, messages);
  };

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void sendMessageToGemini(input);
  };

  const handleResetChat = () => {
    abortRef.current?.abort();
    setIsSending(false);
    setErrorMsg(null);
    setLastFailedPrompt(null);
    setBookingDetails(createEmptyBooking());
    setShowSummary(false);
    setConfirmation(null);
    setInput("");
    setMessages(createInitialMessages());
  };

  const handleStartNewRequest = () => {
    handleResetChat();
  };

  const progressText = chatCfg.progressLabelTemplate
    .replace("{captured}", String(capturedCount))
    .replace("{total}", String(totalFields));

  return (
    <>
      {/* Floating Chat Launcher */}
      <AnimatePresence>
        {!open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40"
          >
            <button
              type="button"
              onClick={() => onOpenChange(true)}
              aria-label={chatCfg.launcherAriaLabel}
              className="group flex items-center gap-2.5 rounded-full bg-brand-red hover:bg-primary text-white pl-4 pr-5 py-3 shadow-[0_10px_28px_rgba(24,28,32,0.28)] border border-white/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(24,28,32,0.34)] active:translate-y-0 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red cursor-pointer"
            >
              <span
                className="relative flex h-2.5 w-2.5 shrink-0 rounded-full bg-amber-accent ring-2 ring-amber-300/40"
                aria-hidden="true"
              />
              <MessageSquareText
                className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-105"
                aria-hidden="true"
              />
              <span className="font-headline font-bold text-xs sm:text-sm whitespace-nowrap">
                {chatCfg.launcherLabel}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Drawer / Window */}
      <AnimatePresence>
        {open && (
          <motion.aside
            role="dialog"
            aria-modal="false"
            aria-label={chatCfg.headerTitle}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-1.5rem)] sm:w-[430px] h-[min(670px,calc(100dvh-2rem))] rounded-xl border border-outline-variant bg-surface-container-lowest shadow-[0_24px_64px_rgba(24,28,32,0.32)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-brand-charcoal text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0 border-b border-white/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-full bg-brand-red flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-headline font-bold text-sm truncate">
                      {chatCfg.headerTitle}
                    </h2>
                    <span className="rounded bg-white/15 border border-white/25 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shrink-0">
                      {siteData.aiAssistant.badgeLabel}
                    </span>
                  </div>
                  <p className="text-[11px] text-inverse-on-surface/80 truncate">
                    {chatCfg.headerSubtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={onOpenVoice}
                  title={chatCfg.switchToVoiceLabel}
                  className="inline-flex items-center gap-1 rounded-md bg-white/10 hover:bg-brand-red px-2 py-1.5 text-[11px] font-semibold text-white transition-colors cursor-pointer"
                >
                  <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    {chatCfg.switchToVoiceLabel}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleResetChat}
                  aria-label={chatCfg.resetChatLabel}
                  title={chatCfg.resetChatLabel}
                  className="p-1.5 rounded-md text-inverse-on-surface/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label={chatCfg.closeAriaLabel}
                  className="p-1.5 rounded-md text-inverse-on-surface/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Subtle Pending-Confirmation Notice */}
            <div className="bg-surface-container-low border-b border-outline-variant/70 px-3.5 py-1.5 text-[10px] leading-snug text-on-surface-variant font-medium shrink-0">
              {siteData.aiAssistant.noticeText}
            </div>

            {/* Live Captured Booking Progress Strip */}
            {capturedCount > 0 && !confirmation && (
              <div className="bg-surface-container-lowest border-b border-outline-variant/70 px-3.5 py-2 shrink-0 space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-semibold text-on-surface">
                    {progressText}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSummary((prev) => !prev)}
                    className="inline-flex items-center gap-1 text-primary hover:text-brand-red font-bold cursor-pointer"
                  >
                    <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {showSummary
                        ? chatCfg.headerTitle
                        : chatCfg.reviewDetailsLabel}
                    </span>
                  </button>
                </div>
                <div className="h-1.5 w-full rounded-full bg-outline-variant/40 overflow-hidden">
                  <div
                    className="h-full bg-brand-red transition-all duration-300"
                    style={{
                      width: `${Math.round((capturedCount / totalFields) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Message Feed */}
            <div className="flex-1 overflow-y-auto px-3.5 py-3.5 space-y-3 bg-surface">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "flex flex-col max-w-[90%]",
                    msg.role === "user"
                      ? "ml-auto items-end origin-bottom-right"
                      : "mr-auto items-start origin-bottom-left"
                  )}
                >
                  <div
                    className={cn(
                      "rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line shadow-xs",
                      msg.role === "user"
                        ? "bg-brand-red text-white rounded-br-sm"
                        : "bg-surface-container-lowest border border-outline-variant/80 text-on-surface rounded-bl-sm"
                    )}
                  >
                    {msg.text}
                  </div>
                  <span className="mt-1 px-1 text-[10px] text-on-surface-variant tabular-nums">
                    {msg.timestamp}
                  </span>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isSending && (
                <div className="mr-auto flex items-center gap-2 rounded-xl rounded-bl-sm border border-outline-variant/80 bg-surface-container-lowest px-3.5 py-2 text-xs text-on-surface-variant">
                  <span className="flex items-center gap-1" aria-hidden="true">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-bounce [animation-delay:0.12s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-bounce [animation-delay:0.24s]" />
                  </span>
                  <span>{chatCfg.typingLabel}</span>
                </div>
              )}

              {/* Honest Error Alert */}
              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-lg border border-error/40 bg-red-50 px-3 py-2.5 text-xs text-error space-y-2"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-0.5">
                      <p className="font-bold">{chatCfg.errorTitle}</p>
                      <p className="leading-snug">{errorMsg}</p>
                    </div>
                  </div>
                  {lastFailedPrompt && (
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="inline-flex items-center gap-1.5 rounded-md border border-error/40 bg-white hover:bg-red-100 px-2.5 py-1 text-[11px] font-semibold text-error transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" aria-hidden="true" />
                      <span>{chatCfg.retryLabel}</span>
                    </button>
                  )}
                </div>
              )}

              {/* Shared Booking Summary + Edit + Real Resend Submission */}
              {showSummary && (
                <div className="pt-1">
                  <BookingSummaryPanel
                    details={bookingDetails}
                    confirmation={confirmation}
                    channel="chat"
                    onSaveDetails={setBookingDetails}
                    onConfirmed={setConfirmation}
                    onStartNew={handleStartNewRequest}
                    onClose={() => onOpenChange(false)}
                    compact
                  />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Starter Prompt Chips (sent to Gemini live) */}
            {messages.length <= 2 && !showSummary && !confirmation && (
              <div className="border-t border-outline-variant/60 bg-surface-container-low px-3 py-2 shrink-0">
                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:thin]">
                  <button
                    type="button"
                    disabled={isSending}
                    onClick={() => void sendMessageToGemini(chatCfg.bookActionPrompt)}
                    className="shrink-0 inline-flex items-center gap-1 rounded-md bg-brand-red hover:bg-primary disabled:opacity-50 text-white px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    <Calendar className="w-3 h-3" aria-hidden="true" />
                    <span>{chatCfg.bookActionLabel}</span>
                  </button>
                  {chatCfg.starterPrompts.map((starter) => (
                    <button
                      key={starter.id}
                      type="button"
                      disabled={isSending}
                      onClick={() => void sendMessageToGemini(starter.prompt)}
                      className="shrink-0 rounded-md border border-outline-variant bg-white hover:border-brand-red hover:text-primary disabled:opacity-50 px-2.5 py-1 text-[11px] font-semibold text-on-surface transition-colors cursor-pointer"
                    >
                      {starter.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Composer */}
            <form
              onSubmit={handleFormSubmit}
              className="border-t border-outline-variant bg-surface-container-lowest px-3 py-2.5 flex items-center gap-2 shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={chatCfg.inputPlaceholder}
                disabled={isSending}
                className="flex-1 rounded-md border border-outline-variant bg-surface px-3 py-2 text-xs sm:text-[13px] text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-brand-red/25 focus:border-brand-red disabled:opacity-60"
              />
              <button
                type="submit"
                aria-label={chatCfg.sendAriaLabel}
                disabled={!input.trim() || isSending}
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-brand-red hover:bg-primary disabled:opacity-45 disabled:cursor-not-allowed text-white transition-colors shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
