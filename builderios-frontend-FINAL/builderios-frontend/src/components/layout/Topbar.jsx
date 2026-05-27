import { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import useUIStore from '../../store/uiStore';
import useAuth from '../../hooks/useAuth';
import Badge from '../ui/Badge';
import toast from 'react-hot-toast';

const PAGE_META = {
  '/dashboard': { title: 'Dashboard',    subtitle: 'Your OS overview' },
  '/goals':     { title: 'Goals',        subtitle: 'Track your objectives' },
  '/tasks':     { title: 'Tasks',        subtitle: 'Stay on top of your work' },
  '/habits':    { title: 'Habits',       subtitle: 'Build consistency' },
  '/decisions': { title: 'AI Decisions', subtitle: 'Powered by BuilderOS AI' },
  '/activity':  { title: 'Activity',     subtitle: 'Focus and time intelligence' },
  '/analytics': { title: 'Analytics',    subtitle: 'Productivity insights' },
  '/pricing':   { title: 'Upgrade',      subtitle: 'Unlock the full OS' },
  '/settings':  { title: 'Settings',     subtitle: 'Manage your account' },
};

const Topbar = () => {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const meta = PAGE_META[pathname] || { title: 'BuilderOS', subtitle: '' };
  const today = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setDropdownOpen(false);
    await logout();
    toast.success('Logged out');
    navigate('/login');
  };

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

        {user && user.plan === 'free' && (
          <a
            href="/pricing"
            className="text-[11px] px-3 py-1 rounded-full font-semibold transition-colors"
            style={{ background: 'rgba(0,207,255,.1)', color: '#00cfff', border: '1px solid rgba(0,207,255,.2)' }}
          >
            Upgrade to Pro
          </a>
        )}

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all hover:scale-105"
            style={{ background: 'rgba(0,207,255,.15)', border: '1px solid rgba(0,207,255,.3)', color: '#00cfff' }}
          >
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </button>

          {dropdownOpen && (
            <div
              className="absolute right-0 top-10 w-48 rounded-xl border overflow-hidden z-50"
              style={{ background: '#0f0f1a', border: '1px solid #252540', boxShadow: '0 8px 32px rgba(0,0,0,.4)' }}
            >
              <div className="px-4 py-3 border-b border-[#1e1e30]">
                <p className="text-xs font-semibold text-slate-200 truncate">{user?.name}</p>
                <p className="text-[10px] text-slate-500 truncate">{user?.email}</p>
              </div>

              <div className="py-1">
                <button
                  onClick={() => { setDropdownOpen(false); navigate('/dashboard'); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:bg-[#141424] transition-colors text-left"
                >
                  <span>⬡</span> Profile
                </button>
                <button
                  onClick={() => { setDropdownOpen(false); navigate('/settings'); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:bg-[#141424] transition-colors text-left"
                >
                  <span>⚙</span> Settings
                </button>
              </div>

              <div className="border-t border-[#1e1e30] py-1">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-[#1e1e30] transition-colors text-left"
                >
                  <span>⇥</span> Log out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;