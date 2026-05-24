import Badge from '../ui/Badge';
import Button from '../ui/Button';

const RISK_COLOR = { low: 'green', medium: 'amber', high: 'red' };
const RISK_ICON  = { low: '○', medium: '◈', high: '⚠' };

const OUTCOME_OPTIONS = [
  { value: 'worked',       label: '✓ It worked',       color: 'green'  },
  { value: 'partially',    label: '◑ Partially',       color: 'amber'  },
  { value: 'didnt_work',   label: '✗ Didn\'t work',    color: 'red'    },
];

const DecisionResult = ({ decision, onUpdateOutcome, onDelete }) => {
  const { result, problem, outcome, _id } = decision;
  if (!result) return null;

  return (
    <div className="flex flex-col gap-4 animate-[fadeUp_.3s_ease_forwards]">
      {/* Problem recap */}
      <div className="px-4 py-3 rounded-lg" style={{ background: '#0a0a12', borderLeft: '2px solid #252540' }}>
        <p className="section-label mb-1">Your problem</p>
        <p className="text-sm text-slate-300 leading-relaxed">{problem}</p>
      </div>

      {/* Recommendation */}
      <div className="card" style={{ borderColor: 'rgba(0,207,255,.2)', background: 'rgba(0,207,255,.03)' }}>
        <div className="flex items-center justify-between mb-3">
          <p className="section-label">Recommendation</p>
          <Badge color={RISK_COLOR[result.riskLevel]}>
            {RISK_ICON[result.riskLevel]} {result.riskLevel} risk
          </Badge>
        </div>
        <p className="text-sm font-semibold text-slate-100 leading-relaxed">{result.recommendation}</p>
      </div>

      {/* Reasoning */}
      <div className="card">
        <p className="section-label mb-2">Reasoning</p>
        <p className="text-sm text-slate-400 leading-relaxed">{result.reasoning}</p>
      </div>

      {/* Action steps */}
      <div className="card">
        <p className="section-label mb-3">Action steps</p>
        <div className="flex flex-col gap-2.5">
          {result.actionSteps.map((step, i) => (
            <div key={i} className="flex gap-3 items-start">
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 font-mono"
                style={{ background: 'rgba(0,207,255,.12)', color: '#00cfff' }}>
                {i + 1}
              </span>
              <p className="text-sm text-slate-300 leading-relaxed">{step}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Outcome tracker (only for saved decisions) */}
      {_id && onUpdateOutcome && (
        <div className="card">
          <p className="section-label mb-3">Track outcome <span className="text-slate-600 normal-case font-normal">(optional)</span></p>
          <div className="flex gap-2 flex-wrap">
            {OUTCOME_OPTIONS.map((o) => (
              <button key={o.value} onClick={() => onUpdateOutcome(_id, o.value)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                style={{
                  background: outcome === o.value ? `rgba(var(--c),0.15)` : '#0a0a12',
                  border: `1px solid ${outcome === o.value ? '#00cfff' : '#252540'}`,
                  color: outcome === o.value ? '#00cfff' : '#6e6e9a',
                }}>
                {o.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Delete */}
      {_id && onDelete && (
        <div className="flex justify-end">
          <Button variant="ghost" size="sm" onClick={() => onDelete(_id)}
            className="text-slate-600 hover:text-red-400">
            Remove from history
          </Button>
        </div>
      )}
    </div>
  );
};

export default DecisionResult;
