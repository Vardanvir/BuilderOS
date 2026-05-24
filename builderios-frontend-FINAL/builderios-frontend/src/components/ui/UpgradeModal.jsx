import { useNavigate } from 'react-router-dom';
import Modal from './Modal';
import Button from './Button';

const FEATURE_LABELS = {
  ai_decisions:       'AI Decision Engine',
  activity_tracker:   'Activity Tracker',
  advanced_analytics: 'Advanced Analytics',
  goals_unlimited:    'Unlimited Goals',
  tasks_unlimited:    'Unlimited Tasks',
  habits_unlimited:   'Unlimited Habits',
};

const PRO_PERKS = [
  'Unlimited goals, tasks & habits',
  'AI Decision Engine with risk analysis',
  'Activity Tracker & focus scoring',
  'Advanced analytics & trends',
  'Priority support',
];

const UpgradeModal = ({ isOpen, onClose, feature }) => {
  const navigate = useNavigate();

  const goToPricing = () => { onClose(); navigate('/pricing'); };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="" size="sm">
      <div className="text-center py-1">
        {/* Icon */}
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mx-auto mb-4"
          style={{ background: 'rgba(0,207,255,.1)', border: '1px solid rgba(0,207,255,.25)' }}>
          ◇
        </div>
        <h2 className="text-base font-bold text-slate-100 mb-1">
          Upgrade to Pro
        </h2>
        {feature && (
          <p className="text-xs text-slate-500 mb-4">
            {FEATURE_LABELS[feature] || 'This feature'} requires a Pro plan.
          </p>
        )}

        {/* Perks */}
        <div className="flex flex-col gap-2 mb-6 text-left">
          {PRO_PERKS.map((p) => (
            <div key={p} className="flex gap-2.5 items-center text-xs text-slate-300">
              <span style={{ color: '#00cfff' }}>✓</span> {p}
            </div>
          ))}
        </div>

        {/* Price */}
        <div className="mb-5 py-3 rounded-lg border border-[#252540]" style={{ background: '#0a0a12' }}>
          <span className="text-3xl font-bold font-mono" style={{ color: '#00cfff' }}>$12</span>
          <span className="text-slate-500 text-sm"> / month</span>
          <p className="text-xs text-slate-600 mt-0.5">or $9/mo billed annually</p>
        </div>

        <div className="flex gap-3">
          <Button variant="ghost" onClick={onClose} className="flex-1">Not now</Button>
          <Button onClick={goToPricing} className="flex-1">Upgrade to Pro →</Button>
        </div>
      </div>
    </Modal>
  );
};

export default UpgradeModal;
