import { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Input from '../ui/Input';
import useGoalStore from '../../store/goalStore';

const empty = { title: '', description: '', priority: 'medium', status: 'todo', dueDate: '', goalId: '' };

const TaskForm = ({ isOpen, onClose, onSubmit, initial = null, loading }) => {
  const [form, setForm]     = useState(empty);
  const [errors, setErrors] = useState({});
  const isEdit = !!initial;

  // Load goals for the dropdown
  const goals = useGoalStore((s) => s.goals);
  const fetchGoals = useGoalStore((s) => s.fetch);
  useEffect(() => { if (isOpen && !goals.length) fetchGoals({ status: 'active' }); }, [isOpen]); // eslint-disable-line

  useEffect(() => {
    if (isOpen) {
      setForm(initial
        ? {
            title:       initial.title || '',
            description: initial.description || '',
            priority:    initial.priority || 'medium',
            status:      initial.status || 'todo',
            dueDate:     initial.dueDate ? initial.dueDate.slice(0, 10) : '',
            goalId:      initial.goalId?._id || initial.goalId || '',
          }
        : empty
      );
      setErrors({});
    }
  }, [isOpen, initial]);

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({ ...form, goalId: form.goalId || null, dueDate: form.dueDate || null });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? 'Edit Task' : 'New Task'} size="md">
      <form onSubmit={handleSubmit} noValidate>
        <div className="flex flex-col gap-4">
          <Input
            label="Title *"
            placeholder="e.g. Write product spec"
            value={form.title}
            onChange={set('title')}
            error={errors.title}
            autoFocus
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Description</label>
            <textarea
              rows={2}
              placeholder="Optional details..."
              value={form.description}
              onChange={set('description')}
              className="resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Priority</label>
              <select value={form.priority} onChange={set('priority')}>
                <option value="low">🟢 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="high">🔴 High</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Status</label>
              <select value={form.status} onChange={set('status')}>
                <option value="todo">Todo</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Due Date"
              type="date"
              value={form.dueDate}
              onChange={set('dueDate')}
            />
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Linked Goal</label>
              <select value={form.goalId} onChange={set('goalId')}>
                <option value="">— No goal —</option>
                {goals.map((g) => (
                  <option key={g._id} value={g._id}>{g.title}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t border-[#1e1e30]">
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit" loading={loading}>{isEdit ? 'Save Changes' : 'Create Task'}</Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default TaskForm;
