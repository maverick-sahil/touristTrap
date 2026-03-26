// TODO: implement fully in Epic 6 Story 6.1
import { create } from 'zustand';

type SessionStore = {
  sessionStartedAt: number | null;
  lastActivityAt: number | null;
  isOnline: boolean;
  lastSuccessfulCallAt: number | null;
  touchSession: () => void;
  setOnline: (online: boolean) => void;
  setLastSuccessfulCall: () => void;
  resetSession: () => void;
};

export const useSessionStore = create<SessionStore>((set) => ({
  sessionStartedAt: null,
  lastActivityAt: null,
  isOnline: true,
  lastSuccessfulCallAt: null,
  touchSession: () => {
    const now = Date.now();
    set((state) => ({
      lastActivityAt: now,
      sessionStartedAt: state.sessionStartedAt ?? now,
    }));
  },
  setOnline: (isOnline) => set({ isOnline }),
  setLastSuccessfulCall: () => set({ lastSuccessfulCallAt: Date.now() }),
  resetSession: () =>
    set({ sessionStartedAt: null, lastActivityAt: null, lastSuccessfulCallAt: null, isOnline: true }),
}));
