import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import useTaskStore from '../../store/taskStore';
import TaskRow from '../../components/tasks/TaskRow';
import TaskForm from '../../components/tasks/TaskForm';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { SectionLoader } from '../../components/ui/Loader';
import Modal from '../../components/ui/Modal';

const STATUS_TABS = [
  { value: '',            label: 'All'         },
  { value: 'todo',        label: 'Todo'        },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed',   label: 'Done'        },
];

const TasksPage = () => {
  const { tasks, isLoading, error, fetch, create, update, delete: del,
          todoCount, inProgressCount, completedCount } = useTaskStore();

  const [statusFilter, setStatusFilter] = useState('');
  const [formOpen,     setFormOpen]     = useState(false);
  const [editing,      setEditing]      = useState(null);
  const [submitting,   setSubmitting]   = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting,     setDeleting]     = useState(false);

  useEffect(() => {
    fetch(statusFilter ? { status: statusFilter } : {});
  }, [statusFilter]); // eslint-disable-line

  const openCreate = () => { setEditing(null); setFormOpen(true); };
  const openEdit   = (task) => { setEditing(task); setFormOpen(true); };
  const closeForm  = () => { setFormOpen(false); setEditing(null); };

  const handleSubmit = async (data) => {
    setSubmitting(true);
    const result = editing ? await update(editing._id, data) : await create(data);
    setSubmitting(false);
    if (result.success) {
      toast.success(editing ? 'Task updated!' : 'Task created!');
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
    result.success ? toast.success('Task deleted') : toast.error(result.message);
  };

  const handleStatusChange = async (id, updates) => {
    const result = await update(id, updates);
    if (!result.success) toast.error(result.message);
  };

  return (
    <div className="max-w-6xl mx-auto animate-[fadeUp_.3s_ease_forwards]">

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="page-title">Task Engine</h2>
          <p className="text-slate-500 text-sm mt-0.5">Manage and track your tasks</p>
        </div>
        <Button onClick={openCreate}>+ New Task</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Todo',        value: todoCount(),        color: '#6e6e9a' },
          { label: 'In Progress', value: inProgressCount(),  color: '#00cfff' },
          { label: 'Completed',   value: completedCount(),   color: '#00e87a' },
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
              statusFilter === tab.value ? 'bg-[#141424] text-slate-100' : 'text-slate-500 hover:text-slate-300'
            }`}
          >{tab.label}</button>
        ))}
      </div>

      {/* Error */}
      {error && (
        <div className="mb-4 p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 text-sm">{error}</div>
      )}

      {/* Table */}
      {isLoading ? (
        <SectionLoader />
      ) : tasks.length === 0 ? (
        <EmptyState
          icon="▦"
          title="No tasks yet"
          description="Add your first task. Link it to a goal to build your life OS."
          action={openCreate}
          actionLabel="+ Create First Task"
        />
      ) : (
        <div className="card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#1e1e30]" style={{ background: '#0a0a12' }}>
                  <th className="py-2.5 pl-4 pr-2 w-8" />
                  <th className="py-2.5 px-3 text-left section-label">Task</th>
                  <th className="py-2.5 px-3 text-left section-label hidden md:table-cell">Goal</th>
                  <th className="py-2.5 px-3 text-left section-label hidden sm:table-cell">Priority</th>
                  <th className="py-2.5 px-3 text-left section-label">Status</th>
                  <th className="py-2.5 px-3 text-left section-label hidden lg:table-cell">Due</th>
                  <th className="py-2.5 px-3 pr-4 w-20" />
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <TaskRow
                    key={task._id}
                    task={task}
                    onEdit={openEdit}
                    onDelete={(id) => setDeleteTarget(id)}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <TaskForm
        isOpen={formOpen}
        onClose={closeForm}
        onSubmit={handleSubmit}
        initial={editing}
        loading={submitting}
      />

      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Task" size="sm">
        <p className="text-sm text-slate-400 mb-5">This task will be permanently deleted.</p>
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button variant="danger" loading={deleting} onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
};

export default TasksPage;
