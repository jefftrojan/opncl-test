"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { CHANNELS } from "@/lib/constants";
import { getTaskTemplates } from "@/lib/taskTemplates";
import { useGateway } from "@/hooks/useGateway";
import { MessageBubble } from "@/components/MessageBubble";
import { TypingIndicator } from "@/components/TypingIndicator";
import { ConnectionPanel } from "@/components/ConnectionPanel";
import { ChatHeader } from "@/components/ChatHeader";
import { ChatInput } from "@/components/ChatInput";
import { TaskTemplatesPopover } from "@/components/TaskTemplatesPopover";
import { GlobalStyles } from "@/components/GlobalStyles";
import { theme } from "@/lib/constants";

const DEFAULT_CONFIG = {
  url: "ws://127.0.0.1:18789",
  token: "",
  channelId: "",
  activeChannel: "telegram",
};

export default function OpenClawChatbot() {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [input, setInput] = useState("");
  const [showTemplates, setShowTemplates] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const {
    status,
    messages,
    isTyping,
    addMessage,
    connect,
    send,
    disconnect,
  } = useGateway(config);

  const activeChannel = CHANNELS[config.activeChannel];
  const templates = getTaskTemplates(activeChannel.name);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  const sendMessage = useCallback(
    (text) => {
      if (!text?.trim()) return;
      send(text.trim());
      setInput("");
      setShowTemplates(false);
    },
    [send]
  );

  const switchChannel = useCallback(
    (newChannel) => {
      setConfig((prev) => ({ ...prev, activeChannel: newChannel }));
      addMessage("system", `Switched to ${CHANNELS[newChannel].icon} ${CHANNELS[newChannel].name}`);
    },
    [addMessage]
  );

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        background: theme.bg,
        fontFamily: theme.bodyFont,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Background */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: `
            radial-gradient(ellipse at 20% 0%, ${activeChannel.color}09 0%, transparent 50%),
            radial-gradient(ellipse at 80% 100%, ${theme.gemini}06 0%, transparent 50%)
          `,
          pointerEvents: "none",
          zIndex: 0,
          transition: "background 0.5s",
        }}
      />

      <ChatHeader
        status={status}
        activeChannel={config.activeChannel}
        onSwitchChannel={switchChannel}
        onDisconnect={disconnect}
      />

      {/* Main Content */}
      <div style={{ flex: 1, overflow: "auto", position: "relative", zIndex: 1 }}>
        {status !== "connected" && messages.length === 0 ? (
          <ConnectionPanel
            config={config}
            setConfig={setConfig}
            onConnect={connect}
            status={status}
          />
        ) : (
          <div style={{ paddingTop: 16, paddingBottom: 16 }}>
            {messages.map((msg, i) => (
              <MessageBubble key={msg.id} message={msg} isLast={i === messages.length - 1} />
            ))}
            {isTyping && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {showTemplates && status === "connected" && (
        <TaskTemplatesPopover
          templates={templates}
          activeChannel={activeChannel}
          onSelect={setInput}
          onClose={() => setShowTemplates(false)}
          inputRef={inputRef}
        />
      )}

      {status === "connected" && (
        <ChatInput
          input={input}
          setInput={setInput}
          onSend={sendMessage}
          onTemplatesToggle={() => setShowTemplates((s) => !s)}
          showTemplates={showTemplates}
          activeChannel={activeChannel}
          inputRef={inputRef}
        />
      )}

      <GlobalStyles />
    </div>
  );
}
