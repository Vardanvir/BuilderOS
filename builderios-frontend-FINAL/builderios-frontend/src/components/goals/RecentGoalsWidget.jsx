import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useGoalStore from '../../store/goalStore';
import Card, { CardHeader } from '../ui/Card';
import Badge from '../ui/Badge';
import { SectionLoader } from '../ui/Loader';
import EmptyState from '../ui/EmptyState';

const PRIORITY_COLOR = { high: 'red', med: 'amber', low: 'green' };

const RecentGoalsWidget = () => {
  const recentGoals  = useGoalStore((s) => s.recentGoals);
  const widgetLoading = useGoalStore((s) => s.widgetLoading);
  const fetchRecent  = useGoalStore((s) => s.fetchRecent);

  useEffect(() => { fetchRecent(); }, []); // eslint-disable-line

  return (
    <Card>
      <CardHeader
        title="Active Goals"
        subtitle="Your current objectives"
        action={
          <Link to="/goals" className="text-xs text-[#00cfff] hover:underline">
            View all →
          </Link>
        }
      />
      {widgetLoading ? (
        <SectionLoader />
      ) : recentGoals.length === 0 ? (
        <EmptyState
          icon="◎"
          title="No active goals"
          description="Create your first goal to get started."
          action={() => (window.location.href = '/goals')}
          actionLabel="+ Add Goal"
        />
      ) : (
        <div className="flex flex-col gap-4">
          {recentGoals.map((goal) => (
            <div key={goal._id} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-200 truncate">{goal.title}</span>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <Badge color={PRIORITY_COLOR[goal.priority]}>{goal.priority}</Badge>
                  <span className="text-xs font-mono text-[#00cfff]">{goal.progress}%</span>
                </div>
              </div>
              <div className="w-full bg-[#0a0a12] rounded-full h-1.5 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${goal.progress}%`,
                    background: goal.priority === 'high' ? '#00cfff' : '#7c3aed',
                    minWidth: goal.progress > 0 ? '4px' : '0',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default RecentGoalsWidget;
