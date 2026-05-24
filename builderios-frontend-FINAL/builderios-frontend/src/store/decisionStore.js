import { create } from 'zustand';
import { decisionService } from '../services/decision.service';

const useDecisionStore = create((set) => ({
  history:    [],
  current:    null,   // last analyzed result shown in UI
  isAnalyzing: false,
  isLoading:  false,
  error:      null,

  analyze: async (problem, context) => {
    set({ isAnalyzing: true, error: null, current: null });
    try {
      const { data } = await decisionService.analyze({ problem, context });
      const decision = data.data.decision;
      set((s) => ({
        current: decision,
        history: [decision, ...s.history].slice(0, 50),
        isAnalyzing: false,
      }));
      return { success: true, decision };
    } catch (err) {
      set({ error: err.displayMessage || 'Analysis failed', isAnalyzing: false });
      return { success: false, message: err.displayMessage };
    }
  },

  fetchHistory: async () => {
    set({ isLoading: true });
    try {
      const { data } = await decisionService.getHistory();
      set({ history: data.data.decisions, isLoading: false });
    } catch (_) { set({ isLoading: false }); }
  },

  updateOutcome: async (id, outcome) => {
    try {
      await decisionService.updateOutcome(id, outcome);
      set((s) => ({
        history: s.history.map((d) => (d._id === id ? { ...d, outcome } : d)),
        current: s.current?._id === id ? { ...s.current, outcome } : s.current,
      }));
    } catch (_) {}
  },

  delete: async (id) => {
    try {
      await decisionService.delete(id);
      set((s) => ({
        history: s.history.filter((d) => d._id !== id),
        current: s.current?._id === id ? null : s.current,
      }));
      return { success: true };
    } catch (err) {
      return { success: false, message: err.displayMessage };
    }
  },

  clearCurrent: () => set({ current: null }),
}));

export default useDecisionStore;
