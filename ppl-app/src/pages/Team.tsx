import { useState } from 'react';
import { Clock } from 'lucide-react';
import { teamMembers, leads } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const statusColors: Record<string, string> = {
  new: 'bg-gray-100 text-gray-600',
  contacted: 'bg-blue-100 text-blue-700',
  qualified: 'bg-purple-100 text-purple-700',
  proposal: 'bg-orange-100 text-orange-700',
  closed: 'bg-green-100 text-green-700',
};

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

export default function Team() {
  const [activeTab, setActiveTab] = useState<'leads' | 'activity' | 'performance'>('leads');
  const [leadsData, setLeadsData] = useState(leads);

  const chartData = teamMembers.map(m => ({
    name: m.name.split(' ')[0],
    Leads: m.leads,
    Converted: m.converted,
  }));

  const activityFeed = [
    { id: 1, member: 'Aisha Patel', action: 'Marked Marcus Johnson as "Proposal"', time: '1 hour ago' },
    { id: 2, member: 'Paras Gupta', action: 'Added Sarah Chen to pipeline', time: '2 hours ago' },
    { id: 3, member: 'Mei Lin', action: 'Sent follow-up to Lisa Zhang', time: '4 hours ago' },
    { id: 4, member: 'Ryan Torres', action: 'Assigned Tom Nguyen to discovery stage', time: '6 hours ago' },
    { id: 5, member: 'Aisha Patel', action: 'Converted a lead — Closed deal', time: 'Yesterday' },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Team</h1>
        <p className="text-gray-500 text-sm mt-1">Manage leads and collaborate with your team</p>
      </div>

      {/* Team Member Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {teamMembers.map(member => (
          <div key={member.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 card-hover">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
                {getInitials(member.name)}
              </div>
              <div className="min-w-0">
                <p className="font-medium text-gray-900 text-sm truncate">{member.name.split(' ')[0]}</p>
                <p className="text-xs text-gray-400">{member.role}</p>
              </div>
            </div>
            <div className="flex justify-between text-center">
              <div>
                <div className="text-xl font-bold text-gray-900">{member.leads}</div>
                <div className="text-xs text-gray-400">Leads</div>
              </div>
              <div>
                <div className="text-xl font-bold text-green-600">{member.converted}</div>
                <div className="text-xs text-gray-400">Converted</div>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1 text-xs text-gray-400">
              <Clock size={10} />
              {member.lastActive}
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-5">
        {(['leads', 'activity', 'performance'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 text-sm font-medium capitalize transition-colors ${
              activeTab === tab
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Leads Table */}
      {activeTab === 'leads' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left text-xs font-semibold text-gray-500 px-5 py-3 uppercase tracking-wide">Contact</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3 uppercase tracking-wide">Owner</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3 uppercase tracking-wide">Status</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3 uppercase tracking-wide">Last Follow-up</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3 uppercase tracking-wide">Next Action</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3 uppercase tracking-wide">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {leadsData.map(lead => (
                  <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{lead.contactName}</p>
                        <p className="text-xs text-gray-500">{lead.company}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
                          {getInitials(lead.ownerName)}
                        </div>
                        <span className="text-sm text-gray-700">{lead.ownerName.split(' ')[0]}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <select
                        value={lead.status}
                        onChange={e => setLeadsData(prev => prev.map(l => l.id === lead.id ? { ...l, status: e.target.value as typeof lead.status } : l))}
                        className={`text-xs font-medium px-2.5 py-1.5 rounded-full border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-300 ${statusColors[lead.status]}`}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="qualified">Qualified</option>
                        <option value="proposal">Proposal</option>
                        <option value="closed">Closed</option>
                      </select>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-gray-500">{lead.lastFollowup}</td>
                    <td className="px-4 py-3.5 text-sm text-gray-700">{lead.nextAction}</td>
                    <td className="px-4 py-3.5 text-sm font-semibold text-green-600">{lead.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Activity Feed */}
      {activeTab === 'activity' && (
        <div className="max-w-2xl space-y-3">
          {activityFeed.map(activity => (
            <div key={activity.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-start gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
                {getInitials(activity.member)}
              </div>
              <div>
                <p className="text-sm text-gray-800">
                  <span className="font-medium">{activity.member}</span> {activity.action}
                </p>
                <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                  <Clock size={10} />
                  {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Performance Chart */}
      {activeTab === 'performance' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-900 mb-5">Team Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} />
                <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="Leads" fill="#7C3AED" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Converted" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-4 mt-4 justify-center">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#7C3AED' }} />
              Total Leads
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#10B981' }} />
              Converted
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
