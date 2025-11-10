import { io, Socket } from 'socket.io-client';
import { getAccessToken } from './auth';

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:4000';

let socket: Socket | null = null;

export const initializeWebSocket = (): Socket => {
  if (socket) {
    return socket;
  }

  const token = getAccessToken();
  
  socket = io(WS_URL, {
    auth: {
      token,
    },
    transports: ['websocket', 'polling'],
  });

  socket.on('connect', () => {
    console.log('WebSocket connected');
  });

  socket.on('disconnect', () => {
    console.log('WebSocket disconnected');
  });

  socket.on('error', (error) => {
    console.error('WebSocket error:', error);
  });

  return socket;
};

export const getSocket = (): Socket | null => {
  return socket;
};

export const disconnectWebSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export default {
  initialize: initializeWebSocket,
  getSocket,
  disconnect: disconnectWebSocket,
};
