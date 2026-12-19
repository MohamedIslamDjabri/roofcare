"use client";

import { useEffect, useState } from "react";
import AiChatWidget from "./AiChatWidget";
import AiVoiceAssistant from "./AiVoiceAssistant";

export default function AiAssistantsMount() {
  const [chatOpen, setChatOpen] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);

  useEffect(() => {
    const handleOpenVoice = () => {
      setChatOpen(false);
      setVoiceOpen(true);
    };
    const handleOpenChat = () => {
      setVoiceOpen(false);
      setChatOpen(true);
    };

    window.addEventListener("roofcare:open-voice", handleOpenVoice);
    window.addEventListener("roofcare:open-chat", handleOpenChat);
    return () => {
      window.removeEventListener("roofcare:open-voice", handleOpenVoice);
      window.removeEventListener("roofcare:open-chat", handleOpenChat);
    };
  }, []);

  return (
    <>
      <AiChatWidget
        open={chatOpen}
        onOpenChange={(next) => {
          setChatOpen(next);
          if (next) setVoiceOpen(false);
        }}
        onOpenVoice={() => {
          setChatOpen(false);
          setVoiceOpen(true);
        }}
      />
      <AiVoiceAssistant
        open={voiceOpen}
        onClose={() => setVoiceOpen(false)}
        onSwitchToChat={() => {
          setVoiceOpen(false);
          setChatOpen(true);
        }}
      />
    </>
  );
}
