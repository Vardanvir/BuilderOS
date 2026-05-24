import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import ToastProvider from './components/ui/ToastProvider';
import useAuth from './hooks/useAuth';

const AuthEventHandler = () => {
  const { logout } = useAuth();
  useEffect(() => {
    const handler = () => logout();
    window.addEventListener('auth:logout', handler);
    return () => window.removeEventListener('auth:logout', handler);
  }, [logout]);
  return null;
};

const SessionRestorer = () => {
  const { initialize } = useAuth();
  useEffect(() => { initialize(); }, [initialize]);
  return null;
};

const App = () => (
  <BrowserRouter>
    <SessionRestorer />
    <AuthEventHandler />
    <AppRoutes />
    <ToastProvider />
  </BrowserRouter>
);

export default App;
