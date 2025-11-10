"use client";

import { useEffect, useRef } from 'react';

type SignalingMessage = {
  type: 'register' | 'offer' | 'answer' | 'ice' | string;
  fromUserId?: string;
  targetUserId?: string;
  data?: any;
};

// Connects to ws://localhost:8080/ws and registers this userId.
// Calls onMessage for inbound parsed messages. Returns a send(msg) function.
export function useWebSocketSignaling(userId: string, onMessage: (msg: SignalingMessage) => void) {
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!userId) return;
    const ws = new WebSocket('ws://localhost:8080/ws');
    wsRef.current = ws;

    ws.onopen = () => {
      // register this connection
      ws.send(JSON.stringify({ type: 'register', fromUserId: userId }));
    };

    ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data) as SignalingMessage;
        onMessage(msg);
      } catch (err) {
        console.error('Invalid signaling message', err);
      }
    };

    ws.onclose = () => {
      wsRef.current = null;
    };

    return () => {
      try { ws.close(); } catch {}
      wsRef.current = null;
    };
  }, [userId, onMessage]);

  const send = (msg: SignalingMessage) => {
    try {
      wsRef.current?.send(JSON.stringify(msg));
    } catch (err) {
      console.warn('WebSocket send failed', err);
    }
  };

  return { send };
}
