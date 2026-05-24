import { create } from 'zustand';
import { analyticsService } from '../services/analytics.service';

const useAnalyticsStore = create((set) => ({
  data:      null,
  isLoading: false,
  error:     null,

  fetch: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await analyticsService.getSummary();
      set({ data: data.data, isLoading: false });
    } catch (err) {
      set({ error: err.displayMessage || 'Failed to load analytics', isLoading: false });
    }
  },
}));

export default useAnalyticsStore;
