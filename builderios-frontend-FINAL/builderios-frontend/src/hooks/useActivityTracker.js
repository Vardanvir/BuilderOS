import { useEffect, useRef } from 'react';
import useActivityStore from '../store/activityStore';
import useAuth from './useAuth';

/**
 * Mounts once in the app shell (DashboardLayout).
 * - Starts a session when the user is authenticated and the page is visible.
 * - Ends + saves the session when page hides or unmounts.
 * - Counts visibility-hidden events as distractions.
 * - Ticks sessionSeconds every second for live display.
 */
const useActivityTracker = () => {
  const { isAuthenticated } = useAuth();
  const { startSession, endSession, addDistraction, tickSession, sessionActive } = useActivityStore();
  const tickRef = useRef(null);

  // Tick timer
  useEffect(() => {
    if (sessionActive) {
      tickRef.current = setInterval(tickSession, 1000);
    } else {
      clearInterval(tickRef.current);
    }
    return () => clearInterval(tickRef.current);
  }, [sessionActive, tickSession]);

  useEffect(() => {
    if (!isAuthenticated) return;

    // Start initial session
    startSession();

    const handleVisibility = () => {
      if (document.hidden) {
        addDistraction();
        endSession();        // save what we have so far
      } else {
        startSession();      // resume on return
      }
    };

    const handleBeforeUnload = () => { endSession(); };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      endSession();
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [isAuthenticated]); // eslint-disable-line
};

export default useActivityTracker;
