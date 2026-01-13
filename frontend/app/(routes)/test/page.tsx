"use client";

import { useEffect, useRef, useState } from "react";

export default function WebSocketTest() {
  const wsRef = useRef<WebSocket | null>(null);
  const [status, setStatus] = useState("DISCONNECTED");
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:5000");
    wsRef.current = ws;

    ws.onopen = () => {
      setStatus("CONNECTED");
      ws.send("Hello from Next.js");
    };

    ws.onmessage = (event: MessageEvent) => {
      setMessages((prev) => [...prev, event.data]);
    };

    ws.onerror = () => {
      setStatus("ERROR");
    };

    ws.onclose = (event) => {
      console.log("WS CLOSED", {
        code: event.code,
        reason: event.reason,
        wasClean: event.wasClean,
      });
      setStatus("CLOSED");
    };
    return () => {
      ws.close();
    };
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h2>WebSocket Test</h2>
      <p>Status: {status}</p>

      <button
        onClick={() => wsRef.current?.send("Ping from UI")}
        disabled={status !== "CONNECTED"}
      >
        Send Message
      </button>

      <ul>
        {messages.map((msg, i) => (
          <li key={i}>{msg}</li>
        ))}
      </ul>
    </div>
  );
}
