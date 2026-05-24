import useAuth from '../../hooks/useAuth';
import { useEffect } from 'react';
import Card, { CardHeader } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import RecentGoalsWidget from '../../components/goals/RecentGoalsWidget';
import RecentTasksWidget from '../../components/tasks/RecentTasksWidget';
import HabitStreakWidget from '../../components/habits/HabitStreakWidget';
import ActivityWidget from '../../components/activity/ActivityWidget';
import useAnalyticsStore from '../../store/analyticsStore';
import useActivityStore from '../../store/activityStore';
import OnboardingModal from '../../components/onboarding/OnboardingModal';
import DemoSpotlight from '../../components/onboarding/DemoSpotlight';

const StatCard = ({ label, value, unit = '', color = '#00cfff', delta, icon }) => (
  <Card className="flex flex-col gap-2">
    <div className="flex items-center justify-between">
      <span className="section-label">{label}</span>
      <span className="text-base">{icon}</span>
    </div>
    <div className="flex items-baseline gap-1 mt-1">
      <span className="text-3xl font-bold font-mono tracking-tight" style={{ color }}>
        {value}
      </span>
      {unit && <span className="text-sm text-slate-500">{unit}</span>}
    </div>
    {delta !== undefined && (
      <div className={`text-xs font-mono ${delta >= 0 ? 'text-green-400' : 'text-red-400'}`}>
        {delta >= 0 ? '↑' : '↓'} {Math.abs(delta)}% vs yesterday
      </div>
    )}
  </Card>
);

const PlaceholderWidget = ({ title, subtitle, rows = 3 }) => (
  <Card>
    <CardHeader title={title} subtitle={subtitle} />
    <div className="flex flex-col gap-2">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-[#252540] flex-shrink-0" />
          <div
            className="h-3 bg-[#141424] rounded animate-pulse"
            style={{ width: `${65 + i * 10}%` }}
          />
        </div>
      ))}
    </div>
  </Card>
);

const DashboardPage = () => {
  const { user } = useAuth();
  const { data: analyticsData, fetch: fetchAnalytics } = useAnalyticsStore();
  const { today: activityToday, fetchToday: fetchActivity } = useActivityStore();
  useEffect(() => { fetchAnalytics(); fetchActivity(); }, []); // eslint-disable-line
  const osScore = analyticsData?.productivityScore ?? null;
  const focusMins = activityToday?.activeMinutes ?? null;

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });

  return (
    <>
    <OnboardingModal />
    <div className="max-w-6xl mx-auto animate-[fadeUp_.3s_ease_forwards]">

      {/* Page header */}
      <div className="mb-7">
        <h2 className="text-2xl font-bold text-slate-100 tracking-tight">
          {greeting()}, {user?.name?.split(' ')[0]} 👋
        </h2>
        <p className="text-slate-500 text-sm mt-1">{today}</p>
      </div>

      <DemoSpotlight />      {/* OS Score banner */}
      <div
        className="mb-6 rounded-xl p-5 flex items-center justify-between border"
        style={{
          background: 'linear-gradient(135deg, rgba(0,207,255,.06), rgba(124,58,237,.06))',
          borderColor: 'rgba(0,207,255,.15)',
        }}
      >
        <div>
          <p className="section-label mb-1">BuilderOS Score</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold font-mono" style={{ color: osScore !== null ? (osScore >= 75 ? '#00e87a' : osScore >= 45 ? '#00cfff' : '#f59e0b') : '#3a3a5c' }}>
              {osScore !== null ? osScore : '—'}
            </span>
            <span className="text-slate-500 text-sm">{osScore !== null ? '/ 100' : 'calculating…'}</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">Complete goals, tasks & habits to generate your score</p>
        </div>
        <div className="hidden sm:flex flex-col items-end gap-2">
          <Badge color="cyan">MVP Mode</Badge>
          <p className="text-xs text-slate-600 font-mono">v1.0.0-beta</p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Active Goals"  value={analyticsData?.goals?.active ?? '—'}  icon="◎" color="#7c3aed" />
        <StatCard label="Tasks (7d)"    value={analyticsData?.period?.days7?.task?.done ?? '—'} icon="▦" color="#f59e0b" />
        <StatCard label="Habit Rate"    value={analyticsData?.period?.days7?.habit?.score !== undefined ? `${analyticsData.period.days7.habit.score}%` : '—'} icon="◈" color="#00e87a" />
        <StatCard label="Focus Time" value={focusMins !== null ? focusMins : '—'} unit={focusMins !== null ? 'm' : ''} icon="◉" color="#e040fb" />
      </div>

      {/* Widget grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        <RecentTasksWidget />
        <RecentGoalsWidget />
        <HabitStreakWidget />
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card>
          <CardHeader
            title="AI Insights"
            subtitle="Powered by BuilderOS AI"
            action={<Badge color="cyan">Pro</Badge>}
          />
          <div className="flex flex-col gap-3">
            {[
              { color: '#00cfff',  icon: '⟁', text: 'AI decision engine ready — add your first decision' },
              { color: '#00e87a',  icon: '◈', text: 'Set up habits to start tracking streaks' },
              { color: '#f59e0b',  icon: '▲', text: 'Create your first goal to unlock the OS score' },
            ].map((item, i) => (
              <div
                key={i}
                className="flex gap-3 p-3 rounded-lg"
                style={{ background: '#0a0a12', borderLeft: `2px solid ${item.color}` }}
              >
                <span style={{ color: item.color, flexShrink: 0 }}>{item.icon}</span>
                <span className="text-xs text-slate-400 leading-relaxed">{item.text}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Quick Actions" subtitle="Get started with BuilderOS" />
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Add a Goal',    icon: '◎', to: '/goals',     color: '#7c3aed' },
              { label: 'Add a Task',    icon: '▦', to: '/tasks',     color: '#f59e0b' },
              { label: 'Add a Habit',   icon: '◈', to: '/habits',    color: '#00e87a' },
              { label: 'AI Decision',   icon: '⟁', to: '/decisions', color: '#00cfff' },
            ].map((action) => (
              <a
                key={action.to}
                href={action.to}
                className="flex items-center gap-2.5 p-3 rounded-lg border transition-all hover:-translate-y-0.5"
                style={{
                  background: '#0a0a12',
                  borderColor: '#1e1e30',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = action.color)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#1e1e30')}
              >
                <span style={{ color: action.color, fontSize: 16 }}>{action.icon}</span>
                <span className="text-xs font-medium text-slate-300">{action.label}</span>
              </a>
            ))}
          </div>
        </Card>
        <ActivityWidget />
      </div>
    </div>
    </>
  );
};

export default DashboardPage;
