import { useState } from 'react';
import Badge from '../ui/Badge';
import { Spinner } from '../ui/Loader';

const CATEGORY_ICON  = { health:'♡', work:'⚡', learning:'▲', mindset:'◈', fitness:'◉', other:'⬡' };
const CATEGORY_COLOR = { health:'red', work:'cyan', learning:'amber', mindset:'purple', fitness:'green', other:'gray' };

// Build a 28-day grid from log data
const buildGrid = (log) => {
  const days = [];
  for (let i = 27; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const entry = log.find((e) => e.date === key);
    days.push({ key, done: entry?.done ?? false });
  }
  return days;
};

const HabitCard = ({ habit, onCheckIn, onEdit, onDelete }) => {
  const [loading, setLoading] = useState(false);
  const grid = buildGrid(habit.log || []);
  const pct  = Math.min(100, Math.round((habit.currentStreak / habit.targetDays) * 100));

  const handleCheckIn = async () => {
    setLoading(true);
    await onCheckIn(habit._id);
    setLoading(false);
  };

  return (
    <div
      className="card flex flex-col gap-4 transition-all duration-200 hover:-translate-y-0.5"
      style={{ borderColor: habit.completedToday ? 'rgba(0,232,122,.25)' : '#1e1e30' }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-base flex-shrink-0"
            style={{
              background: habit.completedToday ? 'rgba(0,232,122,.12)' : '#0a0a12',
              border: `1px solid ${habit.completedToday ? 'rgba(0,232,122,.3)' : '#252540'}`,
            }}
          >
            {CATEGORY_ICON[habit.category] || '⬡'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-100 truncate">{habit.name}</p>
            <p className="text-xs text-slate-500 mt-0.5 font-mono capitalize">{habit.frequency}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <button onClick={() => onEdit(habit)}
            className="text-slate-500 hover:text-slate-200 text-xs px-2 py-1 rounded hover:bg-[#1e1e30] transition-colors">✎</button>
          <button onClick={() => onDelete(habit._id)}
            className="text-slate-600 hover:text-red-400 text-xs px-2 py-1 rounded hover:bg-[#1e1e30] transition-colors">✕</button>
        </div>
      </div>

      {/* Streak + goal */}
      <div className="flex items-center gap-2 flex-wrap">
        <Badge color="amber">🔥 {habit.currentStreak}d streak</Badge>
        {habit.longestStreak > 0 && (
          <Badge color="gray">Best {habit.longestStreak}d</Badge>
        )}
        <Badge color={CATEGORY_COLOR[habit.category]}>{habit.category}</Badge>
        {habit.goalId && (
          <Badge color="purple">◎ {habit.goalId.title || 'Goal'}</Badge>
        )}
      </div>

      {/* Progress to target */}
      <div>
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-slate-500">Target: {habit.targetDays}d</span>
          <span className="text-[#00cfff] font-mono">{pct}%</span>
        </div>
        <div className="w-full bg-[#0a0a12] rounded-full h-1.5 overflow-hidden">
          <div className="h-full rounded-full transition-all duration-500"
            style={{ width: `${pct}%`, background: pct >= 100 ? '#00e87a' : '#7c3aed' }} />
        </div>
      </div>

      {/* 28-day heatmap */}
      <div>
        <p className="section-label mb-2">28-day activity</p>
        <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(28, 1fr)' }}>
          {grid.map((d) => (
            <div
              key={d.key}
              title={d.key}
              className="rounded-sm transition-colors"
              style={{
                aspectRatio: '1',
                background: d.done ? '#00e87a' : '#141424',
                border: `1px solid ${d.done ? 'rgba(0,232,122,.2)' : '#1e1e30'}`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Check-in button */}
      <button
        onClick={handleCheckIn}
        disabled={loading}
        className="w-full py-2 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2"
        style={{
          background: habit.completedToday ? 'rgba(0,232,122,.1)' : 'rgba(0,207,255,.08)',
          border: `1px solid ${habit.completedToday ? 'rgba(0,232,122,.3)' : 'rgba(0,207,255,.2)'}`,
          color: habit.completedToday ? '#00e87a' : '#00cfff',
        }}
      >
        {loading
          ? <Spinner size="sm" />
          : habit.completedToday
            ? '✓ Completed Today'
            : '○ Mark Complete'}
      </button>
    </div>
  );
};

export default HabitCard;
