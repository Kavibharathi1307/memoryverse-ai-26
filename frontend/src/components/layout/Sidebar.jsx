import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Upload,
  Timeline,
  Search,
  Bot,
  Share2,
  User,
  Sparkles,
} from 'lucide-react';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/upload', icon: Upload, label: 'Upload' },
  { path: '/timeline', icon: Timeline, label: 'Timeline' },
  { path: '/search', icon: Search, label: 'Search' },
  { path: '/assistant', icon: Bot, label: 'AI Assistant' },
  { path: '/knowledge-graph', icon: Share2, label: 'Knowledge Graph' },
  { path: '/profile', icon: User, label: 'Profile' },
];

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-40 h-full w-64 glass border-r border-white/[0.06] pt-16
          transition-transform duration-300 ease-in-out
          lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo — mobile */}
        <div className="flex lg:hidden items-center gap-3 px-6 py-4 border-b border-white/[0.06]">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-semibold gradient-text">MemoryVerse AI</span>
        </div>

        {/* Navigation */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium ${
                  isActive
                    ? 'bg-gradient-to-r from-primary-500/15 to-accent-500/15 border border-primary-500/25 text-white shadow-sm'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.04] border border-transparent'
                }`
              }
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Storage indicator */}
        <div className="absolute bottom-4 left-3 right-3 p-4 rounded-xl bg-gradient-to-br from-primary-500/8 to-accent-500/8 border border-primary-500/15">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-400 font-medium">Storage</p>
            <span className="text-[10px] text-gray-500 font-mono">12%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div className="w-[12%] h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
          </div>
          <p className="text-[10px] text-gray-600 mt-1.5">12 / 100 files</p>
        </div>
      </aside>
    </>
  );
}
