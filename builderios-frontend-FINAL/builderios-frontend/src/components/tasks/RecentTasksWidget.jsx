import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useTaskStore from '../../store/taskStore';
import Card, { CardHeader } from '../ui/Card';
import Badge from '../ui/Badge';
import { SectionLoader } from '../ui/Loader';
import EmptyState from '../ui/EmptyState';

const PRIORITY_COLOR = { high: 'red', medium: 'amber', low: 'green' };
const STATUS_LABEL   = { todo: 'Todo', in_progress: 'In Progress', completed: 'Done' };

const RecentTasksWidget = () => {
  const recentTasks   = useTaskStore((s) => s.recentTasks);
  const widgetLoading = useTaskStore((s) => s.widgetLoading);
  const fetchRecent   = useTaskStore((s) => s.fetchRecent);

  useEffect(() => { fetchRecent(); }, []); // eslint-disable-line

  return (
    <Card>
      <CardHeader
        title="Active Tasks"
        subtitle="Todo & in progress"
        action={<Link to="/tasks" className="text-xs text-[#00cfff] hover:underline">View all →</Link>}
      />
      {widgetLoading ? (
        <SectionLoader />
      ) : recentTasks.length === 0 ? (
        <EmptyState
          icon="▦"
          title="No active tasks"
          description="Add a task to get started."
          action={() => (window.location.href = '/tasks')}
          actionLabel="+ Add Task"
        />
      ) : (
        <div className="flex flex-col gap-2.5">
          {recentTasks.map((task) => (
            <div key={task._id} className="flex items-center gap-3 py-1">
              <div
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: task.status === 'in_progress' ? '#00cfff' : '#3a3a5c' }}
              />
              <span className="text-xs text-slate-200 flex-1 truncate">{task.title}</span>
              <Badge color={PRIORITY_COLOR[task.priority]}>{task.priority}</Badge>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default RecentTasksWidget;
