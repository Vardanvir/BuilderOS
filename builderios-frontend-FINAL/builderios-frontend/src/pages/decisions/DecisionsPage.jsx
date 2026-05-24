import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import useDecisionStore from '../../store/decisionStore';
import DecisionResult from '../../components/decisions/DecisionResult';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import EmptyState from '../../components/ui/EmptyState';
import { SectionLoader } from '../../components/ui/Loader';
import Badge from '../../components/ui/Badge';

const RISK_COLOR   = { low: 'green', medium: 'amber', high: 'red' };
const EXAMPLE_PROBLEMS = [
  'Should I quit my job to focus on my startup full-time?',
  'Should I raise a seed round now or bootstrap longer?',
  'Should I hire a co-founder or stay solo for now?',
  'Should I pivot my product based on user feedback?',
];

const DecisionsPage = () => {
  const { history, current, isAnalyzing, isLoading, error,
          analyze, fetchHistory, updateOutcome, delete: del, clearCurrent } = useDecisionStore();

  const [problem, setProblem] = useState('');
  const [context, setContext] = useState('');
  const [selected, setSelected] = useState(null); // history item being viewed

  useEffect(() => { fetchHistory(); }, []); // eslint-disable-line

  // Show new result as soon as it arrives
  useEffect(() => { if (current) setSelected(null); }, [current]);

  const handleAnalyze = async () => {
    if (!problem.trim()) return;
    const result = await analyze(problem.trim(), context.trim());
    if (!result.success) toast.error(result.message || 'Analysis failed');
    else { setProblem(''); setContext(''); }
  };

  const handleDelete = async (id) => {
    const result = await del(id);
    if (result.success) { toast.success('Removed'); setSelected(null); }
    else toast.error(result.message);
  };

  const activeDecision = selected || current;

  return (
    <div className="max-w-6xl mx-auto animate-[fadeUp_.3s_ease_forwards]">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="page-title">AI Decision Engine</h2>
            <Badge color="cyan">AI</Badge>
          </div>
          <p className="text-slate-500 text-sm mt-0.5">Structured analysis for your toughest decisions</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

        {/* ── Left: Input + History ── */}
        <div className="lg:col-span-2 flex flex-col gap-4">

          {/* Input form */}
          <Card>
            <p className="section-label mb-3">Describe your decision</p>
            <textarea
              rows={4}
              placeholder="What decision are you facing? Be specific — the more context, the better the analysis."
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              className="resize-none mb-3"
            />
            <textarea
              rows={2}
              placeholder="Additional context (optional) — constraints, timeline, what you've already tried..."
              value={context}
              onChange={(e) => setContext(e.target.value)}
              className="resize-none mb-4"
            />
            <Button
              onClick={handleAnalyze}
              loading={isAnalyzing}
              disabled={!problem.trim()}
              className="w-full"
            >
              {isAnalyzing ? 'Analyzing...' : '⟁ Analyze Decision'}
            </Button>
          </Card>

          {/* Example prompts */}
          <Card>
            <p className="section-label mb-3">Examples</p>
            <div className="flex flex-col gap-2">
              {EXAMPLE_PROBLEMS.map((ex) => (
                <button key={ex} onClick={() => setProblem(ex)}
                  className="text-left text-xs text-slate-400 hover:text-[#00cfff] px-3 py-2 rounded-lg transition-colors"
                  style={{ background: '#0a0a12', borderLeft: '2px solid #1e1e30' }}>
                  {ex}
                </button>
              ))}
            </div>
          </Card>

          {/* History list */}
          <Card>
            <p className="section-label mb-3">History</p>
            {isLoading ? (
              <SectionLoader />
            ) : history.length === 0 ? (
              <EmptyState icon="⟁" title="No decisions yet" description="Your analysis history will appear here." />
            ) : (
              <div className="flex flex-col gap-2">
                {history.map((d) => (
                  <button key={d._id}
                    onClick={() => { setSelected(d); clearCurrent(); }}
                    className="text-left px-3 py-2.5 rounded-lg transition-all"
                    style={{
                      background: selected?._id === d._id ? 'rgba(0,207,255,.08)' : '#0a0a12',
                      border: `1px solid ${selected?._id === d._id ? 'rgba(0,207,255,.3)' : '#1e1e30'}`,
                    }}>
                    <p className="text-xs text-slate-200 truncate leading-snug mb-1">{d.problem}</p>
                    <div className="flex items-center gap-2">
                      <Badge color={RISK_COLOR[d.result?.riskLevel] || 'gray'}>
                        {d.result?.riskLevel || '?'} risk
                      </Badge>
                      <span className="text-[10px] text-slate-600 font-mono">
                        {new Date(d.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* ── Right: Result panel ── */}
        <div className="lg:col-span-3">
          {isAnalyzing && (
            <Card className="flex flex-col items-center justify-center py-16 gap-4">
              <div className="w-10 h-10 border-2 border-[#252540] border-t-[#00cfff] rounded-full animate-spin" />
              <p className="text-sm text-slate-400">Analyzing your decision...</p>
              <p className="text-xs text-slate-600">Evaluating risks and building your action plan</p>
            </Card>
          )}

          {!isAnalyzing && error && (
            <Card style={{ borderColor: 'rgba(255,71,87,.3)' }}>
              <p className="text-sm text-red-400">{error}</p>
            </Card>
          )}

          {!isAnalyzing && activeDecision && (
            <DecisionResult
              decision={activeDecision}
              onUpdateOutcome={updateOutcome}
              onDelete={handleDelete}
            />
          )}

          {!isAnalyzing && !activeDecision && !error && (
            <Card className="flex flex-col items-center justify-center py-20 gap-3">
              <span className="text-5xl" style={{ color: '#252540' }}>⟁</span>
              <p className="text-sm text-slate-500">Enter a decision to get started</p>
              <p className="text-xs text-slate-600 max-w-xs text-center leading-relaxed">
                BuilderOS will analyze your situation and return a structured recommendation with risk assessment and action steps.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default DecisionsPage;
