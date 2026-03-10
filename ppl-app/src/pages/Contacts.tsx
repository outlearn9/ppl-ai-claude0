import { useState } from 'react';
import { Search, Grid, List, Users } from 'lucide-react';
import { contacts, events } from '../data/mockData';
import ContactCard from '../components/ContactCard';

export default function Contacts() {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [filterEvent, setFilterEvent] = useState('all');
  const [filterTag, setFilterTag] = useState('all');

  const allTags = Array.from(new Set(contacts.flatMap(c => c.tags)));

  const filtered = contacts.filter(c => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase()) ||
      c.role.toLowerCase().includes(search.toLowerCase());
    const matchEvent = filterEvent === 'all' || c.eventId === filterEvent;
    const matchTag = filterTag === 'all' || c.tags.includes(filterTag);
    return matchSearch && matchEvent && matchTag;
  });

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Contacts</h1>
        <p className="text-gray-500 text-sm mt-1">{contacts.length} total connections</p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative flex-1 min-w-48">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search contacts..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
          />
        </div>
        <select
          value={filterEvent}
          onChange={e => setFilterEvent(e.target.value)}
          className="px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 text-gray-600"
        >
          <option value="all">All Events</option>
          {events.map(e => (
            <option key={e.id} value={e.id}>{e.name}</option>
          ))}
        </select>
        <select
          value={filterTag}
          onChange={e => setFilterTag(e.target.value)}
          className="px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 text-gray-600"
        >
          <option value="all">All Tags</option>
          {allTags.map(tag => (
            <option key={tag} value={tag}>{tag}</option>
          ))}
        </select>
        <div className="flex bg-white border border-gray-200 rounded-xl overflow-hidden">
          <button
            onClick={() => setView('grid')}
            className={`px-3 py-2.5 transition-colors ${view === 'grid' ? 'bg-purple-600 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            <Grid size={16} />
          </button>
          <button
            onClick={() => setView('list')}
            className={`px-3 py-2.5 transition-colors ${view === 'list' ? 'bg-purple-600 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            <List size={16} />
          </button>
        </div>
      </div>

      {/* Contacts */}
      {filtered.length > 0 ? (
        view === 'grid' ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map(c => <ContactCard key={c.id} contact={c} view="grid" />)}
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map(c => <ContactCard key={c.id} contact={c} view="list" />)}
          </div>
        )
      ) : (
        <div className="text-center py-16 text-gray-500">
          <Users size={40} className="mx-auto mb-3 text-gray-300" />
          <p className="font-medium">No contacts found</p>
          <p className="text-sm">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
