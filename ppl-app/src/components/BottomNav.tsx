import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Calendar, Users, CreditCard, Sparkles } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Home', icon: LayoutDashboard },
  { path: '/events', label: 'Events', icon: Calendar },
  { path: '/contacts', label: 'Contacts', icon: Users },
  { path: '/my-card', label: 'Card', icon: CreditCard },
  { path: '/ai-followups', label: 'AI', icon: Sparkles },
];

export default function BottomNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 px-2 pb-safe" style={{ backgroundColor: 'var(--sidebar-bg)', borderTop: '1px solid var(--border)' }}>
      <div className="flex justify-around">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-3 px-3 text-xs font-medium transition-all ${isActive ? '' : ''}`
            }
          >
            {({ isActive }) => (
              <>
                <div className="p-1.5 rounded-lg transition-all" style={{ background: isActive ? 'rgba(124,58,237,0.2)' : 'transparent' }}>
                  <Icon size={20} style={{ color: isActive ? 'var(--purple-light)' : 'var(--text-muted)' }} />
                </div>
                <span style={{ color: isActive ? 'var(--purple-light)' : 'var(--text-muted)' }}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
