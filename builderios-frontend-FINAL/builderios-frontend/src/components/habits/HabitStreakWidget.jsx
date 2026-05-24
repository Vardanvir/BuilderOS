import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useHabitStore from '../../store/habitStore';
import Card, { CardHeader } from '../ui/Card';
import { SectionLoader } from '../ui/Loader';
import EmptyState from '../ui/EmptyState';

const CATEGORY_ICON = { health:'♡', work:'⚡', learning:'▲', mindset:'◈', fitness:'◉', other:'⬡' };

const HabitStreakWidget = () => {
  const widgetHabits  = useHabitStore((s) => s.widgetHabits);
  const widgetLoading = useHabitStore((s) => s.widgetLoading);
  const fetchWidget   = useHabitStore((s) => s.fetchWidget);
  const checkIn       = useHabitStore((s) => s.checkIn);

  useEffect(() => { fetchWidget(); }, []); // eslint-disable-line

  return (
    <Card>
      <CardHeader
        title="Habit Streaks"
        subtitle="Daily check-ins"
        action={<Link to="/habits" className="text-xs text-[#00cfff] hover:underline">View all →</Link>}
      />
      {widgetLoading ? (
        <SectionLoader />
      ) : widgetHabits.length === 0 ? (
        <EmptyState
          icon="◈"
          title="No habits yet"
          description="Create habits to track your streaks."
          action={() => (window.location.href = '/habits')}
          actionLabel="+ Add Habit"
        />
      ) : (
        <div className="flex flex-col gap-3">
          {widgetHabits.map((h) => (
            <div key={h._id} className="flex items-center gap-3">
              {/* Check-in button */}
              <button
                onClick={() => checkIn(h._id)}
                className="w-6 h-6 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all text-xs"
                style={{
                  borderColor: h.completedToday ? '#00e87a' : '#3a3a5c',
                  background:  h.completedToday ? 'rgba(0,232,122,.15)' : 'transparent',
                  color: '#00e87a',
                }}
                title="Toggle check-in"
              >
                {h.completedToday ? '✓' : ''}
              </button>

              {/* Icon + Name */}
              <span className="text-sm text-slate-500 flex-shrink-0">
                {CATEGORY_ICON[h.category] || '⬡'}
              </span>
              <span className={`text-xs flex-1 truncate ${h.completedToday ? 'text-slate-400 line-through' : 'text-slate-200'}`}>
                {h.name}
              </span>

              {/* Streak */}
              <span className="text-xs font-mono text-amber-400 flex-shrink-0">
                🔥 {h.currentStreak}d
              </span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default HabitStreakWidget;
