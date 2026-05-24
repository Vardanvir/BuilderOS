import { create } from 'zustand';
import { goalService } from '../services/goal.service';

const useGoalStore = create((set, get) => ({
  goals:         [],   // GoalsPage (filter-aware)
  recentGoals:   [],   // Dashboard widget (active only, max 4)
  isLoading:     false,
  widgetLoading: false,
  error:         null,

  fetch: async (params = {}) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await goalService.getAll(params);
      set({ goals: data.data.goals, isLoading: false });
    } catch (err) {
      set({ error: err.displayMessage || 'Failed to load goals', isLoading: false });
    }
  },

  fetchRecent: async () => {
    set({ widgetLoading: true });
    try {
      const { data } = await goalService.getAll({ status: 'active', sort: '-createdAt' });
      set({ recentGoals: data.data.goals.slice(0, 4), widgetLoading: false });
    } catch (_) {
      set({ widgetLoading: false });
    }
  },

  create: async (formData) => {
    try {
      const { data } = await goalService.create(formData);
      const goal = data.data.goal;
      set((s) => ({
        goals: [goal, ...s.goals],
        recentGoals: goal.status === 'active'
          ? [goal, ...s.recentGoals].slice(0, 4)
          : s.recentGoals,
      }));
      return { success: true, goal };
    } catch (err) {
      return { success: false, message: err.displayMessage || 'Failed to create goal' };
    }
  },

  update: async (id, updates) => {
    try {
      const { data } = await goalService.update(id, updates);
      const updated = data.data.goal;
      set((s) => ({
        goals: s.goals.map((g) => (g._id === id ? updated : g)),
        recentGoals: s.recentGoals.map((g) => (g._id === id ? updated : g)),
      }));
      return { success: true, goal: updated };
    } catch (err) {
      return { success: false, message: err.displayMessage || 'Failed to update goal' };
    }
  },

  updateProgress: async (id, progress) => {
    try {
      const { data } = await goalService.updateProgress(id, progress);
      const updated = data.data.goal;
      set((s) => ({
        goals: s.goals.map((g) => (g._id === id ? updated : g)),
        recentGoals: s.recentGoals.map((g) => (g._id === id ? updated : g)),
      }));
      return { success: true };
    } catch (err) {
      return { success: false, message: err.displayMessage || 'Update failed' };
    }
  },

  delete: async (id) => {
    try {
      await goalService.delete(id);
      set((s) => ({
        goals: s.goals.filter((g) => g._id !== id),
        recentGoals: s.recentGoals.filter((g) => g._id !== id),
      }));
      return { success: true };
    } catch (err) {
      return { success: false, message: err.displayMessage || 'Failed to delete goal' };
    }
  },

  activeCount:    () => get().goals.filter((g) => g.status === 'active').length,
  completedCount: () => get().goals.filter((g) => g.status === 'completed').length,
  avgProgress:    () => {
    const gs = get().goals;
    return gs.length ? Math.round(gs.reduce((s, g) => s + g.progress, 0) / gs.length) : 0;
  },
}));

export default useGoalStore;
