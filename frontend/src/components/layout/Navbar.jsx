import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Menu,
  X,
  Bell,
  Search,
  User,
  LogOut,
  Sparkles,
  ChevronDown,
} from 'lucide-react';

export default function Navbar({ sidebarOpen, setSidebarOpen }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [showProfile, setShowProfile] = useState(false);

  const getPageTitle = () => {
    const path = location.pathname.slice(1);
    if (!path || path === 'dashboard') return 'Dashboard';
    return path
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 h-16 lg:pl-64">
      <div className="h-full glass border-b border-white/[0.06] px-4 flex items-center justify-between">
        {/* Left section */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
              <Sparkles size={16} className="text-white" />
            </div>
            <div>
              <h1 className="text-sm font-semibold hidden sm:block gradient-text">
                MemoryVerse AI
              </h1>
              <p className="text-xs text-gray-500 hidden sm:block">
                {getPageTitle()}
              </p>
            </div>
          </div>
        </div>

        {/* Center — Search shortcut */}
        <Link
          to="/search"
          className="hidden md:flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:border-primary-500/30 hover:bg-white/[0.06] transition-all group max-w-xs w-full mx-4"
        >
          <Search size={14} className="text-gray-500 group-hover:text-primary-400 transition-colors" />
          <span className="text-xs text-gray-500">Search documents...</span>
          <kbd className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-gray-600 font-mono">
            Ctrl+K
          </kbd>
        </Link>

        {/* Right section */}
        <div className="flex items-center gap-2">
          <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
            <Bell size={18} className="text-gray-400" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full ring-2 ring-[#0a0615]" />
          </button>

          {/* Profile dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-2.5 p-1.5 pr-3 rounded-lg hover:bg-white/5 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-xs font-bold">
                {(user?.name || 'G').charAt(0).toUpperCase()}
              </div>
              <span className="hidden sm:block text-sm font-medium max-w-[120px] truncate">
                {user?.name || 'Guest'}
              </span>
              <ChevronDown size={14} className="text-gray-500 hidden sm:block" />
            </button>

            {showProfile && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowProfile(false)} />
                <div className="absolute right-0 top-full mt-2 w-56 rounded-xl glass border border-white/[0.08] shadow-2xl z-20 overflow-hidden animate-fade-in-down">
                  <div className="px-4 py-3 border-b border-white/[0.06]">
                    <p className="text-sm font-medium">{user?.name || 'Guest'}</p>
                    <p className="text-xs text-gray-500 truncate">
                      {user?.email || 'guest@memoryverse.ai'}
                    </p>
                  </div>
                  <Link
                    to="/profile"
                    onClick={() => setShowProfile(false)}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 transition-colors text-sm"
                  >
                    <User size={15} className="text-primary-400" />
                    Profile
                  </Link>
                  <button
                    onClick={() => { setShowProfile(false); logout(); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 transition-colors text-sm text-red-400"
                  >
                    <LogOut size={15} />
                    Sign Out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
