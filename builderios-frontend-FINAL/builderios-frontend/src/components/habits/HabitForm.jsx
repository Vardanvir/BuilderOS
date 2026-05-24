import { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Input from '../ui/Input';
import useGoalStore from '../../store/goalStore';

const CATEGORIES = ['health','work','learning','mindset','fitness','other'];
const CATEGORY_ICON = { health:'♡', work:'⚡', learning:'▲', mindset:'◈', fitness:'◉', other:'⬡' };

const empty = { name: '', description: '', category: 'other', frequency: 'daily', targetDays: 30, goalId: '' };

const HabitForm = ({ isOpen, onClose, onSubmit, initial = null, loading }) => {
  const [form, setForm]     = useState(empty);
  const [errors, setErrors] = useState({});
  const isEdit = !!initial;

  const goals = useGoalStore((s) => s.goals);
  const fetchGoals = useGoalStore((s) => s.fetch);
  useEffect(() => { if (isOpen && !goals.length) fetchGoals({ status: 'active' }); }, [isOpen]); // eslint-disable-line

  useEffect(() => {
    if (isOpen) {
      setForm(initial
        ? { name: initial.name || '', description: initial.description || '',
            category: initial.category || 'other', frequency: initial.frequency || 'daily',
            targetDays: initial.targetDays || 30, goalId: initial.goalId?._id || initial.goalId || '' }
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
    if (!form.name.trim()) e.name = 'Name is required';
    if (form.targetDays < 1 || form.targetDays > 365) e.targetDays = '1–365 days';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({ ...form, goalId: form.goalId || null, targetDays: Number(form.targetDays) });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? 'Edit Habit' : 'New Habit'} size="md">
      <form onSubmit={handleSubmit} noValidate>
        <div className="flex flex-col gap-4">
          <Input
            label="Habit Name *"
            placeholder="e.g. Morning exercise"
            value={form.name}
            onChange={set('name')}
            error={errors.name}
            autoFocus
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Description</label>
            <textarea rows={2} placeholder="Optional details..." value={form.description}
              onChange={set('description')} className="resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Category</label>
              <select value={form.category} onChange={set('category')}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{CATEGORY_ICON[c]} {c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Frequency</label>
              <select value={form.frequency} onChange={set('frequency')}>
                <option value="daily">Daily</option>
                <option value="weekdays">Weekdays</option>
                <option value="weekends">Weekends</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Target Days" type="number" min="1" max="365"
              value={form.targetDays} onChange={set('targetDays')} error={errors.targetDays} />
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Linked Goal</label>
              <select value={form.goalId} onChange={set('goalId')}>
                <option value="">— No goal —</option>
                {goals.map((g) => <option key={g._id} value={g._id}>{g.title}</option>)}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2 border-t border-[#1e1e30]">
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit" loading={loading}>{isEdit ? 'Save Changes' : 'Create Habit'}</Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default HabitForm;
