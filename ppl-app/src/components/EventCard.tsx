import { Calendar, MapPin, Users, ChevronRight } from 'lucide-react';
import type { Event } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

interface EventCardProps { event: Event; }

export default function EventCard({ event }: EventCardProps) {
  const navigate = useNavigate();

  return (
    <div className="surface card-hover p-5 cursor-pointer" onClick={() => navigate(`/events/${event.id}`)}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="badge" style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', fontSize: 10 }}>{event.type}</span>
            <span className={`badge status-${event.status}`}>{event.status.charAt(0).toUpperCase() + event.status.slice(1)}</span>
          </div>
          <h3 className="font-semibold text-base truncate" style={{ color: 'var(--text-primary)' }}>{event.name}</h3>
        </div>
        <ChevronRight size={16} className="ml-2 shrink-0 mt-1" style={{ color: 'var(--text-muted)' }} />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
          <Calendar size={13} style={{ color: 'var(--purple-light)' }} className="shrink-0" />
          <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        </div>
        <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
          <MapPin size={13} style={{ color: 'var(--purple-light)' }} className="shrink-0" />
          <span>{event.location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
          <Users size={13} style={{ color: 'var(--purple-light)' }} className="shrink-0" />
          <span>{event.contactCount} contacts</span>
        </div>
      </div>
    </div>
  );
}
