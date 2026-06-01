import React, { useEffect } from 'react';
import { Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LucideIcon from '../../components/LucideIcon';

interface SidebarItem {
  name: string;
  path: string;
  icon: string;
}

const adminMenu: SidebarItem[] = [
  { name: 'Dashboard Overview', path: '/admin/dashboard', icon: 'Briefcase' },
  { name: 'Home Manager', path: '/admin/home-manager', icon: 'Sliders' },
  { name: 'Driving School Manager', path: '/admin/driving-manager', icon: 'Car' },
  { name: 'Real Estate Manager', path: '/admin/real-estate-manager', icon: 'Home' },
  { name: 'Shared Content Manager', path: '/admin/shared-manager', icon: 'Users' }
];

export default function AdminLayout() {
  const { user, loading, signOutUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/admin/login');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center text-white space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-t-teal-500 border-slate-700 animate-spin" />
        <div className="text-sm font-mono text-slate-400">Loading Administrative Workspace...</div>
      </div>
    );
  }

  if (!user) {
    return null; // will redirect via useEffect
  }

  const lastLogin = user.metadata.lastSignInTime 
    ? new Date(user.metadata.lastSignInTime).toLocaleString() 
    : 'Just Now';

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      
      {/* 1. SIDEBAR Navigation */}
      <aside className="w-64 bg-slate-900 text-white shrink-0 flex flex-col border-r border-slate-800">
        
        {/* Sidebar Brand Header */}
        <div className="p-6 border-b border-slate-800 bg-slate-950/40">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-teal-500 p-0.5 flex items-center justify-center">
              <span className="font-display font-black text-sm text-white">JS</span>
            </div>
            <div>
              <div className="font-display font-bold text-xs text-slate-200">Administration Console</div>
              <div className="text-[9px] font-mono tracking-widest text-[#ed8936] uppercase mt-0.5">Dual-Sector CRM</div>
            </div>
          </Link>
        </div>

        {/* Sidebar Links list */}
        <nav className="flex-grow p-4 space-y-1">
          {adminMenu.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                  isActive 
                    ? 'bg-teal-600 text-white shadow-md shadow-teal-900/10' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <LucideIcon name={item.icon} size={15} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer / Sign-Out Row */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/45">
          <button
            onClick={() => {
              signOutUser().then(() => navigate('/'));
            }}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-red-950/40 text-red-400 hover:text-white hover:bg-red-900/50 rounded-xl text-xs font-bold font-mono tracking-wider uppercase transition-all cursor-pointer"
          >
            <LucideIcon name="X" size={14} />
            Secure Log Out
          </button>
        </div>

      </aside>

      {/* 2. MAIN CONTAINER */}
      <div className="flex-grow flex flex-col min-h-screen overflow-x-hidden">
        
        {/* Top Navbar Header */}
        <header className="bg-white border-b border-slate-100 h-16 shrink-0 px-8 flex items-center justify-between shadow-xs">
          
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] text-slate-500 font-mono tracking-wider font-bold uppercase">
              Secure Cloud Server Gateway: Connected
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-xs font-bold text-slate-800">{user.email}</p>
              <p className="text-[9px] text-slate-400 font-mono">Last Session Key: {lastLogin}</p>
            </div>
            
            <button
              onClick={() => {
                signOutUser().then(() => navigate('/'));
              }}
              className="text-slate-400 hover:text-slate-800 transition-colors p-1.5 hover:bg-slate-50 rounded-lg cursor-pointer"
              title="Secured Exit"
            >
              <LucideIcon name="X" size={18} />
            </button>
          </div>

        </header>

        {/* Admin Workspace Dashboard outlet panel */}
        <main className="flex-grow p-8 overflow-y-auto">
          <Outlet />
        </main>

      </div>

    </div>
  );
}
