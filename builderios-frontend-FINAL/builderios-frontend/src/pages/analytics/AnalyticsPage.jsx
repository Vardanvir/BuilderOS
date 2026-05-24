import { useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import useAnalyticsStore from '../../store/analyticsStore';
import ScoreRing from '../../components/analytics/ScoreRing';
import Card, { CardHeader } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { SectionLoader } from '../../components/ui/Loader';

// ── Reusable sub-components ───────────────────────────────────────────────
const MetricRow = ({ label, value, max = 100, color = '#00cfff', unit = '' }) => {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className="flex flex-col gap-1.5 mb-3">
      <div className="flex justify-between text-xs">
        <span className="text-slate-400">{label}</span>
        <span className="font-mono" style={{ color }}>{value}{unit}</span>
      </div>
      <div className="w-full bg-[#0a0a12] rounded-full h-1.5 overflow-hidden">
        <div className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
};

const StatTile = ({ label, value, sub, color = '#00cfff' }) => (
  <div className="flex flex-col gap-1 p-4 rounded-lg" style={{ background: '#0a0a12', border: '1px solid #1e1e30' }}>
    <span className="section-label">{label}</span>
    <span className="text-2xl font-bold font-mono" style={{ color }}>{value}</span>
    {sub && <span className="text-xs text-slate-500">{sub}</span>}
  </div>
);

const scoreLabel = (s) => s >= 80 ? 'Excellent' : s >= 60 ? 'Good' : s >= 40 ? 'Fair' : 'Needs work';
const scoreColor = (s) => s >= 75 ? '#00e87a' : s >= 45 ? '#00cfff' : '#f59e0b';

const TOOLTIP_STYLE = { background: '#141424', border: '1px solid #252540', borderRadius: 8, fontSize: 12 };

// ── Page ──────────────────────────────────────────────────────────────────
const AnalyticsPage = () => {
  const { data, isLoading, error, fetch } = useAnalyticsStore();

  useEffect(() => { fetch(); }, []); // eslint-disable-line

  if (isLoading) return <SectionLoader />;

  if (error) return (
    <div className="p-4 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 text-sm">{error}</div>
  );

  if (!data) return null;

  const { productivityScore, period, goals, trend } = data;
  const { days7, days30 } = period;

  return (
    <div className="max-w-6xl mx-auto animate-[fadeUp_.3s_ease_forwards]">
      <div className="mb-6">
        <h2 className="page-title">Analytics Engine</h2>
        <p className="text-slate-500 text-sm mt-0.5">Your productivity intelligence — last 7 days</p>
      </div>

      {/* Top row: Score + metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">

        {/* OS Score card */}
        <Card className="flex flex-col items-center justify-center py-4 gap-2">
          <p className="section-label">OS Productivity Score</p>
          <ScoreRing score={productivityScore} />
          <Badge color={productivityScore >= 75 ? 'green' : productivityScore >= 45 ? 'cyan' : 'amber'}>
            {scoreLabel(productivityScore)}
          </Badge>
          <p className="text-xs text-slate-600 text-center max-w-[180px]">
            Tasks 30% · Habits 30% · Goals 25% · Decisions 15%
          </p>
        </Card>

        {/* 7-day metrics */}
        <Card>
          <CardHeader title="7-Day Metrics" subtitle="This week's performance" />
          <MetricRow label="Task completion" value={days7.task.score} unit="%" color="#00cfff" />
          <MetricRow label="Habit consistency" value={days7.habit.score} unit="%" color="#00e87a" />
          <MetricRow label="Goal progress (avg)" value={goals.score} unit="%" color="#7c3aed" />
          <MetricRow label="Decision activity" value={days7.decision.score} unit="%" color="#f59e0b" />
        </Card>

        {/* Quick stats */}
        <Card>
          <CardHeader title="Snapshot" subtitle="Current totals" />
          <div className="grid grid-cols-2 gap-2">
            <StatTile label="Tasks Done"     value={days7.task.done}        sub={`of ${days7.task.total} this week`}   color="#00cfff" />
            <StatTile label="Active Goals"   value={goals.active}           sub={`${goals.completed} completed`}       color="#7c3aed" />
            <StatTile label="Avg Streak"     value={`${days7.habit.avgStreak}d`} sub="habit streak"                   color="#00e87a" />
            <StatTile label="Decisions"      value={days7.decision.count}   sub="this week"                            color="#f59e0b" />
          </div>
        </Card>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">

        {/* Weekly task bar chart */}
        <Card>
          <CardHeader title="Tasks Completed" subtitle="Daily — last 7 days" />
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={trend} barSize={28}>
              <XAxis dataKey="label" tick={{ fill: '#3a3a5c', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#3a3a5c', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: 'rgba(255,255,255,.03)' }} />
              <Bar dataKey="tasksCompleted" name="Tasks" fill="#00cfff" radius={[4, 4, 0, 0]} fillOpacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Weekly habit line chart */}
        <Card>
          <CardHeader title="Habit Check-ins" subtitle="Daily — last 7 days" />
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={trend}>
              <XAxis dataKey="label" tick={{ fill: '#3a3a5c', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#3a3a5c', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Line type="monotone" dataKey="habitCheckins" name="Check-ins"
                stroke="#00e87a" strokeWidth={2} dot={{ fill: '#00e87a', r: 3 }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* 30-day comparison */}
      <Card>
        <CardHeader title="30-Day Overview" subtitle="Broader trend comparison" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Tasks completed',   v7: days7.task.done,          v30: days30.task.done,          color: '#00cfff', unit: '' },
            { label: 'Task completion %', v7: `${days7.task.score}%`,   v30: `${days30.task.score}%`,   color: '#00cfff', unit: '' },
            { label: 'Habit consistency', v7: `${days7.habit.score}%`,  v30: `${days30.habit.score}%`,  color: '#00e87a', unit: '' },
            { label: 'Decisions made',    v7: days7.decision.count,     v30: days30.decision.count,     color: '#f59e0b', unit: '' },
          ].map((m) => (
            <div key={m.label} className="flex flex-col gap-2 p-3 rounded-lg" style={{ background: '#0a0a12' }}>
              <p className="section-label">{m.label}</p>
              <div className="flex items-end gap-3">
                <div>
                  <p className="text-[10px] text-slate-600 mb-0.5">7 days</p>
                  <p className="text-lg font-bold font-mono" style={{ color: m.color }}>{m.v7}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-600 mb-0.5">30 days</p>
                  <p className="text-lg font-bold font-mono text-slate-400">{m.v30}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default AnalyticsPage;
