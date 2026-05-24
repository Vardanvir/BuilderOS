import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useActivityStore from '../../store/activityStore';
import Card, { CardHeader } from '../ui/Card';
import { SectionLoader } from '../ui/Loader';

const fmt = (secs) => {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return h > 0
    ? `${h}h ${String(m).padStart(2, '0')}m`
    : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const scoreColor = (n) => n >= 70 ? '#00e87a' : n >= 40 ? '#00cfff' : '#f59e0b';

const ActivityWidget = () => {
  const { today, sessionActive, sessionSeconds, fetchToday } = useActivityStore();

  useEffect(() => { fetchToday(); }, []); // eslint-disable-line

  if (!today) return <Card><SectionLoader /></Card>;

  const { activeMinutes, focusSessions, distractions, focusScore } = today;

  return (
    <Card>
      <CardHeader
        title="Today's Focus"
        subtitle="Live session tracking"
        action={<Link to="/activity" className="text-xs text-[#00cfff] hover:underline">Details →</Link>}
      />

      {/* Live session indicator */}
      {sessionActive && (
        <div className="flex items-center gap-2 mb-4 px-3 py-2 rounded-lg"
          style={{ background: 'rgba(0,232,122,.08)', border: '1px solid rgba(0,232,122,.2)' }}>
          <span className="w-2 h-2 rounded-full bg-[#00e87a] animate-pulse flex-shrink-0" />
          <span className="text-xs text-[#00e87a] font-mono font-medium">
            Session active — {fmt(sessionSeconds)}
          </span>
        </div>
      )}

      {/* Metrics grid */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Active Time',    value: `${activeMinutes}m`,  color: '#00cfff'  },
          { label: 'Focus Sessions', value: focusSessions,        color: '#7c3aed'  },
          { label: 'Distractions',   value: distractions,         color: '#f59e0b'  },
          { label: 'Focus Score',    value: focusScore,           color: scoreColor(focusScore) },
        ].map((m) => (
          <div key={m.label} className="p-3 rounded-lg" style={{ background: '#0a0a12' }}>
            <p className="section-label mb-1">{m.label}</p>
            <p className="text-xl font-bold font-mono" style={{ color: m.color }}>{m.value}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ActivityWidget;
