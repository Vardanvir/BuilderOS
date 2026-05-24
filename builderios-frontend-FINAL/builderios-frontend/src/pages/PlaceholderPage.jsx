import { Link } from 'react-router-dom';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const PlaceholderPage = ({ icon = '○', title, desc, badge }) => (
  <div className="max-w-6xl mx-auto animate-[fadeUp_.3s_ease_forwards]">
    <div
      className="flex flex-col items-center justify-center min-h-[60vh] text-center rounded-xl border p-12"
      style={{ background: '#0a0a12', borderColor: '#1e1e30' }}
    >
      <div className="text-5xl text-[#252540] mb-5">{icon}</div>
      <div className="flex items-center gap-2 mb-3">
        <h2 className="text-lg font-bold text-slate-100">{title}</h2>
        {badge && <Badge color="cyan">{badge}</Badge>}
      </div>
      <p className="text-sm text-slate-500 max-w-xs leading-relaxed mb-8">{desc}</p>
      <div className="flex gap-3">
        <Link to="/dashboard">
          <Button variant="secondary" size="sm">← Back to Dashboard</Button>
        </Link>
      </div>
    </div>
  </div>
);

export default PlaceholderPage;
