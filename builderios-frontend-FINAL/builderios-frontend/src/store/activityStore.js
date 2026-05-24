import { create } from 'zustand';
import { activityService } from '../services/activity.service';

const useActivityStore = create((set, get) => ({
  today:      null,
  week:       [],
  isLoading:  false,

  // Live session state (client-only, not persisted)
  sessionActive:     false,
  sessionStart:      null,
  sessionSeconds:    0,
  distractionsToday: 0,

  fetchToday: async () => {
    try {
      const { data } = await activityService.getToday();
      set({ today: data.data.activity });
    } catch (_) {}
  },

  fetchWeek: async () => {
    set({ isLoading: true });
    try {
      const { data } = await activityService.getWeek();
      set({ week: data.data.week, isLoading: false });
    } catch (_) { set({ isLoading: false }); }
  },

  startSession: () => {
    set({ sessionActive: true, sessionStart: Date.now(), sessionSeconds: 0 });
  },

  tickSession: () => {
    const { sessionStart } = get();
    if (!sessionStart) return;
    set({ sessionSeconds: Math.floor((Date.now() - sessionStart) / 1000) });
  },

  addDistraction: () => {
    set((s) => ({ distractionsToday: s.distractionsToday + 1 }));
  },

  endSession: async () => {
    const { sessionStart, distractionsToday } = get();
    if (!sessionStart) return;

    const durationSeconds = Math.floor((Date.now() - sessionStart) / 1000);
    set({ sessionActive: false, sessionStart: null, sessionSeconds: 0 });

    if (durationSeconds < 10) return; // ignore micro-sessions

    try {
      const { data } = await activityService.saveSession({
        durationSeconds,
        distractionsInSession: distractionsToday,
      });
      set({ today: data.data.activity, distractionsToday: 0 });
    } catch (_) {}
  },
}));

export default useActivityStore;
