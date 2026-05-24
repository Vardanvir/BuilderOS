import Badge from '../ui/Badge';
import { Spinner } from '../ui/Loader';
import { useState } from 'react';

const PRIORITY_COLOR = { high: 'red', medium: 'amber', low: 'green' };
const STATUS_COLOR   = { todo: 'gray', in_progress: 'cyan', completed: 'green' };
const STATUS_LABEL   = { todo: 'Todo', in_progress: 'In Progress', completed: 'Done' };
const STATUS_CYCLE   = { todo: 'in_progress', in_progress: 'completed', completed: 'todo' };

const TaskRow = ({ task, onEdit, onDelete, onStatusChange }) => {
  const [cycling, setCycling] = useState(false);

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed';

  const handleCycle = async () => {
    setCycling(true);
    await onStatusChange(task._id, { status: STATUS_CYCLE[task.status] });
    setCycling(false);
  };

  return (
    <tr className="border-b border-[#1e1e30] hover:bg-[#0a0a12] transition-colors group">
      {/* Status toggle */}
      <td className="py-3 pl-4 pr-2 w-8">
        <button
          onClick={handleCycle}
          title={`Mark as ${STATUS_CYCLE[task.status]}`}
          className="w-5 h-5 rounded border-2 flex items-center justify-center transition-all flex-shrink-0"
          style={{
            borderColor: task.status === 'completed' ? '#00e87a' : '#3a3a5c',
            background:  task.status === 'completed' ? 'rgba(0,232,122,.15)' : 'transparent',
          }}
        >
          {cycling ? <Spinner size="sm" className="!w-3 !h-3" /> : task.status === 'completed' ? '✓' : ''}
        </button>
      </td>

      {/* Title */}
      <td className="py-3 px-3 min-w-0">
        <div className="flex flex-col gap-0.5">
          <span
            className={`text-sm font-medium leading-snug ${task.status === 'completed' ? 'line-through text-slate-500' : 'text-slate-100'}`}
          >{task.title}</span>
          {task.description && (
            <span className="text-xs text-slate-500 truncate max-w-xs">{task.description}</span>
          )}
        </div>
      </td>

      {/* Goal */}
      <td className="py-3 px-3 hidden md:table-cell">
        {task.goalId ? (
          <span className="text-xs text-[#00cfff] font-medium truncate max-w-[120px] block">
            ◎ {task.goalId.title}
          </span>
        ) : (
          <span className="text-xs text-slate-600">—</span>
        )}
      </td>

      {/* Priority */}
      <td className="py-3 px-3 hidden sm:table-cell">
        <Badge color={PRIORITY_COLOR[task.priority]}>{task.priority}</Badge>
      </td>

      {/* Status */}
      <td className="py-3 px-3">
        <Badge color={STATUS_COLOR[task.status]}>{STATUS_LABEL[task.status]}</Badge>
      </td>

      {/* Due date */}
      <td className="py-3 px-3 hidden lg:table-cell">
        {task.dueDate ? (
          <span className={`text-xs font-mono ${isOverdue ? 'text-red-400' : 'text-slate-500'}`}>
            {isOverdue ? '⚠ ' : ''}{new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        ) : <span className="text-xs text-slate-600">—</span>}
      </td>

      {/* Actions */}
      <td className="py-3 px-3 pr-4">
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(task)}
            className="text-slate-500 hover:text-slate-200 text-xs px-2 py-1 rounded hover:bg-[#1e1e30] transition-colors"
          >✎</button>
          <button
            onClick={() => onDelete(task._id)}
            className="text-slate-600 hover:text-red-400 text-xs px-2 py-1 rounded hover:bg-[#1e1e30] transition-colors"
          >✕</button>
        </div>
      </td>
    </tr>
  );
};

export default TaskRow;
