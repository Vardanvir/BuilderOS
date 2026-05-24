import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authService } from '../services/auth.service';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user:          null,
      isAuthenticated: false,
      isLoading:     false,
      isInitialized: false,

      // ── Actions ─────────────────────────────────────────────────────────
      signup: async (formData) => {
        set({ isLoading: true });
        try {
          const { data } = await authService.signup(formData);
          const { user, accessToken } = data.data;
          sessionStorage.setItem('accessToken', accessToken);
          set({ user, isAuthenticated: true, isLoading: false });
          return { success: true };
        } catch (err) {
          set({ isLoading: false });
          return { success: false, message: err.displayMessage || 'Signup failed' };
        }
      },

      login: async (formData) => {
        set({ isLoading: true });
        try {
          const { data } = await authService.login(formData);
          const { user, accessToken } = data.data;
          sessionStorage.setItem('accessToken', accessToken);
          set({ user, isAuthenticated: true, isLoading: false });
          return { success: true };
        } catch (err) {
          set({ isLoading: false });
          return { success: false, message: err.displayMessage || 'Login failed' };
        }
      },

      logout: async () => {
        try { await authService.logout(); } catch (_) {}
        sessionStorage.removeItem('accessToken');
        set({ user: null, isAuthenticated: false });
      },

      // Called once on app boot to restore session via refresh cookie
      initialize: async () => {
        if (get().isInitialized) return;
        try {
          const { data } = await authService.refresh();
          sessionStorage.setItem('accessToken', data.data.accessToken);
          const me = await authService.getMe();
          set({ user: me.data.data.user, isAuthenticated: true });
        } catch (_) {
          set({ user: null, isAuthenticated: false });
        } finally {
          set({ isInitialized: true });
        }
      },

      updateUser: (patch) =>
        set((state) => ({ user: { ...state.user, ...patch } })),
    }),
    {
      name: 'bos-auth',
      // Only persist non-sensitive user data — NOT the token
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

export default useAuthStore;
