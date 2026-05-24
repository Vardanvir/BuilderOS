import { useState } from 'react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

const PRIORITY_COLOR = { high: 'red', med: 'amber', low: 'green' };
const STATUS_COLOR   = { active: 'cyan', completed: 'green', paused: 'gray' };
const CATEGORY_ICON  = { business:'◈', health:'♡', finance:'◇', learning:'▲', relationships:'○', other:'⬡' };

const GoalCard = ({ goal, onEdit, onDelete, onProgressUpdate }) => {
  const [progInput, setProgInput] = useState(false);
  const [progVal,   setProgVal]   = useState(goal.progress);
  const [saving,    setSaving]    = useState(false);

  const deadlineStr = goal.deadline
    ? new Date(goal.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : null;

  const isOverdue = goal.deadline && new Date(goal.deadline) < new Date() && goal.status === 'active';

  const saveProgress = async () => {
    setSaving(true);
    await onProgressUpdate(goal._id, Number(progVal));
    setSaving(false);
    setProgInput(false);
  };

  return (
    <div
      className="card flex flex-col gap-4 transition-all duration-200 hover:-translate-y-0.5"
      style={{ borderColor: goal.priority === 'high' ? 'rgba(0,207,255,.2)' : '#1e1e30' }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <span className="text-lg text-slate-500 flex-shrink-0 mt-0.5">
            {CATEGORY_ICON[goal.category] || '⬡'}
          </span>
          <div className="min-w-0">
            <h3 className="font-semibold text-slate-100 text-sm leading-snug truncate">{goal.title}</h3>
            {goal.description && (
              <p className="text-xs text-slate-500 mt-0.5 line-clamp-2 leading-relaxed">{goal.description}</p>
            )}
          </div>
        </div>
        <div className="flex gap-1.5 flex-shrink-0">
          <button
            onClick={() => onEdit(goal)}
            className="text-slate-500 hover:text-slate-200 transition-colors text-xs px-2 py-1 rounded hover:bg-[#1e1e30]"
          >✎</button>
          <button
            onClick={() => onDelete(goal._id)}
            className="text-slate-600 hover:text-red-400 transition-colors text-xs px-2 py-1 rounded hover:bg-[#1e1e30]"
          >✕</button>
        </div>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-1.5">
        <Badge color={PRIORITY_COLOR[goal.priority]}>{goal.priority}</Badge>
        <Badge color={STATUS_COLOR[goal.status]}>{goal.status}</Badge>
        <Badge color="gray">{goal.category}</Badge>
        {deadlineStr && (
          <Badge color={isOverdue ? 'red' : 'gray'}>
            {isOverdue ? '⚠ ' : ''}Due {deadlineStr}
          </Badge>
        )}
      </div>

      {/* Progress */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-slate-500">Progress</span>
          {progInput ? (
            <div className="flex items-center gap-2">
              <input
                type="number" min="0" max="100"
                value={progVal}
                onChange={(e) => setProgVal(e.target.value)}
                className="w-16 text-xs text-center py-0.5 px-1"
                style={{ padding: '2px 6px', fontSize: 12 }}
              />
              <Button size="sm" loading={saving} onClick={saveProgress} style={{ padding: '2px 10px', fontSize: 11 }}>✓</Button>
              <button onClick={() => setProgInput(false)} className="text-slate-500 hover:text-slate-300 text-xs">✕</button>
            </div>
          ) : (
            <button
              onClick={() => { setProgVal(goal.progress); setProgInput(true); }}
              className="text-xs text-[#00cfff] hover:underline font-mono"
            >{goal.progress}%</button>
          )}
        </div>
        <div className="w-full bg-[#0a0a12] rounded-full h-1.5 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${goal.progress}%`,
              background: goal.progress >= 100 ? '#00e87a' : goal.priority === 'high' ? '#00cfff' : '#7c3aed',
            }}
          />
        </div>
      </div>

      {/* Milestones */}
      {goal.milestones?.length > 0 && (
        <div className="border-t border-[#1e1e30] pt-3">
          <p className="section-label mb-2">Milestones</p>
          <div className="flex flex-col gap-1.5">
            {goal.milestones.map((m) => (
              <div key={m._id} className="flex items-center gap-2 text-xs text-slate-400">
                <span style={{ color: m.done ? '#00e87a' : '#3a3a5c' }}>{m.done ? '✓' : '○'}</span>
                <span style={{ textDecoration: m.done ? 'line-through' : 'none', color: m.done ? '#4a4a6a' : 'inherit' }}>
                  {m.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GoalCard;
