import { useState } from 'react';
import { Compass, Target, Filter, Zap } from 'lucide-react';
import { contacts } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

const industries = ['All', 'AI/ML', 'Fintech', 'SaaS', 'Design', 'Growth'];
const roles = ['All', 'Engineer', 'Investor', 'Product', 'Sales', 'Founder'];

const objectives = [
  'Find investors / raise funding',
  'Meet potential co-founders',
  'Discover B2B partnership opportunities',
  'Recruit top talent',
  'Learn from industry experts',
  'Find enterprise customers',
];

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

export default function Discover() {
  const navigate = useNavigate();
  const [selectedObjectives, setSelectedObjectives] = useState<string[]>(['Find investors / raise funding', 'Discover B2B partnership opportunities']);
  const [filterIndustry, setFilterIndustry] = useState('All');
  const [filterRole, setFilterRole] = useState('All');
  const [showObjectivesEdit, setShowObjectivesEdit] = useState(false);

  const toggleObjective = (obj: string) => {
    setSelectedObjectives(prev =>
      prev.includes(obj) ? prev.filter(o => o !== obj) : [...prev, obj]
    );
  };

  const sorted = [...contacts].sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));

  const getMatchColor = (score: number) => {
    if (score >= 90) return 'bg-green-100 text-green-700';
    if (score >= 75) return 'bg-blue-100 text-blue-700';
    return 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Compass size={22} className="text-purple-600" />
          Discover
        </h1>
        <p className="text-gray-500 text-sm mt-1">Find your best matches based on shared interests and objectives</p>
      </div>

      {/* Objectives Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Target size={16} className="text-purple-600" />
            <h2 className="font-semibold text-gray-900">Your Objectives</h2>
          </div>
          <button
            onClick={() => setShowObjectivesEdit(!showObjectivesEdit)}
            className="text-sm text-purple-600 font-medium hover:text-purple-700"
          >
            {showObjectivesEdit ? 'Done' : 'Edit'}
          </button>
        </div>

        {showObjectivesEdit ? (
          <div className="grid sm:grid-cols-2 gap-2">
            {objectives.map(obj => (
              <button
                key={obj}
                onClick={() => toggleObjective(obj)}
                className={`text-left text-sm px-3 py-2.5 rounded-xl border transition-all ${
                  selectedObjectives.includes(obj)
                    ? 'border-purple-300 bg-purple-50 text-purple-700 font-medium'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                {selectedObjectives.includes(obj) ? '✓ ' : ''}{obj}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {selectedObjectives.map(obj => (
              <span key={obj} className="text-sm bg-purple-100 text-purple-700 px-3 py-1.5 rounded-xl font-medium">
                {obj}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-5 flex-wrap">
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-gray-400" />
          <span className="text-sm text-gray-500 font-medium">Filter:</span>
        </div>
        <div className="flex gap-2 flex-wrap">
          {industries.map(ind => (
            <button
              key={ind}
              onClick={() => setFilterIndustry(ind)}
              className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${
                filterIndustry === ind
                  ? 'bg-purple-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-purple-300'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap">
          {roles.map(role => (
            <button
              key={role}
              onClick={() => setFilterRole(role)}
              className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${
                filterRole === role
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-indigo-300'
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      {/* Matches Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sorted.map(contact => (
          <div
            key={contact.id}
            className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 cursor-pointer card-hover relative overflow-hidden"
            onClick={() => navigate(`/contacts/${contact.id}`)}
          >
            {/* Match score badge */}
            <div className={`absolute top-4 right-4 flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${getMatchColor(contact.matchScore || 70)}`}>
              <Zap size={11} />
              {contact.matchScore || 70}% match
            </div>

            <div className="flex items-start gap-3 mb-4 pr-20">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-base shrink-0" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
                {getInitials(contact.name)}
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-gray-900">{contact.name}</h3>
                <p className="text-sm text-gray-500">{contact.role}</p>
                <p className="text-sm font-medium text-gray-700">{contact.company}</p>
              </div>
            </div>

            {contact.bio && (
              <p className="text-xs text-gray-500 mb-3 line-clamp-2 leading-relaxed">{contact.bio}</p>
            )}

            <div className="flex flex-wrap gap-1.5 mb-3">
              {contact.tags.map(tag => (
                <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{tag}</span>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-50">
              <span className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-lg">{contact.eventName}</span>
              <button
                className="text-purple-600 font-medium hover:text-purple-700"
                onClick={e => { e.stopPropagation(); navigate(`/contacts/${contact.id}`); }}
              >
                View Profile →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
