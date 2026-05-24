import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import useUIStore from '../../store/uiStore';
import useActivityTracker from '../../hooks/useActivityTracker';

const DashboardLayout = () => {
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);
  useActivityTracker();

  return (
    <div className="min-h-screen bg-[#05050b]">
      <Sidebar />
      <div
        className="transition-all duration-200"
        style={{ marginLeft: typeof window !== 'undefined' && window.innerWidth < 768 ? 0 : sidebarOpen ? 220 : 0 }}
      >
        <Topbar />
        <main className="min-h-screen p-4 sm:p-6" style={{ paddingTop: 72 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
