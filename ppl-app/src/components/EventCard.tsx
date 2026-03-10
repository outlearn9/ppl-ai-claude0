import { Calendar, MapPin, Users, ChevronRight } from 'lucide-react';
import type { Event } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

interface EventCardProps {
  event: Event;
}

const statusColors: Record<string, string> = {
  upcoming: 'bg-blue-100 text-blue-700',
  active: 'bg-green-100 text-green-700',
  past: 'bg-gray-100 text-gray-600',
};

const typeColors: Record<string, string> = {
  Conference: 'bg-purple-100 text-purple-700',
  Summit: 'bg-orange-100 text-orange-700',
  Workshop: 'bg-teal-100 text-teal-700',
};

export default function EventCard({ event }: EventCardProps) {
  const navigate = useNavigate();

  return (
    <div
      className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 cursor-pointer card-hover"
      onClick={() => navigate(`/events/${event.id}`)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${typeColors[event.type] || 'bg-gray-100 text-gray-600'}`}>
              {event.type}
            </span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColors[event.status]}`}>
              {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
            </span>
          </div>
          <h3 className="font-semibold text-gray-900 text-base truncate">{event.name}</h3>
        </div>
        <ChevronRight size={18} className="text-gray-400 ml-2 shrink-0 mt-1" />
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Calendar size={14} className="text-purple-500 shrink-0" />
          <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <MapPin size={14} className="text-purple-500 shrink-0" />
          <span>{event.location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Users size={14} className="text-purple-500 shrink-0" />
          <span>{event.contactCount} contacts</span>
        </div>
      </div>
    </div>
  );
}
