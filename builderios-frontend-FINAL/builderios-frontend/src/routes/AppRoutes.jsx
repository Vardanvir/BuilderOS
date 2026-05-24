import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicRoute';
import DashboardLayout from '../components/layout/DashboardLayout';

// Auth pages
import LoginPage  from '../pages/auth/LoginPage';
import SignupPage from '../pages/auth/SignupPage';

// App pages
import DashboardPage from '../pages/dashboard/DashboardPage';
import GoalsPage     from '../pages/goals/GoalsPage';
import TasksPage     from '../pages/tasks/TasksPage';
import HabitsPage    from '../pages/habits/HabitsPage';
import DecisionsPage  from '../pages/decisions/DecisionsPage';
import AnalyticsPage  from '../pages/analytics/AnalyticsPage';
import ActivityPage   from '../pages/activity/ActivityPage';
import LandingPage    from '../pages/LandingPage';
import SettingsPage   from '../pages/settings/SettingsPage';

// Placeholder pages (to be replaced module by module)
import PlaceholderPage from '../pages/PlaceholderPage';

const AppRoutes = () => (
  <Routes>
    {/* Root → landing */}
    <Route path="/" element={<LandingPage />} />

    {/* Public */}
    <Route path="/login"  element={<PublicRoute><LoginPage /></PublicRoute>} />
    <Route path="/signup" element={<PublicRoute><SignupPage /></PublicRoute>} />

    {/* Protected app shell */}
    <Route
      element={
        <ProtectedRoute>
          <DashboardLayout />
        </ProtectedRoute>
      }
    >
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/goals"     element={<GoalsPage />} />
      <Route path="/tasks"     element={<TasksPage />} />
      <Route path="/habits"    element={<HabitsPage />} />
      <Route path="/decisions" element={<DecisionsPage />} />
      <Route path="/activity"  element={<ActivityPage />} />
      <Route path="/analytics" element={<AnalyticsPage />} />
      <Route path="/pricing"   element={<PlaceholderPage icon="◇" title="Upgrade to Pro"   desc="Unlock the full BuilderOS — AI decisions, activity tracking, and more." />} />
      <Route path="/settings"  element={<SettingsPage />} />
    </Route>

    {/* 404 */}
    <Route path="*" element={<Navigate to="/dashboard" replace />} />
  </Routes>
);

export default AppRoutes;
