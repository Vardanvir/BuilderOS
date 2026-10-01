import { useLocation } from 'react-router-dom';
import useUIStore from '../../store/uiStore';
import useAuth from '../../hooks/useAuth';
import Badge from '../ui/Badge';

const PAGE_META = {
  '/dashboard': { title: 'Dashboard',    subtitle: 'Your OS overview' },
  '/goals':     { title: 'Goals',        subtitle: 'Track your objectives' },
  '/tasks':     { title: 'Tasks',        subtitle: 'Stay on top of your work' },
  '/habits':    { title: 'Habits',       subtitle: 'Build consistency' },
  '/decisions': { title: 'AI Decisions', subtitle: 'Powered by BuilderOS AI' },
  '/activity':  { title: 'Activity',     subtitle: 'Focus & time intelligence' },
  '/analytics': { title: 'Analytics',    subtitle: 'Productivity insights' },
  '/pricing':   { title: 'Upgrade',      subtitle: 'Unlock the full OS' },
};

const Topbar = () => {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);

  const meta = PAGE_META[pathname] || { title: 'BuilderOS', subtitle: '' };
  const today = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

  return (
    <header
      className="fixed top-0 right-0 z-20 flex items-center justify-between px-6 py-3 border-b border-[#1e1e30]"
      style={{
        left: sidebarOpen ? 220 : 0,
        background: 'rgba(8,8,15,.95)',
        backdropFilter: 'blur(10px)',
        transition: 'left .2s ease',
      }}
    >
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="text-slate-500 hover:text-slate-200 transition-colors text-lg leading-none mr-1"
          title="Toggle sidebar"
        >
          ≡
        </button>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="page-title text-base">{meta.title}</h1>
            {pathname === '/decisions' && <Badge color="cyan">AI</Badge>}
          </div>
          <p className="text-[11px] text-slate-500">{meta.subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-[11px] text-slate-500 font-mono hidden sm:block">{today}</span>
        {user?.plan === 'free' && (
          <a
            href="/pricing"
            className="text-[11px] bg-[#00cfff]/10 text-[#00cfff] border border-[#00cfff]/20 px-3 py-1 rounded-full font-semibold hover:bg-[#00cfff]/20 transition-colors"
          >
            Upgrade to Pro →
          </a>
        )}
        <div className="w-7 h-7 rounded-full bg-[#00cfff]/15 border border-[#00cfff]/30 flex items-center justify-center text-[#00cfff] font-bold text-xs">
          {user?.name?.[0]?.toUpperCase() || 'U'}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
