import { useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import useAuth from '../../hooks/useAuth';
import useUIStore from '../../store/uiStore';
import Badge from '../ui/Badge';

const NAV = [
  { to: '/dashboard',  icon: '⬡', label: 'Dashboard'    },
  { to: '/goals',      icon: '◎', label: 'Goals'         },
  { to: '/tasks',      icon: '▦', label: 'Tasks'         },
  { to: '/habits',     icon: '◈', label: 'Habits'        },
  { to: '/decisions',  icon: '⟁', label: 'AI Decisions', badge: 'AI' },
  { to: '/activity',   icon: '◉', label: 'Activity'      },
  { to: '/analytics',  icon: '▲', label: 'Analytics'     },
  { to: '/settings',   icon: '⚙', label: 'Settings'      },
];

const Sidebar = () => {
  const { user, logout } = useAuth();
  const { sidebarOpen, toggleSidebar } = useUIStore();
  const navigate = useNavigate();
  const location = useLocation();

  // Auto-close on mobile when navigating
  useEffect(() => {
    if (window.innerWidth < 768 && sidebarOpen) toggleSidebar();
  }, [location.pathname]); // eslint-disable-line

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out');
    navigate('/login');
  };

  return (
    <>
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-20 md:hidden" onClick={toggleSidebar} />
      )}
      <aside
        className="fixed left-0 top-0 h-full flex flex-col z-30 transition-transform duration-200"
        style={{ width: 220, background: '#08080f', borderRight: '1px solid #1e1e30',
          transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)' }}
      >
        <div className="flex items-center gap-3 px-4 py-5 border-b border-[#1e1e30]">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-black font-bold text-sm flex-shrink-0" style={{ background: '#00cfff' }}>B</div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-sm text-slate-100 tracking-tight">BuilderOS</div>
            <div className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">{user?.plan || 'free'} plan</div>
          </div>
          <button onClick={toggleSidebar} className="md:hidden text-slate-500 hover:text-slate-200 text-base leading-none">✕</button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2 py-3">
          <p className="section-label px-3 mb-2">Modules</p>
          {NAV.map(({ to, icon, label, badge }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `nav-item mb-0.5 ${isActive ? 'active' : ''}`}>
              <span className="text-base w-5 text-center flex-shrink-0">{icon}</span>
              <span className="flex-1">{label}</span>
              {badge && <Badge color="cyan">{badge}</Badge>}
            </NavLink>
          ))}
          <div className="mt-4 pt-4 border-t border-[#1e1e30]">
            <NavLink to="/pricing" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="text-base w-5 text-center">◇</span>
              <span>Upgrade</span>
              {user?.plan === 'free' && <Badge color="amber">Pro</Badge>}
            </NavLink>
          </div>
        </nav>

        <div className="px-4 py-4 border-t border-[#1e1e30]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-[#00cfff] font-bold text-xs flex-shrink-0"
              style={{ background: 'rgba(0,207,255,.15)', border: '1px solid rgba(0,207,255,.3)' }}>
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-slate-200 truncate">{user?.name}</div>
              <div className="text-[10px] text-slate-500 truncate">{user?.email}</div>
            </div>
            <button onClick={handleLogout} title="Log out" className="text-slate-500 hover:text-slate-200 transition-colors text-sm flex-shrink-0">⇥</button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
