import { Clock } from 'lucide-react';
import type { Contact } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

interface ContactCardProps { contact: Contact; view?: 'grid' | 'list'; }

function initials(name: string) { return name.split(' ').map(n => n[0]).join('').toUpperCase(); }

const COLORS = ['#7C3AED','#DB2777','#0891B2','#D97706','#059669','#DC2626','#9333EA'];
function avatarBg(id: string) {
  const h = id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return COLORS[h % COLORS.length];
}

export default function ContactCard({ contact, view = 'grid' }: ContactCardProps) {
  const navigate = useNavigate();

  if (view === 'list') {
    return (
      <div
        className="surface card-hover px-5 py-4 cursor-pointer flex items-center gap-4"
        onClick={() => navigate(`/contacts/${contact.id}`)}
      >
        <div className="avatar w-10 h-10 text-sm shrink-0" style={{ background: avatarBg(contact.id) }}>
          {initials(contact.name)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{contact.name}</h3>
            {contact.matchScore && (
              <span className="badge" style={{ background: 'rgba(124,58,237,0.15)', color: 'var(--purple-light)', fontSize: 10 }}>
                {contact.matchScore}%
              </span>
            )}
          </div>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{contact.role} · {contact.company}</p>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 flex-wrap justify-end">
          {contact.tags.slice(0, 2).map(tag => (
            <span key={tag} className="badge" style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', fontSize: 10 }}>{tag}</span>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-1 text-xs shrink-0" style={{ color: 'var(--text-muted)' }}>
          <Clock size={11} /><span>{contact.lastInteraction}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="surface card-hover p-5 cursor-pointer" onClick={() => navigate(`/contacts/${contact.id}`)}>
      <div className="flex items-start gap-3 mb-4">
        <div className="avatar w-12 h-12 shrink-0" style={{ background: avatarBg(contact.id) }}>
          {initials(contact.name)}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{contact.name}</h3>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{contact.role}</p>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{contact.company}</p>
        </div>
        {contact.matchScore && (
          <div className="shrink-0 text-right">
            <div className="text-sm font-bold" style={{ color: 'var(--purple-light)' }}>{contact.matchScore}%</div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>match</div>
          </div>
        )}
      </div>

      <div className="mb-3">
        <span className="badge" style={{ background: 'rgba(124,58,237,0.12)', color: 'var(--purple-light)', fontSize: 10 }}>
          {contact.eventName}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {contact.tags.slice(0, 3).map(tag => (
          <span key={tag} className="badge" style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', fontSize: 10 }}>{tag}</span>
        ))}
      </div>

      <div className="flex items-center gap-1.5 text-xs pt-3" style={{ color: 'var(--text-muted)', borderTop: '1px solid var(--border)' }}>
        <Clock size={11} /><span>{contact.lastInteraction}</span>
      </div>
    </div>
  );
}
