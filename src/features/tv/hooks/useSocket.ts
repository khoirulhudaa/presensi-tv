import { io, Socket } from 'socket.io-client';
import { useMemo } from 'react';

const SOCKET_URL = 'https://be-perpus.kiraproject.id'; // sesuaikan dengan domain backend

export const useSocket = (schoolId?: string | number): Socket | null => {
  return useMemo(() => {
    if (!schoolId) return null;

    const socket = io(SOCKET_URL, {
      path: '/socket.io',           // ← WAJIB ini kalau pakai default
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 3000,
      transports: ['websocket', 'polling'], // biar fallback polling kalau WS gagal
      query: { schoolId },          // optional, bisa dipakai di server kalau perlu
      withCredentials: true,
    });

    return socket;
  }, [schoolId]);
};