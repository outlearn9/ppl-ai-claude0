import { Building2, Briefcase, Tag, Clock } from 'lucide-react';
import type { Contact } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

interface ContactCardProps {
  contact: Contact;
  view?: 'grid' | 'list';
}

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

const tagColors = [
  'bg-purple-100 text-purple-700',
  'bg-blue-100 text-blue-700',
  'bg-green-100 text-green-700',
  'bg-orange-100 text-orange-700',
  'bg-pink-100 text-pink-700',
];

export default function ContactCard({ contact, view = 'grid' }: ContactCardProps) {
  const navigate = useNavigate();

  if (view === 'list') {
    return (
      <div
        className="bg-white rounded-xl px-5 py-4 shadow-sm border border-gray-100 cursor-pointer hover:border-purple-200 hover:shadow-md transition-all flex items-center gap-4"
        onClick={() => navigate(`/contacts/${contact.id}`)}
      >
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
          {getInitials(contact.name)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-gray-900 text-sm">{contact.name}</h3>
            {contact.matchScore && (
              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">
                {contact.matchScore}% match
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500">{contact.role} at {contact.company}</p>
        </div>
        <div className="hidden sm:flex items-center gap-1 flex-wrap justify-end">
          {contact.tags.slice(0, 2).map((tag, i) => (
            <span key={tag} className={`text-xs px-2 py-0.5 rounded-full ${tagColors[i % tagColors.length]}`}>
              {tag}
            </span>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-1 text-xs text-gray-400 shrink-0">
          <Clock size={12} />
          <span>{contact.lastInteraction}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 cursor-pointer card-hover"
      onClick={() => navigate(`/contacts/${contact.id}`)}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shrink-0" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
          {getInitials(contact.name)}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-gray-900 truncate">{contact.name}</h3>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Briefcase size={12} />
            <span className="truncate">{contact.role}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Building2 size={12} />
            <span className="truncate">{contact.company}</span>
          </div>
        </div>
        {contact.matchScore && (
          <div className="shrink-0">
            <div className="text-xs font-bold text-purple-600 text-right">{contact.matchScore}%</div>
            <div className="text-xs text-gray-400">match</div>
          </div>
        )}
      </div>

      {/* Event badge */}
      <div className="mb-3">
        <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-lg">
          {contact.eventName}
        </span>
      </div>

      {/* Tags */}
      <div className="flex items-center gap-1 flex-wrap mb-3">
        <Tag size={12} className="text-gray-400" />
        {contact.tags.slice(0, 3).map((tag, i) => (
          <span key={tag} className={`text-xs px-2 py-0.5 rounded-full ${tagColors[i % tagColors.length]}`}>
            {tag}
          </span>
        ))}
      </div>

      {/* Last interaction */}
      <div className="flex items-center gap-1 text-xs text-gray-400 pt-2 border-t border-gray-50">
        <Clock size={12} />
        <span>Last contact: {contact.lastInteraction}</span>
      </div>
    </div>
  );
}
