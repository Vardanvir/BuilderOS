import { create } from 'zustand';
import { habitService } from '../services/habit.service';

const useHabitStore = create((set, get) => ({
  habits:        [],
  widgetHabits:  [],   // dashboard — first 5
  isLoading:     false,
  widgetLoading: false,
  error:         null,

  fetch: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await habitService.getAll();
      set({ habits: data.data.habits, isLoading: false });
    } catch (err) {
      set({ error: err.displayMessage || 'Failed to load habits', isLoading: false });
    }
  },

  fetchWidget: async () => {
    set({ widgetLoading: true });
    try {
      const { data } = await habitService.getAll();
      set({ widgetHabits: data.data.habits.slice(0, 5), widgetLoading: false });
    } catch (_) {
      set({ widgetLoading: false });
    }
  },

  create: async (formData) => {
    try {
      const { data } = await habitService.create(formData);
      const h = data.data.habit;
      set((s) => ({ habits: [{ ...h, completedToday: false }, ...s.habits] }));
      return { success: true };
    } catch (err) {
      return { success: false, message: err.displayMessage || 'Failed to create habit' };
    }
  },

  update: async (id, updates) => {
    try {
      const { data } = await habitService.update(id, updates);
      set((s) => ({
        habits: s.habits.map((h) => (h._id === id ? data.data.habit : h)),
        widgetHabits: s.widgetHabits.map((h) => (h._id === id ? data.data.habit : h)),
      }));
      return { success: true };
    } catch (err) {
      return { success: false, message: err.displayMessage || 'Failed to update habit' };
    }
  },

  checkIn: async (id) => {
    try {
      const { data } = await habitService.checkIn(id);
      const updated = data.data.habit;
      set((s) => ({
        habits: s.habits.map((h) => (h._id === id ? updated : h)),
        widgetHabits: s.widgetHabits.map((h) => (h._id === id ? updated : h)),
      }));
      return { success: true, completedToday: updated.completedToday };
    } catch (err) {
      return { success: false, message: err.displayMessage || 'Check-in failed' };
    }
  },

  delete: async (id) => {
    try {
      await habitService.delete(id);
      set((s) => ({
        habits: s.habits.filter((h) => h._id !== id),
        widgetHabits: s.widgetHabits.filter((h) => h._id !== id),
      }));
      return { success: true };
    } catch (err) {
      return { success: false, message: err.displayMessage || 'Failed to delete habit' };
    }
  },

  // Derived
  completedTodayCount: () => get().habits.filter((h) => h.completedToday).length,
  totalActive:         () => get().habits.length,
  longestStreak:       () => Math.max(0, ...get().habits.map((h) => h.longestStreak)),
}));

export default useHabitStore;
