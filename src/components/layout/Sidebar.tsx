import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Briefcase, Users, FileText,
  GitBranch, Calendar, BarChart2, Settings, X, Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

type SidebarProps = { open: boolean; onClose: () => void };

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/jobs', label: 'Jobs', icon: Briefcase },
  { to: '/candidates', label: 'Candidates', icon: Users },
  { to: '/applications', label: 'Applications', icon: FileText },
  { to: '/pipeline', label: 'Pipeline', icon: GitBranch },
  { to: '/interviews', label: 'Interviews', icon: Calendar },
  { to: '/reports', label: 'Reports', icon: BarChart2 },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-20 bg-black/40 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={cn(
          'fixed lg:relative z-30 flex flex-col bg-gray-900 text-white transition-all duration-300 h-full',
          open ? 'w-64' : 'w-0 lg:w-16 overflow-hidden'
        )}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-gray-700 min-w-max">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center shrink-0">
            <Zap size={16} className="text-white" />
          </div>
          {open && <span className="font-bold text-lg tracking-tight">TalentFlow</span>}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 space-y-1 px-2 overflow-hidden">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap',
                  isActive
                    ? 'bg-brand-600 text-white'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                )
              }
            >
              <Icon size={18} className="shrink-0" />
              {open && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Bottom close button on mobile */}
        <button
          onClick={onClose}
          className="lg:hidden flex items-center gap-2 px-4 py-4 text-gray-400 hover:text-white border-t border-gray-700"
        >
          <X size={18} />
          {open && <span className="text-sm">Close</span>}
        </button>
      </aside>
    </>
  );
}
