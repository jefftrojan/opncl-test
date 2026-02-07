"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { createMessageId } from "@/lib/utils";
import { LOBSTER_EMOJI } from "@/lib/constants";
import { CHANNELS } from "@/lib/constants";

const STATUS = {
  DISCONNECTED: "disconnected",
  CONNECTING: "connecting",
  CONNECTED: "connected",
  ERROR: "error",
};

function extractContent(msg) {
  if (msg == null) return null;
  if (typeof msg === "string") return msg;
  return msg?.text ?? msg?.content ?? JSON.stringify(msg);
}

function buildConnectParams(config) {
  return {
    minProtocol: 3,
    maxProtocol: 3,
    auth: config.token ? { token: config.token } : undefined,
    client: {
      id: "webchat",
      version: "1.0.0",
      platform: "web",
      mode: "webchat",
    },
    role: "operator",
    scopes: ["operator.read", "operator.write"],
  };
}

function handleConnectResponse(data, { setStatus, addMessage, activeChannel }) {
  if (data.ok === false) {
    setStatus(STATUS.ERROR);
    addMessage("system", `Auth failed: ${data.error?.message || "Invalid credentials"}`);
    return { handled: true, close: true };
  }
  setStatus(STATUS.CONNECTED);
  addMessage("system", `Connected ${LOBSTER_EMOJI} • Gemini 3 • ${activeChannel.icon} ${activeChannel.name} ready`);
  return { handled: true };
}

function handleChatEvent(data, { addMessage, setIsTyping, config }) {
  const p = data.payload || {};
  const { state, message: msg, errorMessage } = p;
  const content = extractContent(msg);

  if (state === "error" && errorMessage) {
    setIsTyping(false);
    addMessage("system", `Error: ${errorMessage}`);
    return { handled: true };
  }
  if (state === "aborted") {
    setIsTyping(false);
    return { handled: true };
  }
  if (content && state === "final") {
    setIsTyping(false);
    addMessage("assistant", content, { channel: config.activeChannel });
    return { handled: true };
  }
  return { handled: false };
}

function handleLegacyEvent(data, { addMessage, setIsTyping, config }) {
  const p = data.payload || data.params || {};
  const content = p.text || p.content || data.result?.text || data.result?.content || (typeof p === "string" ? p : null);
  if (content) {
    setIsTyping(false);
    addMessage("assistant", content, { channel: p.channel || config.activeChannel });
    return { handled: true };
  }
  return { handled: false };
}

function handleResponse(data, { addMessage, setIsTyping, config }) {
  if (data.ok === false && data.error) {
    setIsTyping(false);
    addMessage("system", `Error: ${data.error.message || "Request failed"}`);
    return { handled: true };
  }
  const res = data.payload ?? data.result;
  if (!res) return { handled: false };
  const content = typeof res === "string" ? res : res.text ?? res.content ?? null;
  if (content) {
    setIsTyping(false);
    addMessage("assistant", content, { channel: config.activeChannel });
  }
  return { handled: true };
}

export function useGateway(config) {
  const [status, setStatus] = useState(STATUS.DISCONNECTED);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const wsRef = useRef(null);
  const statusRef = useRef(status);
  const activeChannel = CHANNELS[config.activeChannel];

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  const addMessage = useCallback((role, content, extra = {}) => {
    setMessages((prev) => [
      ...prev,
      {
        id: createMessageId(),
        role,
        content,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        ...extra,
      },
    ]);
  }, []);

  const connect = useCallback(() => {
    if (wsRef.current) wsRef.current.close();

    setStatus(STATUS.CONNECTING);
    addMessage("system", `Connecting to OpenClaw Gateway via ${activeChannel.name}...`);

    try {
      const ws = new WebSocket(config.url);
      wsRef.current = ws;

      ws.onopen = () => {
        const connectMsg = {
          type: "req",
          id: createMessageId(),
          method: "connect",
          params: buildConnectParams(config),
        };
        ws.send(JSON.stringify(connectMsg));
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          const ctx = { addMessage, setIsTyping, config, activeChannel, setStatus };

          // Connect response
          if (data.method === "connect" || (data.id && data.ok !== undefined && !data.method)) {
            const result = handleConnectResponse(data, ctx);
            if (result.close) ws.close();
            return;
          }

          // chat.event
          if (data.type === "event" && data.event === "chat.event") {
            if (handleChatEvent(data, ctx).handled) return;
          }

          // Fallback: event with payload.state + payload.message
          if (data.type === "event" && data.payload?.state != null && data.payload?.message != null) {
            const p = data.payload;
            const content = extractContent(p.message);
            if (p.state === "error" && p.errorMessage) {
              setIsTyping(false);
              addMessage("system", `Error: ${p.errorMessage}`);
              return;
            }
            if (p.state === "final" && content) {
              setIsTyping(false);
              addMessage("assistant", content, { channel: config.activeChannel });
            }
            return;
          }

          // Legacy events
          if (data.type === "event" || data.method === "agent.message" || data.method === "message") {
            if (handleLegacyEvent(data, ctx).handled) return;
          }

          // Task status
          if (data.method === "task.status" || data.method === "agent.status") {
            const p = data.payload || data.params || {};
            addMessage("task", p.status || p.message || "Task in progress...", { channel: config.activeChannel });
            return;
          }

          // Response frames
          if (data.type === "res") {
            handleResponse(data, ctx);
          }
        } catch (e) {
          console.error("Parse error:", e);
        }
      };

      ws.onerror = () => {
        setStatus(STATUS.ERROR);
        addMessage("system", "WebSocket error — is the gateway running?");
      };

      ws.onclose = (e) => {
        if (statusRef.current !== STATUS.ERROR) {
          setStatus(STATUS.DISCONNECTED);
          addMessage("system", `Disconnected (code: ${e.code})`);
        }
        wsRef.current = null;
      };
    } catch (err) {
      setStatus(STATUS.ERROR);
      addMessage("system", `Connection error: ${err.message}`);
    }
  }, [config, addMessage, activeChannel]);

  const send = useCallback(
    (text) => {
      if (!text.trim() || !wsRef.current || status !== STATUS.CONNECTED) return;

      const userText = text.trim();
      addMessage("user", userText, { channel: config.activeChannel });
      setIsTyping(true);

      const sessionKey = config.channelId?.trim() || "webchat";
      const msg = {
        type: "req",
        id: createMessageId(),
        method: "chat.send",
        params: {
          sessionKey,
          message: userText,
          idempotencyKey: createMessageId(),
        },
      };

      try {
        wsRef.current.send(JSON.stringify(msg));
      } catch (err) {
        setIsTyping(false);
        addMessage("system", `Send failed: ${err.message}`);
      }
    },
    [addMessage, config, status]
  );

  const disconnect = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    setStatus(STATUS.DISCONNECTED);
    setMessages([]);
  }, []);

  return {
    status,
    messages,
    isTyping,
    setMessages,
    addMessage,
    connect,
    send,
    disconnect,
    wsRef,
  };
}
