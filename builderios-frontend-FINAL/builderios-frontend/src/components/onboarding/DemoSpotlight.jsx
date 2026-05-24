import { useState } from 'react';
import { Link } from 'react-router-dom';

const SPOTS = [
  { icon:'◎', color:'#7c3aed', title:'Start with a Goal',   desc:'Create your first goal and break it into milestones. Everything else connects to it.', to:'/goals',     cta:'Add Goal' },
  { icon:'▦', color:'#f59e0b', title:'Add your first Task', desc:'Tasks linked to goals contribute to your OS score daily.',                              to:'/tasks',     cta:'Add Task' },
  { icon:'◈', color:'#00e87a', title:'Set a daily Habit',   desc:'Even one habit tracked consistently will move your score significantly.',               to:'/habits',    cta:'Add Habit' },
  { icon:'⟁', color:'#00cfff', title:'Try the AI Engine',   desc:'Describe any decision you\'re facing. Get risk analysis + an action plan.',             to:'/decisions', cta:'Try it' },
];

const KEY = 'bos_spotlight_dismissed';

const DemoSpotlight = () => {
  const [dismissed, setDismissed] = useState(() => !!sessionStorage.getItem(KEY));

  if (dismissed) return null;

  return (
    <div className="mb-6 rounded-xl border overflow-hidden" style={{ background: '#0a0a12', borderColor: '#1e1e30' }}>
      <div className="flex items-center justify-between px-5 py-3 border-b border-[#1e1e30]">
        <div className="flex items-center gap-2">
          <span style={{ color: '#00cfff' }}>⬡</span>
          <span className="text-xs font-semibold text-slate-200">Get started with BuilderOS</span>
          <span className="text-[10px] font-mono text-slate-600">— complete these 4 steps</span>
        </div>
        <button onClick={() => { sessionStorage.setItem(KEY, '1'); setDismissed(true); }}
          className="text-slate-600 hover:text-slate-400 text-sm transition-colors">✕</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
        {SPOTS.map((s, i) => (
          <div key={i} className="p-4 border-r border-[#1e1e30] last:border-0 border-b lg:border-b-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-base" style={{ color: s.color }}>{s.icon}</span>
              <span className="text-xs font-semibold text-slate-200">{s.title}</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">{s.desc}</p>
            <Link to={s.to} className="inline-block text-xs font-semibold px-3 py-1 rounded-lg transition-all hover:brightness-110"
              style={{ background: `${s.color}15`, color: s.color, border: `1px solid ${s.color}30` }}>
              {s.cta} →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DemoSpotlight;
