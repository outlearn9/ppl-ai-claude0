import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Calendar, Users, CreditCard, Sparkles, Building2, Compass, Zap } from 'lucide-react';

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
    <aside className="hidden lg:flex flex-col w-60 min-h-screen shrink-0" style={{ backgroundColor: 'var(--sidebar-bg)', borderRight: '1px solid var(--border)' }}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
          <Zap size={16} className="text-white" />
        </div>
        <div>
          <span className="font-bold text-lg tracking-tight" style={{ color: 'var(--text-primary)' }}>PPL</span>
          <span className="text-xs block -mt-0.5" style={{ color: 'var(--purple-light)' }}>AI-Claude</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-0.5">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) => `nav-inactive flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive ? 'nav-active' : ''}`}
          >
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="px-3 py-4" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all hover:bg-white/[0.04]">
          <div className="avatar w-8 h-8 text-xs shrink-0" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
            PG
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>Paras Gupta</p>
            <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>Founder & CEO</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
