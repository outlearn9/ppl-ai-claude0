import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Calendar,
  Users,
  CreditCard,
  Sparkles,
  Building2,
  Compass,
  Zap,
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/events', label: 'Events', icon: Calendar },
  { path: '/contacts', label: 'Contacts', icon: Users },
  { path: '/my-card', label: 'My Card', icon: CreditCard },
  { path: '/ai-followups', label: 'AI Follow-ups', icon: Sparkles },
  { path: '/team', label: 'Team', icon: Building2 },
  { path: '/discover', label: 'Discover', icon: Compass },
];

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-screen" style={{ backgroundColor: '#1E1B4B' }}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-white/10">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
          <Zap size={20} className="text-white" />
        </div>
        <div>
          <span className="text-white font-bold text-xl tracking-tight">PPL</span>
          <span className="text-purple-300 text-xs block -mt-1">AI-Claude</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-1">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/50'
                  : 'text-purple-200 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Bottom user section */}
      <div className="px-4 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/10 cursor-pointer transition-all">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
            PG
          </div>
          <div className="min-w-0">
            <p className="text-white text-sm font-medium truncate">Paras Gupta</p>
            <p className="text-purple-300 text-xs truncate">Founder & CEO</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
