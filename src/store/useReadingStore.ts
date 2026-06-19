import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface ReadingSession {
  id: string;
  bookId: string;
  startTime: string;
  endTime: string;
  duration: number; // in seconds
  pagesRead: number;
}

interface ReadingState {
  activeSession: Partial<ReadingSession> | null;
  history: ReadingSession[];
  startSession: (bookId: string) => void;
  pauseSession: () => void;
  stopSession: (pagesRead: number) => void;
  deleteSession: (id: string) => void;
}

export const useReadingStore = create<ReadingState>()(
  persist(
    (set, get) => ({
      activeSession: null,
      history: [],
      startSession: (bookId) => {
        set({
          activeSession: {
            id: Date.now().toString(),
            bookId,
            startTime: new Date().toISOString(),
          }
        });
      },
      pauseSession: () => {
        // Logic for pausing can just be tracked on UI for simplicity or we can update activeSession state.
      },
      stopSession: (pagesRead) => {
        const { activeSession, history } = get();
        if (activeSession && activeSession.startTime) {
          const endTime = new Date().toISOString();
          const duration = Math.floor((new Date(endTime).getTime() - new Date(activeSession.startTime).getTime()) / 1000);
          
          const completedSession: ReadingSession = {
            id: activeSession.id!,
            bookId: activeSession.bookId!,
            startTime: activeSession.startTime,
            endTime,
            duration,
            pagesRead
          };
          
          set({
            history: [completedSession, ...history],
            activeSession: null
          });
        }
      },
      deleteSession: (id) => {
        set((state) => ({
          history: state.history.filter((s) => s.id !== id)
        }));
      }
    }),
    {
      name: 'maqra-reading-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
