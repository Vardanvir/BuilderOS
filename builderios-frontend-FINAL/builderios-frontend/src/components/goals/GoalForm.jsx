import { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Input from '../ui/Input';

const CATEGORIES = ['business','health','finance','learning','relationships','other'];
const PRIORITIES = [
  { value: 'high', label: '🔴 High' },
  { value: 'med',  label: '🟡 Medium' },
  { value: 'low',  label: '🟢 Low' },
];

const empty = { title: '', description: '', category: 'other', priority: 'med', deadline: '' };

const GoalForm = ({ isOpen, onClose, onSubmit, initial = null, loading }) => {
  const [form, setForm]   = useState(empty);
  const [errors, setErrors] = useState({});
  const isEdit = !!initial;

  useEffect(() => {
    if (isOpen) {
      setForm(initial
        ? { ...initial, deadline: initial.deadline ? initial.deadline.slice(0, 10) : '' }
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
    if (form.deadline && isNaN(Date.parse(form.deadline))) e.deadline = 'Invalid date';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    const payload = { ...form, deadline: form.deadline || null };
    onSubmit(payload);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? 'Edit Goal' : 'New Goal'} size="md">
      <form onSubmit={handleSubmit} noValidate>
        <div className="flex flex-col gap-4">
          <Input
            label="Title *"
            placeholder="e.g. Launch SaaS product"
            value={form.title}
            onChange={set('title')}
            error={errors.title}
            autoFocus
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Description</label>
            <textarea
              rows={3}
              placeholder="What does achieving this goal mean to you?"
              value={form.description}
              onChange={set('description')}
              className="resize-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Category</label>
              <select value={form.category} onChange={set('category')}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Priority</label>
              <select value={form.priority} onChange={set('priority')}>
                {PRIORITIES.map((p) => (
                  <option key={p.value} value={p.value}>{p.label}</option>
                ))}
              </select>
            </div>
          </div>
          <Input
            label="Deadline"
            type="date"
            value={form.deadline}
            onChange={set('deadline')}
            error={errors.deadline}
          />
          <div className="flex justify-end gap-3 pt-2 border-t border-[#1e1e30]">
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit" loading={loading}>
              {isEdit ? 'Save Changes' : 'Create Goal'}
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default GoalForm;
