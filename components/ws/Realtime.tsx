"use client";

import { useEffect, useState } from 'react';

export function Realtime({ url = 'ws://localhost:4000' }: { url?: string }) {
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    const ws = new WebSocket(url);
    ws.addEventListener('message', (ev) => setMessages((m) => [...m, ev.data]));
    ws.addEventListener('open', () => console.log('ws open'));
    ws.addEventListener('close', () => console.log('ws close'));
    return () => ws.close();
  }, [url]);

  return (
    <div>
      <h3 className="text-lg font-bold">Realtime</h3>
      <ul className="space-y-1">
        {messages.map((m, i) => (
          <li key={i} className="text-sm text-gray-700">{m}</li>
        ))}
      </ul>
    </div>
  );
}
