import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import useGoalStore from '../../store/goalStore';
import GoalCard from '../../components/goals/GoalCard';
import GoalForm from '../../components/goals/GoalForm';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { SectionLoader } from '../../components/ui/Loader';
import Modal from '../../components/ui/Modal';

const STATUS_TABS = [
  { value: '',          label: 'All'       },
  { value: 'active',    label: 'Active'    },
  { value: 'completed', label: 'Completed' },
  { value: 'paused',    label: 'Paused'    },
];

const GoalsPage = () => {
  const { goals, isLoading, error, fetch, create, update, delete: del, updateProgress,
          activeCount, completedCount, avgProgress } = useGoalStore();

  const [statusFilter, setStatusFilter] = useState('');
  const [formOpen,     setFormOpen]     = useState(false);
  const [editing,      setEditing]      = useState(null);   // goal obj or null
  const [submitting,   setSubmitting]   = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);   // goal id
  const [deleting,     setDeleting]     = useState(false);

  useEffect(() => {
    fetch(statusFilter ? { status: statusFilter } : {});
  }, [statusFilter]); // eslint-disable-line

  const openCreate = () => { setEditing(null); setFormOpen(true); };
  const openEdit   = (goal) => { setEditing(goal); setFormOpen(true); };
  const closeForm  = () => { setFormOpen(false); setEditing(null); };

  const handleSubmit = async (data) => {
    setSubmitting(true);
    const result = editing
      ? await update(editing._id, data)
      : await create(data);
    setSubmitting(false);
    if (result.success) {
      toast.success(editing ? 'Goal updated!' : 'Goal created!');
      closeForm();
    } else {
      toast.error(result.message);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    const result = await del(deleteTarget);
    setDeleting(false);
    setDeleteTarget(null);
    if (result.success) toast.success('Goal deleted');
    else toast.error(result.message);
  };

  const handleProgress = async (id, progress) => {
    const result = await updateProgress(id, progress);
    if (!result.success) toast.error(result.message || 'Update failed');
    else toast.success('Progress updated');
  };

  // Stats
  const active    = activeCount();
  const completed = completedCount();
  const avgProg   = avgProgress();

  return (
    <div className="max-w-6xl mx-auto animate-[fadeUp_.3s_ease_forwards]">

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="page-title">Goals Engine</h2>
          <p className="text-slate-500 text-sm mt-0.5">Hierarchical goals connected to your life OS</p>
        </div>
        <Button onClick={openCreate}>+ New Goal</Button>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Active',     value: active,    color: '#00cfff' },
          { label: 'Completed',  value: completed,  color: '#00e87a' },
          { label: 'Avg Progress', value: `${avgProg}%`, color: '#7c3aed' },
        ].map((s) => (
          <div key={s.label} className="card text-center py-4">
            <div className="text-2xl font-bold font-mono" style={{ color: s.color }}>{s.value}</div>
            <div className="section-label mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 mb-5 p-1 rounded-lg w-fit" style={{ background: '#0a0a12' }}>
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setStatusFilter(tab.value)}
            className={`px-4 py-1.5 rounded text-xs font-semibold transition-all ${
              statusFilter === tab.value
                ? 'bg-[#141424] text-slate-100 shadow'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Error state */}
      {error && (
        <div className="mb-4 p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Goals grid */}
      {isLoading ? (
        <SectionLoader />
      ) : goals.length === 0 ? (
        <EmptyState
          icon="◎"
          title="No goals yet"
          description="Create your first goal to start building your life OS. Break it down into milestones and track your progress."
          action={openCreate}
          actionLabel="+ Create First Goal"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {goals.map((goal) => (
            <GoalCard
              key={goal._id}
              goal={goal}
              onEdit={openEdit}
              onDelete={(id) => setDeleteTarget(id)}
              onProgressUpdate={handleProgress}
            />
          ))}
        </div>
      )}

      {/* Create / Edit form */}
      <GoalForm
        isOpen={formOpen}
        onClose={closeForm}
        onSubmit={handleSubmit}
        initial={editing}
        loading={submitting}
      />

      {/* Delete confirm */}
      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete Goal"
        size="sm"
      >
        <p className="text-sm text-slate-400 mb-5">
          This goal will be permanently deleted. This action cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button variant="danger" loading={deleting} onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
};

export default GoalsPage;
