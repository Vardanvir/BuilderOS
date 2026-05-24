import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import useHabitStore from '../../store/habitStore';
import HabitCard from '../../components/habits/HabitCard';
import HabitForm from '../../components/habits/HabitForm';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { SectionLoader } from '../../components/ui/Loader';
import Modal from '../../components/ui/Modal';

const HabitsPage = () => {
  const { habits, isLoading, error, fetch, create, update, checkIn, delete: del,
          completedTodayCount, totalActive } = useHabitStore();

  const [formOpen,     setFormOpen]     = useState(false);
  const [editing,      setEditing]      = useState(null);
  const [submitting,   setSubmitting]   = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting,     setDeleting]     = useState(false);

  useEffect(() => { fetch(); }, []); // eslint-disable-line

  const openCreate = () => { setEditing(null); setFormOpen(true); };
  const openEdit   = (h) => { setEditing(h); setFormOpen(true); };
  const closeForm  = () => { setFormOpen(false); setEditing(null); };

  const handleSubmit = async (data) => {
    setSubmitting(true);
    const result = editing ? await update(editing._id, data) : await create(data);
    setSubmitting(false);
    if (result.success) {
      toast.success(editing ? 'Habit updated!' : 'Habit created!');
      closeForm();
    } else {
      toast.error(result.message);
    }
  };

  const handleCheckIn = async (id) => {
    const result = await checkIn(id);
    if (result.success) {
      toast.success(result.completedToday ? '🔥 Habit completed!' : 'Check-in removed');
    } else {
      toast.error(result.message);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    const result = await del(deleteTarget);
    setDeleting(false);
    setDeleteTarget(null);
    result.success ? toast.success('Habit deleted') : toast.error(result.message);
  };

  const todayPct = habits.length
    ? Math.round((completedTodayCount() / habits.length) * 100)
    : 0;

  return (
    <div className="max-w-6xl mx-auto animate-[fadeUp_.3s_ease_forwards]">

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="page-title">Habit Intelligence</h2>
          <p className="text-slate-500 text-sm mt-0.5">Build consistency with streak tracking</p>
        </div>
        <Button onClick={openCreate}>+ New Habit</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Active Habits',   value: totalActive(),          color: '#00cfff' },
          { label: "Done Today",      value: completedTodayCount(),  color: '#00e87a' },
          { label: "Today's Rate",    value: `${todayPct}%`,         color: '#7c3aed' },
        ].map((s) => (
          <div key={s.label} className="card text-center py-4">
            <div className="text-2xl font-bold font-mono" style={{ color: s.color }}>{s.value}</div>
            <div className="section-label mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Today's progress banner */}
      {habits.length > 0 && (
        <div className="card mb-6 py-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">Today's completion</span>
            <span className="text-xs font-mono text-[#00cfff]">{completedTodayCount()}/{habits.length}</span>
          </div>
          <div className="w-full bg-[#0a0a12] rounded-full h-2 overflow-hidden">
            <div className="h-full rounded-full transition-all duration-700"
              style={{ width: `${todayPct}%`, background: todayPct === 100 ? '#00e87a' : '#00cfff' }} />
          </div>
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 text-sm">{error}</div>
      )}

      {isLoading ? (
        <SectionLoader />
      ) : habits.length === 0 ? (
        <EmptyState
          icon="◈"
          title="No habits yet"
          description="Start tracking daily habits. Link them to goals to build your life OS."
          action={openCreate}
          actionLabel="+ Create First Habit"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {habits.map((habit) => (
            <HabitCard
              key={habit._id}
              habit={habit}
              onCheckIn={handleCheckIn}
              onEdit={openEdit}
              onDelete={(id) => setDeleteTarget(id)}
            />
          ))}
        </div>
      )}

      <HabitForm
        isOpen={formOpen}
        onClose={closeForm}
        onSubmit={handleSubmit}
        initial={editing}
        loading={submitting}
      />

      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Habit" size="sm">
        <p className="text-sm text-slate-400 mb-5">
          This habit and all its history will be permanently deleted.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button variant="danger" loading={deleting} onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
};

export default HabitsPage;
