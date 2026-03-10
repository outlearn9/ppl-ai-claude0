import { useState } from 'react';
import { Calendar, Users, Zap, TrendingUp, Clock, UserPlus, FileText, CheckSquare } from 'lucide-react';
import { events, contacts, aiFollowups, activityFeed } from '../data/mockData';
import { useNavigate } from 'react-router-dom';
import AIFollowupCard from '../components/AIFollowupCard';

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [followups, setFollowups] = useState(aiFollowups.filter(f => f.status === 'pending').slice(0, 2));

  const handleApprove = (id: string) => {
    setFollowups(prev => prev.filter(f => f.id !== id));
  };
  const handleDismiss = (id: string) => {
    setFollowups(prev => prev.filter(f => f.id !== id));
  };

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  const stats = [
    { label: 'Events This Week', value: '2', icon: Calendar, color: 'bg-purple-100 text-purple-600', trend: '+1' },
    { label: 'New Connections', value: '24', icon: Users, color: 'bg-blue-100 text-blue-600', trend: '+8' },
    { label: 'Pending Follow-ups', value: '3', icon: Zap, color: 'bg-orange-100 text-orange-600', trend: '-2' },
    { label: 'Team Leads', value: '12', icon: TrendingUp, color: 'bg-green-100 text-green-600', trend: '+5' },
  ];

  const activityIcons: Record<string, React.ReactNode> = {
    user: <UserPlus size={14} className="text-purple-500" />,
    check: <CheckSquare size={14} className="text-green-500" />,
    calendar: <Calendar size={14} className="text-blue-500" />,
    file: <FileText size={14} className="text-gray-500" />,
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="rounded-2xl p-6 text-white mb-2" style={{ background: 'linear-gradient(135deg, #4C1D95, #7C3AED, #2563EB)' }}>
          <p className="text-purple-200 text-sm mb-1">{dateStr}</p>
          <h1 className="text-2xl lg:text-3xl font-bold">Good morning, Paras! 👋</h1>
          <p className="text-purple-200 mt-1">You have 3 pending AI suggestions and 2 upcoming events this week.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 card-hover">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${stat.color}`}>
                <Icon size={18} />
              </div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
              <div className="text-xs text-green-600 font-medium mt-1">{stat.trend} from last week</div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upcoming Events */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">Upcoming Events</h2>
              <button onClick={() => navigate('/events')} className="text-sm text-purple-600 font-medium hover:text-purple-700">
                View all
              </button>
            </div>
            <div className="divide-y divide-gray-50">
              {events.filter(e => e.status !== 'past').map(event => (
                <div
                  key={event.id}
                  className="px-6 py-4 hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => navigate(`/events/${event.id}`)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-gray-900 text-sm">{event.name}</h3>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          event.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {event.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><Calendar size={11} />{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        <span>{event.location}</span>
                        <span className="flex items-center gap-1"><Users size={11} />{event.contactCount} contacts</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Connections */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">Recent Connections</h2>
              <button onClick={() => navigate('/contacts')} className="text-sm text-purple-600 font-medium hover:text-purple-700">
                View all
              </button>
            </div>
            <div className="divide-y divide-gray-50">
              {contacts.slice(0, 4).map(contact => (
                <div
                  key={contact.id}
                  className="px-6 py-4 hover:bg-gray-50 cursor-pointer transition-colors flex items-center gap-3"
                  onClick={() => navigate(`/contacts/${contact.id}`)}
                >
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
                    {getInitials(contact.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-gray-900 text-sm">{contact.name}</p>
                      {contact.matchScore && (
                        <span className="text-xs text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded-md">{contact.matchScore}%</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{contact.role} · {contact.company}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-lg">{contact.eventName}</span>
                    <p className="text-xs text-gray-400 mt-1 flex items-center gap-1 justify-end">
                      <Clock size={10} />
                      {contact.lastInteraction}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* AI Suggestions */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                <Zap size={16} className="text-purple-500" />
                AI Suggestions
              </h2>
              <button onClick={() => navigate('/ai-followups')} className="text-sm text-purple-600 font-medium hover:text-purple-700">
                See all
              </button>
            </div>
            <div className="space-y-3">
              {followups.length > 0 ? (
                followups.map(f => (
                  <AIFollowupCard
                    key={f.id}
                    followup={f}
                    onApprove={handleApprove}
                    onDismiss={handleDismiss}
                  />
                ))
              ) : (
                <div className="bg-white rounded-xl p-5 text-center text-gray-500 text-sm shadow-sm border border-gray-100">
                  No pending suggestions 🎉
                </div>
              )}
            </div>
          </div>

          {/* Activity Feed */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="px-5 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">Activity</h2>
            </div>
            <div className="px-5 py-4 space-y-4">
              {activityFeed.map(activity => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center shrink-0 mt-0.5">
                    {activityIcons[activity.icon]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700">{activity.text}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
