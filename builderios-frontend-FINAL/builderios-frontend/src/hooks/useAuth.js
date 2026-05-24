import useAuthStore from '../store/authStore';

// Single hook to access everything auth-related
const useAuth = () => {
  const user           = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading      = useAuthStore((s) => s.isLoading);
  const isInitialized  = useAuthStore((s) => s.isInitialized);
  const login          = useAuthStore((s) => s.login);
  const signup         = useAuthStore((s) => s.signup);
  const logout         = useAuthStore((s) => s.logout);
  const initialize     = useAuthStore((s) => s.initialize);

  return { user, isAuthenticated, isLoading, isInitialized, login, signup, logout, initialize };
};

export default useAuth;
