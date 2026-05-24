import { useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import useActivityStore from '../../store/activityStore';
import Card, { CardHeader } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { SectionLoader } from '../../components/ui/Loader';

const TOOLTIP_STYLE = { background: '#141424', border: '1px solid #252540', borderRadius: 8, fontSize: 12 };
const scoreColor = (n) => n >= 70 ? '#00e87a' : n >= 40 ? '#00cfff' : '#f59e0b';
const scoreLabel = (n) => n >= 70 ? 'great' : n >= 40 ? 'good' : 'low';

const ActivityPage = () => {
  const { today, week, isLoading, sessionActive, sessionSeconds, fetchToday, fetchWeek } = useActivityStore();

  useEffect(() => { fetchToday(); fetchWeek(); }, []); // eslint-disable-line

  if (isLoading || !today) return <SectionLoader />;

  const { activeMinutes, focusSessions, distractions, focusScore, sessions = [] } = today;

  return (
    <div className="max-w-5xl mx-auto animate-[fadeUp_.3s_ease_forwards]">
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <h2 className="page-title">Activity Tracker</h2>
          {sessionActive && (
            <span className="flex items-center gap-1.5 text-xs font-semibold text-[#00e87a] px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(0,232,122,.1)', border: '1px solid rgba(0,232,122,.2)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#00e87a] animate-pulse" />
              Live
            </span>
          )}
        </div>
        <p className="text-slate-500 text-sm mt-0.5">Browser-based session tracking — today's focus data</p>
      </div>

      {/* Today stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
        {[
          { label: 'Active Time',    value: `${activeMinutes}m`,  color: '#00cfff' },
          { label: 'Focus Sessions', value: focusSessions,        color: '#7c3aed' },
          { label: 'Distractions',   value: distractions,         color: '#f59e0b' },
          { label: 'Focus Score',    value: focusScore,           color: scoreColor(focusScore),
            badge: scoreLabel(focusScore) },
        ].map((m) => (
          <div key={m.label} className="card text-center py-4">
            <p className="section-label mb-2">{m.label}</p>
            <p className="text-3xl font-bold font-mono" style={{ color: m.color }}>{m.value}</p>
            {m.badge && <Badge color={focusScore >= 70 ? 'green' : focusScore >= 40 ? 'cyan' : 'amber'} className="mt-2">{m.badge}</Badge>}
          </div>
        ))}
      </div>

      {/* Score formula explainer */}
      <Card className="mb-5 py-3">
        <div className="flex items-center gap-4 flex-wrap text-xs text-slate-500 font-mono">
          <span>Score formula:</span>
          <span><span className="text-[#7c3aed]">focusSessions × 20</span></span>
          <span className="text-slate-600">−</span>
          <span><span className="text-[#f59e0b]">distractions × 5</span></span>
          <span className="text-slate-600">+</span>
          <span><span className="text-[#00cfff]">time bonus (max 20)</span></span>
          <span className="text-slate-600">= max 100</span>
        </div>
      </Card>

      {/* Weekly charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        <Card>
          <CardHeader title="Active Minutes" subtitle="Last 7 days" />
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={week} barSize={26}>
              <XAxis dataKey="label" tick={{ fill: '#3a3a5c', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#3a3a5c', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: 'rgba(255,255,255,.03)' }} />
              <Bar dataKey="activeMinutes" name="Minutes" fill="#00cfff" radius={[4,4,0,0]} fillOpacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <CardHeader title="Focus Score" subtitle="Last 7 days" />
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={week} barSize={26}>
              <XAxis dataKey="label" tick={{ fill: '#3a3a5c', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: '#3a3a5c', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: 'rgba(255,255,255,.03)' }} />
              <Bar dataKey="focusScore" name="Score" fill="#7c3aed" radius={[4,4,0,0]} fillOpacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Today's session log */}
      <Card>
        <CardHeader title="Today's Sessions" subtitle={`${sessions.length} session${sessions.length !== 1 ? 's' : ''} recorded`} />
        {sessions.length === 0 ? (
          <p className="text-xs text-slate-600 py-4 text-center">No sessions recorded today — keep the app open to track</p>
        ) : (
          <div className="flex flex-col gap-2">
            {[...sessions].reverse().map((s, i) => {
              const mins = Math.floor(s.durationSeconds / 60);
              const secs = s.durationSeconds % 60;
              const time = new Date(s.startedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
              return (
                <div key={i} className="flex items-center gap-3 px-3 py-2 rounded-lg"
                  style={{ background: '#0a0a12' }}>
                  <span className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: s.durationSeconds >= 300 ? '#00e87a' : '#3a3a5c' }} />
                  <span className="text-xs text-slate-400 font-mono flex-1">{time}</span>
                  <span className="text-xs font-mono text-slate-300">
                    {mins}m {String(secs).padStart(2, '0')}s
                  </span>
                  <Badge color={s.durationSeconds >= 300 ? 'green' : 'gray'}>
                    {s.durationSeconds >= 300 ? 'focus' : 'short'}
                  </Badge>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
};

export default ActivityPage;
