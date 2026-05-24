import { create } from 'zustand';
import { taskService } from '../services/task.service';

const useTaskStore = create((set, get) => ({
  tasks:        [],
  recentTasks:  [],   // dashboard widget (todo + in_progress, max 5)
  isLoading:    false,
  widgetLoading: false,
  error:        null,

  fetch: async (params = {}) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await taskService.getAll(params);
      set({ tasks: data.data.tasks, isLoading: false });
    } catch (err) {
      set({ error: err.displayMessage || 'Failed to load tasks', isLoading: false });
    }
  },

  fetchRecent: async () => {
    set({ widgetLoading: true });
    try {
      const { data } = await taskService.getAll({ sort: '-createdAt' });
      const active = data.data.tasks.filter((t) => t.status !== 'completed').slice(0, 5);
      set({ recentTasks: active, widgetLoading: false });
    } catch (_) {
      set({ widgetLoading: false });
    }
  },

  create: async (formData) => {
    try {
      const { data } = await taskService.create(formData);
      const task = data.data.task;
      set((s) => ({
        tasks: [task, ...s.tasks],
        recentTasks: task.status !== 'completed'
          ? [task, ...s.recentTasks].slice(0, 5)
          : s.recentTasks,
      }));
      return { success: true, task };
    } catch (err) {
      return { success: false, message: err.displayMessage || 'Failed to create task' };
    }
  },

  update: async (id, updates) => {
    try {
      const { data } = await taskService.update(id, updates);
      const updated = data.data.task;
      set((s) => ({
        tasks: s.tasks.map((t) => (t._id === id ? updated : t)),
        recentTasks: s.recentTasks
          .map((t) => (t._id === id ? updated : t))
          .filter((t) => t.status !== 'completed')
          .slice(0, 5),
      }));
      return { success: true, task: updated };
    } catch (err) {
      return { success: false, message: err.displayMessage || 'Failed to update task' };
    }
  },

  delete: async (id) => {
    try {
      await taskService.delete(id);
      set((s) => ({
        tasks: s.tasks.filter((t) => t._id !== id),
        recentTasks: s.recentTasks.filter((t) => t._id !== id),
      }));
      return { success: true };
    } catch (err) {
      return { success: false, message: err.displayMessage || 'Failed to delete task' };
    }
  },

  // Derived
  todoCount:       () => get().tasks.filter((t) => t.status === 'todo').length,
  inProgressCount: () => get().tasks.filter((t) => t.status === 'in_progress').length,
  completedCount:  () => get().tasks.filter((t) => t.status === 'completed').length,
}));

export default useTaskStore;
