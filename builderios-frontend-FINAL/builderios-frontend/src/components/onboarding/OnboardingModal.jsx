import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

const STEPS = [
  { icon: '◎', label: 'Create your first Goal',  to: '/goals',     color: '#7c3aed' },
  { icon: '▦', label: 'Add a Task to that goal', to: '/tasks',     color: '#f59e0b' },
  { icon: '◈', label: 'Set up a daily Habit',    to: '/habits',    color: '#00e87a' },
  { icon: '⟁', label: 'Run an AI Decision',      to: '/decisions', color: '#00cfff' },
];

const SEEN_KEY = 'bos_onboarding_seen';

const OnboardingModal = () => {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (!sessionStorage.getItem(SEEN_KEY)) {
      // Slight delay so dashboard renders first
      const t = setTimeout(() => setOpen(true), 800);
      return () => clearTimeout(t);
    }
  }, []);

  const dismiss = () => {
    sessionStorage.setItem(SEEN_KEY, '1');
    setOpen(false);
  };

  const goTo = (to) => { dismiss(); navigate(to); };

  if (step === 0) {
    return (
      <Modal isOpen={open} onClose={dismiss} size="md">
        <div className="text-center pb-2">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-black font-bold text-2xl mx-auto mb-4"
            style={{ background: '#00cfff' }}>B</div>
          <h2 className="text-lg font-bold text-slate-100 mb-2">Welcome to BuilderOS 🚀</h2>
          <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-xs mx-auto">
            Your AI-powered operating system for life and work. Let's set up your OS in 4 quick steps.
          </p>
          <div className="flex flex-col gap-2 mb-6">
            {STEPS.map((s, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3 rounded-lg text-left"
                style={{ background: '#0a0a12', border: '1px solid #1e1e30' }}>
                <span className="text-lg flex-shrink-0" style={{ color: s.color }}>{s.icon}</span>
                <span className="text-sm text-slate-300">{s.label}</span>
                <span className="ml-auto text-xs text-slate-600 font-mono">step {i + 1}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={dismiss} className="flex-1">Skip for now</Button>
            <Button onClick={() => setStep(1)} className="flex-1">Start Setup →</Button>
          </div>
        </div>
      </Modal>
    );
  }

  const current = STEPS[step - 1];

  return (
    <Modal isOpen={open} onClose={dismiss} size="sm">
      <div className="text-center py-2">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mx-auto mb-4"
          style={{ background: `${current.color}18`, border: `1px solid ${current.color}40` }}>
          {current.icon}
        </div>
        <p className="text-[11px] font-mono text-slate-500 mb-1">STEP {step} OF {STEPS.length}</p>
        <h3 className="text-base font-bold text-slate-100 mb-2">{current.label}</h3>
        <div className="flex gap-1 justify-center mb-6">
          {STEPS.map((_, i) => (
            <div key={i} className="h-1 rounded-full transition-all" style={{ width: 28, background: i < step ? current.color : '#252540' }} />
          ))}
        </div>
        <div className="flex gap-3">
          {step < STEPS.length
            ? <><Button variant="ghost" onClick={() => setStep(step + 1)} className="flex-1">Skip step</Button>
                <Button onClick={() => goTo(current.to)} className="flex-1">Go →</Button></>
            : <><Button variant="ghost" onClick={dismiss} className="flex-1">Done</Button>
                <Button onClick={() => goTo(current.to)} className="flex-1">Finish →</Button></>
          }
        </div>
      </div>
    </Modal>
  );
};

export default OnboardingModal;
