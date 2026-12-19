"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GoogleGenAI, type LiveServerMessage, type Session } from "@google/genai";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  MessageSquareText,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import BookingSummaryPanel from "@/Components/BookingSummaryPanel";
import { siteData } from "@/Constants/data";
import {
  BOOKING_FIELD_KEYS,
  countCapturedFields,
  createEmptyBooking,
  isBookingComplete,
  mergeBookingUpdates,
} from "@/lib/booking";
import {
  buildVoiceLiveConfig,
  UPDATE_BOOKING_TOOL_NAME,
} from "@/lib/live-config";
import { cn } from "@/lib/utils";
import type {
  BookingConfirmation,
  BookingDetails,
} from "@/types";
import VoiceWaveform, { type VoiceVisualState } from "./VoiceWaveform";

interface TranscriptEntry {
  id: string;
  speaker: "assistant" | "caller";
  text: string;
  timestamp: string;
}

type ConnectionState = "disconnected" | "connecting" | "connected" | "ended" | "error";

interface AiVoiceAssistantProps {
  open: boolean;
  onClose: () => void;
  onSwitchToChat?: () => void;
}

function formatCallDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function nowTimeLabel(): string {
  return new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function float32ToPcm16Base64(float32: Float32Array): string {
  const pcm16 = new Int16Array(float32.length);
  for (let i = 0; i < float32.length; i += 1) {
    const clamped = Math.max(-1, Math.min(1, float32[i]));
    pcm16[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
  }
  const bytes = new Uint8Array(pcm16.buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64Pcm16ToFloat32(base64: string): Float32Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const int16 = new Int16Array(bytes.buffer, bytes.byteOffset, Math.floor(bytes.byteLength / 2));
  const float32 = new Float32Array(int16.length);
  for (let i = 0; i < int16.length; i += 1) {
    float32[i] = int16[i] / 0x8000;
  }
  return float32;
}

function computeRms(samples: Float32Array): number {
  if (samples.length === 0) return 0;
  let sum = 0;
  for (let i = 0; i < samples.length; i += 1) {
    sum += samples[i] * samples[i];
  }
  return Math.min(1, Math.sqrt(sum / samples.length) * 3.8);
}

export default function AiVoiceAssistant({
  open,
  onClose,
  onSwitchToChat,
}: AiVoiceAssistantProps) {
  const [connectionState, setConnectionState] =
    useState<ConnectionState>("disconnected");
  const [visualState, setVisualState] = useState<VoiceVisualState>("idle");
  const [audioLevel, setAudioLevel] = useState(0);
  const [muted, setMuted] = useState(false);
  const [callSeconds, setCallSeconds] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [liveInputText, setLiveInputText] = useState("");
  const [liveOutputText, setLiveOutputText] = useState("");
  const [bookingDetails, setBookingDetails] = useState<BookingDetails>(() =>
    createEmptyBooking()
  );
  const [showSummary, setShowSummary] = useState(false);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );

  const sessionRef = useRef<Session | null>(null);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputGainRef = useRef<GainNode | null>(null);
  const outputAnalyserRef = useRef<AnalyserNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const nextStartTimeRef = useRef(0);
  const rafLevelRef = useRef<number | null>(null);

  const mutedRef = useRef(false);
  const connectionStateRef = useRef<ConnectionState>("disconnected");
  const bookingDetailsRef = useRef<BookingDetails>(createEmptyBooking());
  const inputBufferRef = useRef("");
  const outputBufferRef = useRef("");
  const entryCounterRef = useRef(1);
  const transcriptEndRef = useRef<HTMLDivElement>(null);
  const manualCloseRef = useRef(false);

  const voiceCfg = siteData.aiAssistant.voice;
  const bookingFields = siteData.aiAssistant.booking.fieldOrder;
  const capturedCount = countCapturedFields(bookingDetails);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    connectionStateRef.current = connectionState;
  }, [connectionState]);

  useEffect(() => {
    bookingDetailsRef.current = bookingDetails;
  }, [bookingDetails]);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcript, liveInputText, liveOutputText]);

  const flushPlaybackQueue = useCallback(() => {
    for (const source of activeSourcesRef.current) {
      try {
        source.stop();
        source.disconnect();
      } catch {
        // Source may have already finished playing.
      }
    }
    activeSourcesRef.current.clear();
    nextStartTimeRef.current = 0;
  }, []);

  const teardownHardware = useCallback(() => {
    manualCloseRef.current = true;

    if (rafLevelRef.current !== null) {
      window.cancelAnimationFrame(rafLevelRef.current);
      rafLevelRef.current = null;
    }

    flushPlaybackQueue();

    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch {
        // Ignore disconnect errors.
      }
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }

    if (sourceNodeRef.current) {
      try {
        sourceNodeRef.current.disconnect();
      } catch {
        // Ignore disconnect errors.
      }
      sourceNodeRef.current = null;
    }

    if (mediaStreamRef.current) {
      for (const track of mediaStreamRef.current.getTracks()) {
        track.stop();
      }
      mediaStreamRef.current = null;
    }

    if (sessionRef.current) {
      try {
        sessionRef.current.close();
      } catch {
        // Ignore close errors.
      }
      sessionRef.current = null;
    }

    if (inputAudioCtxRef.current) {
      void inputAudioCtxRef.current.close().catch(() => {});
      inputAudioCtxRef.current = null;
    }

    if (outputAudioCtxRef.current) {
      void outputAudioCtxRef.current.close().catch(() => {});
      outputAudioCtxRef.current = null;
      outputGainRef.current = null;
      outputAnalyserRef.current = null;
    }
  }, [flushPlaybackQueue]);

  // Call duration timer
  useEffect(() => {
    if (!open || connectionState !== "connected") return;
    const interval = window.setInterval(() => {
      setCallSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [open, connectionState]);

  // Close on Escape and ensure hardware cleanup on modal close / unmount
  useEffect(() => {
    if (!open) {
      teardownHardware();
      return;
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        teardownHardware();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose, teardownHardware]);

  useEffect(() => {
    return () => {
      teardownHardware();
    };
  }, [teardownHardware]);

  const appendTranscript = useCallback(
    (speaker: "assistant" | "caller", text: string) => {
      const cleaned = text.trim();
      if (!cleaned) return;
      const id = `tr-${entryCounterRef.current++}`;
      setTranscript((prev) => [
        ...prev,
        { id, speaker, text: cleaned, timestamp: nowTimeLabel() },
      ]);
    },
    []
  );

  const flushBuffers = useCallback(() => {
    if (inputBufferRef.current.trim()) {
      appendTranscript("caller", inputBufferRef.current);
      inputBufferRef.current = "";
      setLiveInputText("");
    }
    if (outputBufferRef.current.trim()) {
      appendTranscript("assistant", outputBufferRef.current);
      outputBufferRef.current = "";
      setLiveOutputText("");
    }
  }, [appendTranscript]);

  const scheduleAudioChunk = useCallback((base64Data: string) => {
    const ctx = outputAudioCtxRef.current;
    const destination = outputGainRef.current ?? ctx?.destination;
    if (!ctx || !destination) return;

    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => {});
    }

    const samples = base64Pcm16ToFloat32(base64Data);
    if (samples.length === 0) return;

    const buffer = ctx.createBuffer(1, samples.length, 24000);
    buffer.getChannelData(0).set(samples);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(destination);

    const startAt = Math.max(ctx.currentTime + 0.02, nextStartTimeRef.current);
    source.start(startAt);
    nextStartTimeRef.current = startAt + buffer.duration;

    activeSourcesRef.current.add(source);
    setVisualState("speaking");

    source.onended = () => {
      activeSourcesRef.current.delete(source);
      source.disconnect();
      if (
        activeSourcesRef.current.size === 0 &&
        connectionStateRef.current === "connected"
      ) {
        setVisualState(mutedRef.current ? "muted" : "listening");
      }
    };
  }, []);

  const startOutputMeterLoop = useCallback(() => {
    const tick = () => {
      if (connectionStateRef.current !== "connected") {
        setAudioLevel(0);
        return;
      }
      if (activeSourcesRef.current.size > 0 && outputAnalyserRef.current) {
        const analyser = outputAnalyserRef.current;
        const data = new Uint8Array(analyser.fftSize);
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i += 1) {
          const normalized = (data[i] - 128) / 128;
          sum += normalized * normalized;
        }
        setAudioLevel(Math.min(1, Math.sqrt(sum / data.length) * 3.5));
      }
      rafLevelRef.current = window.requestAnimationFrame(tick);
    };
    if (rafLevelRef.current !== null) {
      window.cancelAnimationFrame(rafLevelRef.current);
    }
    rafLevelRef.current = window.requestAnimationFrame(tick);
  }, []);

  const handleStartCall = async () => {
    teardownHardware();
    manualCloseRef.current = false;

    setErrorMessage(null);
    setTranscript([]);
    setLiveInputText("");
    setLiveOutputText("");
    inputBufferRef.current = "";
    outputBufferRef.current = "";
    setCallSeconds(0);
    setMuted(false);
    mutedRef.current = false;
    setShowSummary(false);
    setConfirmation(null);
    setAudioLevel(0);
    setConnectionState("connecting");
    connectionStateRef.current = "connecting";
    setVisualState("connecting");

    const freshDetails = createEmptyBooking();
    bookingDetailsRef.current = freshDetails;
    setBookingDetails(freshDetails);

    // 1. Request microphone access immediately
    let stream: MediaStream;
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error(voiceCfg.micPermissionError);
      }
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      mediaStreamRef.current = stream;
    } catch {
      teardownHardware();
      setConnectionState("error");
      setVisualState("error");
      setErrorMessage(voiceCfg.micPermissionError);
      return;
    }

    // 2. Fetch short-lived single-use ephemeral token from server
    let tokenData: {
      token: string;
      model: string;
      systemInstruction: string;
    };
    try {
      const tokenRes = await fetch("/api/assistant/live-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentDetails: freshDetails }),
      });
      const json = (await tokenRes.json()) as {
        token?: string;
        model?: string;
        systemInstruction?: string;
        error?: string;
      };
      if (!tokenRes.ok || !json.token || !json.model || !json.systemInstruction) {
        throw new Error(json.error ?? voiceCfg.connectionErrorFallback);
      }
      tokenData = {
        token: json.token,
        model: json.model,
        systemInstruction: json.systemInstruction,
      };
    } catch (error) {
      teardownHardware();
      setConnectionState("error");
      setVisualState("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : voiceCfg.connectionErrorFallback
      );
      return;
    }

    // 3. Prepare 16kHz input and 24kHz output AudioContexts
    const inputCtx = new AudioContext({ sampleRate: 16000 });
    const outputCtx = new AudioContext({ sampleRate: 24000 });
    inputAudioCtxRef.current = inputCtx;
    outputAudioCtxRef.current = outputCtx;

    const gain = outputCtx.createGain();
    const analyser = outputCtx.createAnalyser();
    analyser.fftSize = 256;
    gain.connect(analyser);
    analyser.connect(outputCtx.destination);
    outputGainRef.current = gain;
    outputAnalyserRef.current = analyser;
    nextStartTimeRef.current = 0;

    // 4. Connect to Gemini 4 Live API via single-use ephemeral token
    const clientAi = new GoogleGenAI({
      apiKey: tokenData.token,
      apiVersion: "v1alpha",
    });

    try {
      const sessionPromise = clientAi.live.connect({
        model: tokenData.model,
        config: buildVoiceLiveConfig(tokenData.systemInstruction),
        callbacks: {
          onopen: () => {
            if (manualCloseRef.current) return;
            setConnectionState("connected");
            connectionStateRef.current = "connected";
            setVisualState("listening");
            startOutputMeterLoop();
          },
          onmessage: (message: LiveServerMessage) => {
            if (manualCloseRef.current) return;

            const content = message.serverContent;

            if (content?.interrupted) {
              flushPlaybackQueue();
              if (outputBufferRef.current.trim()) {
                appendTranscript("assistant", outputBufferRef.current);
                outputBufferRef.current = "";
                setLiveOutputText("");
              }
              setVisualState(mutedRef.current ? "muted" : "listening");
            }

            if (content?.inputTranscription?.text) {
              inputBufferRef.current += content.inputTranscription.text;
              setLiveInputText(inputBufferRef.current.trim());
            }

            if (content?.outputTranscription?.text) {
              if (inputBufferRef.current.trim()) {
                appendTranscript("caller", inputBufferRef.current);
                inputBufferRef.current = "";
                setLiveInputText("");
              }
              outputBufferRef.current += content.outputTranscription.text;
              setLiveOutputText(outputBufferRef.current.trim());
            }

            for (const part of content?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                scheduleAudioChunk(part.inlineData.data);
              }
            }

            if (content?.turnComplete) {
              flushBuffers();
            }

            // Handle live booking tool calls from Gemini
            const calls = message.toolCall?.functionCalls ?? [];
            if (calls.length > 0) {
              for (const call of calls) {
                if (call.name === UPDATE_BOOKING_TOOL_NAME) {
                  const args = (call.args ?? {}) as Record<string, unknown>;
                  const updated = mergeBookingUpdates(
                    bookingDetailsRef.current,
                    args
                  );
                  bookingDetailsRef.current = updated;
                  setBookingDetails(updated);

                  const complete = isBookingComplete(updated);
                  const missing = BOOKING_FIELD_KEYS.filter(
                    (k) => !updated[k].trim()
                  );

                  if (complete && args.readyForConfirmation === true) {
                    setShowSummary(true);
                  }

                  void sessionPromise.then((sess) => {
                    try {
                      sess.sendToolResponse({
                        functionResponses: [
                          {
                            id: call.id,
                            name: call.name,
                            response: {
                              saved: true,
                              capturedCount: countCapturedFields(updated),
                              missingFields: missing,
                              allFieldsComplete: complete,
                            },
                          },
                        ],
                      });
                    } catch {
                      // Session may have closed.
                    }
                  });
                }
              }
            }
          },
          onerror: () => {
            if (manualCloseRef.current) return;
            teardownHardware();
            setConnectionState("error");
            setVisualState("error");
            setErrorMessage(voiceCfg.connectionErrorFallback);
          },
          onclose: (event) => {
            if (manualCloseRef.current) return;
            flushBuffers();
            teardownHardware();
            if (event?.code && event.code !== 1000 && event.code !== 1005) {
              setConnectionState("error");
              setVisualState("error");
              setErrorMessage(
                event.reason || voiceCfg.connectionErrorFallback
              );
            } else {
              setConnectionState("ended");
              setVisualState("ended");
              setShowSummary(true);
            }
          },
        },
      });

      const session = await sessionPromise;
      if (manualCloseRef.current) {
        session.close();
        return;
      }
      sessionRef.current = session;

      // 5. Stream microphone 16kHz PCM audio to Gemini Live
      const source = inputCtx.createMediaStreamSource(stream);
      const processor = inputCtx.createScriptProcessor(4096, 1, 1);
      sourceNodeRef.current = source;
      processorRef.current = processor;

      processor.onaudioprocess = (event) => {
        if (
          manualCloseRef.current ||
          connectionStateRef.current !== "connected" ||
          mutedRef.current
        ) {
          return;
        }
        const channelData = event.inputBuffer.getChannelData(0);
        if (activeSourcesRef.current.size === 0) {
          setAudioLevel(computeRms(channelData));
        }
        const base64Audio = float32ToPcm16Base64(channelData);
        void sessionPromise.then((sess) => {
          try {
            sess.sendRealtimeInput({
              audio: {
                data: base64Audio,
                mimeType: "audio/pcm;rate=16000",
              },
            });
          } catch {
            // Session already closed.
          }
        });
      };

      source.connect(processor);
      processor.connect(inputCtx.destination);

      // Prompt the assistant to speak a warm British opening greeting
      session.sendRealtimeInput({
        text: siteData.aiAssistant.prompts.voiceOpeningCue,
      });
    } catch (error) {
      teardownHardware();
      setConnectionState("error");
      setVisualState("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : voiceCfg.connectionErrorFallback
      );
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    mutedRef.current = nextMuted;
    if (nextMuted) {
      setAudioLevel(0);
      setVisualState("muted");
    } else if (connectionState === "connected") {
      setVisualState(
        activeSourcesRef.current.size > 0 ? "speaking" : "listening"
      );
    }
  };

  const handleEndCall = () => {
    flushBuffers();
    teardownHardware();
    setConnectionState("ended");
    connectionStateRef.current = "ended";
    setVisualState("ended");
    setAudioLevel(0);
    setShowSummary(true);
    appendTranscript("assistant", voiceCfg.callEndedSummaryPrompt);
  };

  const handleCloseModal = () => {
    teardownHardware();
    onClose();
  };

  const badgeText =
    connectionState === "connected"
      ? voiceCfg.connectedBadge
      : connectionState === "connecting"
      ? voiceCfg.connectingLabel
      : connectionState === "error"
      ? voiceCfg.errorLabel
      : voiceCfg.disconnectedBadge;

  const statusLabel =
    connectionState === "disconnected"
      ? voiceCfg.readyLabel
      : connectionState === "connecting"
      ? voiceCfg.connectingLabel
      : connectionState === "ended"
      ? voiceCfg.endedLabel
      : connectionState === "error"
      ? voiceCfg.errorLabel
      : muted
      ? voiceCfg.mutedLabel
      : visualState === "speaking"
      ? voiceCfg.speakingLabel
      : voiceCfg.listeningLabel;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={voiceCfg.modalTitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#0F141A]/80 backdrop-blur-xs"
          onClick={handleCloseModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92dvh] rounded-2xl border border-white/15 bg-surface-container-lowest shadow-[0_32px_90px_rgba(0,0,0,0.48)] overflow-hidden flex flex-col"
          >
            {/* Header Bar */}
            <div className="bg-brand-charcoal text-white px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-headline font-bold text-sm sm:text-base truncate">
                      {voiceCfg.modalTitle}
                    </h2>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider border",
                        connectionState === "connected"
                          ? "bg-success/25 border-success/60 text-green-100"
                          : connectionState === "connecting"
                          ? "bg-amber-accent/25 border-amber-accent/60 text-amber-100"
                          : connectionState === "error"
                          ? "bg-error/30 border-red-300/60 text-red-100"
                          : "bg-white/10 border-white/25 text-inverse-on-surface"
                      )}
                    >
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          connectionState === "connected"
                            ? "bg-green-300"
                            : connectionState === "connecting"
                            ? "bg-amber-300 animate-pulse"
                            : connectionState === "error"
                            ? "bg-red-300"
                            : "bg-white/50"
                        )}
                        aria-hidden="true"
                      />
                      {badgeText}
                    </span>
                  </div>
                  <p className="text-xs text-inverse-on-surface/80 truncate">
                    {voiceCfg.modalSubtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {connectionState === "connected" && (
                  <span className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-mono font-bold text-white tabular-nums">
                    {formatCallDuration(callSeconds)}
                  </span>
                )}
                {onSwitchToChat && (
                  <button
                    type="button"
                    onClick={() => {
                      teardownHardware();
                      onSwitchToChat();
                    }}
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-white/10 hover:bg-brand-red px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors cursor-pointer"
                  >
                    <MessageSquareText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{voiceCfg.switchToChatLabel}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleCloseModal}
                  aria-label={voiceCfg.closeAriaLabel}
                  className="p-2 rounded-md text-inverse-on-surface/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Subtle Pending-Confirmation Notice */}
            <div className="bg-surface-container-low border-b border-outline-variant/80 px-4 sm:px-6 py-1.5 text-[11px] font-medium text-on-surface-variant shrink-0">
              {siteData.aiAssistant.noticeText}
            </div>

            {/* Main Body */}
            <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 min-h-0">
              {/* Left Call Stage */}
              <div className="lg:col-span-5 bg-gradient-to-b from-brand-charcoal via-[#1E242B] to-[#12161B] text-white p-5 sm:p-6 flex flex-col items-center justify-between gap-5 border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="flex flex-col items-center text-center gap-3 w-full pt-2">
                  {/* Status Orb */}
                  <div className="relative flex items-center justify-center w-28 h-28">
                    {(visualState === "listening" ||
                      visualState === "speaking") && (
                      <>
                        <motion.span
                          aria-hidden="true"
                          className={cn(
                            "absolute inset-0 rounded-full border-2",
                            visualState === "listening"
                              ? "border-brand-red/75"
                              : "border-amber-accent/75"
                          )}
                          animate={{ scale: [1, 1.26, 1], opacity: [0.8, 0.1, 0.8] }}
                          transition={{
                            duration: 1.7,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />
                      </>
                    )}
                    <button
                      type="button"
                      onClick={
                        connectionState === "connected"
                          ? handleToggleMute
                          : connectionState === "connecting"
                          ? undefined
                          : () => void handleStartCall()
                      }
                      disabled={connectionState === "connecting"}
                      aria-label={
                        connectionState === "connected"
                          ? muted
                            ? voiceCfg.unmuteLabel
                            : voiceCfg.muteLabel
                          : voiceCfg.startCallLabel
                      }
                      className={cn(
                        "relative z-10 w-24 h-24 rounded-full flex items-center justify-center shadow-xl border-2 transition-all duration-150 cursor-pointer disabled:cursor-wait",
                        connectionState === "connected"
                          ? muted
                            ? "bg-secondary border-white/30"
                            : visualState === "speaking"
                            ? "bg-amber-accent border-white text-brand-charcoal"
                            : "bg-brand-red border-white"
                          : connectionState === "connecting"
                          ? "bg-white/15 border-white/40"
                          : "bg-brand-red hover:bg-primary border-white/30"
                      )}
                    >
                      {connectionState === "connecting" ? (
                        <Loader2 className="w-9 h-9 animate-spin" aria-hidden="true" />
                      ) : connectionState === "connected" ? (
                        muted ? (
                          <MicOff className="w-9 h-9 text-white" aria-hidden="true" />
                        ) : (
                          <Mic
                            className={cn(
                              "w-9 h-9",
                              visualState === "speaking"
                                ? "text-brand-charcoal"
                                : "text-white"
                            )}
                            aria-hidden="true"
                          />
                        )
                      ) : (
                        <Phone className="w-9 h-9 text-white" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <VoiceWaveform
                    state={visualState}
                    audioLevel={audioLevel}
                    className="w-full"
                  />

                  <p className="text-xs sm:text-sm font-semibold text-inverse-on-surface min-h-[2.25rem] max-w-xs leading-snug">
                    {statusLabel}
                  </p>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 text-left text-[11px] leading-snug text-red-100 bg-error/25 border border-red-300/40 rounded-lg px-3 py-2 max-w-xs"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-200" aria-hidden="true" />
                      <span>{errorMessage}</span>
                    </div>
                  )}
                </div>

                {/* Call Controls */}
                <div className="w-full space-y-3">
                  {connectionState !== "connected" ? (
                    <div className="space-y-2">
                      <button
                        type="button"
                        disabled={connectionState === "connecting"}
                        onClick={() => void handleStartCall()}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red hover:bg-primary disabled:opacity-60 text-white font-bold text-sm px-5 py-3.5 shadow-md transition-colors cursor-pointer"
                      >
                        {connectionState === "connecting" ? (
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <Phone className="w-4 h-4" aria-hidden="true" />
                        )}
                        <span>
                          {connectionState === "connecting"
                            ? voiceCfg.connectingLabel
                            : connectionState === "ended"
                            ? voiceCfg.callAgainLabel
                            : voiceCfg.startCallLabel}
                        </span>
                      </button>

                      {onSwitchToChat && (
                        <button
                          type="button"
                          onClick={() => {
                            teardownHardware();
                            onSwitchToChat();
                          }}
                          className="sm:hidden w-full inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2.5 transition-colors cursor-pointer"
                        >
                          <MessageSquareText className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{voiceCfg.switchToChatLabel}</span>
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={handleToggleMute}
                        className={cn(
                          "flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-xs font-semibold border transition-colors cursor-pointer",
                          muted
                            ? "bg-amber-accent text-brand-charcoal border-amber-200"
                            : "bg-white/10 hover:bg-white/20 border-white/20 text-white"
                        )}
                      >
                        {muted ? (
                          <VolumeX className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Volume2 className="w-4 h-4" aria-hidden="true" />
                        )}
                        <span>{muted ? voiceCfg.unmuteLabel : voiceCfg.muteLabel}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleEndCall}
                        className="flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-xs font-semibold bg-[#BA1A1A] hover:bg-brand-red border border-white/20 text-white transition-colors cursor-pointer"
                      >
                        <PhoneOff className="w-4 h-4" aria-hidden="true" />
                        <span>{voiceCfg.endCallLabel}</span>
                      </button>
                    </div>
                  )}

                  {/* 11-Field Live Progress */}
                  <div className="rounded-lg bg-white/5 border border-white/10 p-3 space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-inverse-on-surface">
                        {voiceCfg.capturedFieldsTitle}
                      </span>
                      <span className="font-mono font-bold text-amber-accent tabular-nums">
                        {capturedCount}/{BOOKING_FIELD_KEYS.length}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {bookingFields.map((field) => {
                        const done = Boolean(bookingDetails[field.key].trim());
                        return (
                          <span
                            key={field.key}
                            className={cn(
                              "inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-semibold border",
                              done
                                ? "bg-success/25 border-success/60 text-green-100"
                                : "bg-white/5 border-white/15 text-inverse-on-surface/65"
                            )}
                          >
                            {done && (
                              <CheckCircle2
                                className="w-3 h-3 text-green-300"
                                aria-hidden="true"
                              />
                            )}
                            <span>{field.shortLabel}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Transcript + Shared Booking Summary */}
              <div className="lg:col-span-7 flex flex-col bg-surface min-h-[360px]">
                <div className="px-4 sm:px-5 py-2.5 bg-surface-container-low border-b border-outline-variant/80 flex items-center justify-between gap-2 shrink-0">
                  <h3 className="font-headline font-bold text-xs uppercase tracking-wider text-on-surface">
                    {showSummary
                      ? siteData.aiAssistant.booking.summaryTitle
                      : voiceCfg.transcriptTitle}
                  </h3>

                  {(transcript.length > 0 || capturedCount > 0) && (
                    <button
                      type="button"
                      onClick={() => setShowSummary((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-outline-variant bg-white hover:border-brand-red px-2.5 py-1 text-[11px] font-semibold text-on-surface transition-colors cursor-pointer"
                    >
                      <ClipboardCheck
                        className="w-3.5 h-3.5 text-brand-red"
                        aria-hidden="true"
                      />
                      <span>
                        {showSummary
                          ? voiceCfg.transcriptTitle
                          : voiceCfg.reviewBookingLabel}
                      </span>
                    </button>
                  )}
                </div>

                <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
                  {showSummary ? (
                    <BookingSummaryPanel
                      details={bookingDetails}
                      confirmation={confirmation}
                      channel="voice"
                      onSaveDetails={(updated) => {
                        bookingDetailsRef.current = updated;
                        setBookingDetails(updated);
                      }}
                      onConfirmed={setConfirmation}
                      onStartNew={() => void handleStartCall()}
                      onClose={handleCloseModal}
                    />
                  ) : (
                    <>
                      {transcript.length === 0 &&
                      !liveInputText &&
                      !liveOutputText ? (
                        <div className="h-full min-h-[220px] flex flex-col items-center justify-center text-center gap-2 text-on-surface-variant px-4">
                          <Mic
                            className="w-8 h-8 text-outline"
                            aria-hidden="true"
                          />
                          <p className="text-xs sm:text-sm max-w-sm leading-relaxed">
                            {voiceCfg.transcriptEmpty}
                          </p>
                        </div>
                      ) : (
                        transcript.map((entry) => (
                          <motion.div
                            key={entry.id}
                            initial={{ opacity: 0, y: 10, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{
                              duration: 0.22,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className={cn(
                              "flex flex-col max-w-[90%]",
                              entry.speaker === "caller"
                                ? "ml-auto items-end origin-bottom-right"
                                : "mr-auto items-start origin-bottom-left"
                            )}
                          >
                            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1 px-1">
                              {entry.speaker === "caller"
                                ? voiceCfg.callerSpeakerLabel
                                : voiceCfg.assistantSpeakerLabel}{" "}
                              · {entry.timestamp}
                            </span>
                            <div
                              className={cn(
                                "rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed shadow-xs",
                                entry.speaker === "caller"
                                  ? "bg-brand-red text-white rounded-br-sm"
                                  : "bg-surface-container-lowest border border-outline-variant/80 text-on-surface rounded-bl-sm"
                              )}
                            >
                              {entry.text}
                            </div>
                          </motion.div>
                        ))
                      )}

                      {liveInputText && (
                        <div className="ml-auto max-w-[90%] rounded-xl rounded-br-sm border border-dashed border-brand-red/50 bg-red-50 px-3 py-2 text-xs text-primary italic">
                          {voiceCfg.interimLabel} {liveInputText}
                        </div>
                      )}

                      {liveOutputText && (
                        <div className="mr-auto max-w-[90%] rounded-xl rounded-bl-sm border border-dashed border-outline-variant bg-white px-3 py-2 text-xs text-on-surface-variant italic">
                          {voiceCfg.assistantSpeakerLabel}: {liveOutputText}
                        </div>
                      )}

                      <div ref={transcriptEndRef} />
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
