import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Target, QrCode, Linkedin, MessageSquare, UserPlus, Wifi, Users, FileText, Lightbulb, X } from 'lucide-react';
import { events, contacts } from '../data/mockData';
import ContactCard from '../components/ContactCard';

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'contacts' | 'notes' | 'matches'>('contacts');
  const [showAddModal, setShowAddModal] = useState<string | null>(null);
  const [notes, setNotes] = useState<string[]>(['Great keynote session on AI trends', 'Venue layout makes it easy to network during breaks']);
  const [newNote, setNewNote] = useState('');

  const event = events.find(e => e.id === id);
  if (!event) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-500">Event not found.</p>
        <button onClick={() => navigate('/events')} className="mt-4 text-purple-600">Back to Events</button>
      </div>
    );
  }

  const eventContacts = contacts.filter(c => c.eventId === id);

  const addContact = [
    { id: 'qr', label: 'QR Scan', icon: QrCode, desc: 'Scan their QR code' },
    { id: 'linkedin', label: 'LinkedIn QR', icon: Linkedin, desc: 'Scan LinkedIn QR code' },
    { id: 'whatsapp', label: 'WhatsApp QR', icon: MessageSquare, desc: 'Scan WhatsApp QR code' },
    { id: 'manual', label: 'Manual Form', icon: UserPlus, desc: 'Enter details manually' },
    { id: 'nfc', label: 'NFC Tap', icon: Wifi, desc: 'Tap NFC-enabled device' },
  ];

  const statusColors: Record<string, string> = {
    upcoming: 'bg-blue-100 text-blue-700',
    active: 'bg-green-100 text-green-700',
    past: 'bg-gray-100 text-gray-600',
  };

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">
      {/* Back button */}
      <button
        onClick={() => navigate('/events')}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-5 text-sm font-medium transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Events
      </button>

      {/* Event Header */}
      <div className="rounded-2xl p-6 text-white mb-6" style={{ background: 'linear-gradient(135deg, #4C1D95, #7C3AED)' }}>
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium bg-white/20 text-white`}>
                {event.type}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[event.status]}`}>
                {event.status}
              </span>
            </div>
            <h1 className="text-2xl font-bold mb-3">{event.name}</h1>
            <div className="flex items-center gap-4 text-purple-200 text-sm flex-wrap">
              <span className="flex items-center gap-1.5"><Calendar size={14} />{new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              <span className="flex items-center gap-1.5"><MapPin size={14} />{event.location}</span>
              <span className="flex items-center gap-1.5"><Users size={14} />{eventContacts.length} contacts</span>
            </div>
          </div>
        </div>

        {event.objectives && (
          <div className="mt-4 bg-white/10 rounded-xl p-3">
            <div className="flex items-center gap-2 text-purple-200 text-xs font-medium mb-1">
              <Target size={13} />
              YOUR OBJECTIVES
            </div>
            <p className="text-white text-sm">{event.objectives}</p>
          </div>
        )}
      </div>

      {/* Add Contact Buttons */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-5">
        <p className="text-sm font-medium text-gray-700 mb-3">Add Contact via:</p>
        <div className="flex gap-2 flex-wrap">
          {addContact.map(method => {
            const Icon = method.icon;
            return (
              <button
                key={method.id}
                onClick={() => setShowAddModal(method.id)}
                className="flex items-center gap-2 px-3 py-2 bg-purple-50 text-purple-700 text-sm font-medium rounded-lg hover:bg-purple-100 transition-colors"
              >
                <Icon size={14} />
                {method.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-5">
        {(['contacts', 'notes', 'matches'] as const).map(tab => (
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
            {tab === 'contacts' && ` (${eventContacts.length})`}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'contacts' && (
        <div>
          {eventContacts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {eventContacts.map(c => <ContactCard key={c.id} contact={c} />)}
            </div>
          ) : (
            <div className="text-center py-16 text-gray-500">
              <Users size={40} className="mx-auto mb-3 text-gray-300" />
              <p className="font-medium">No contacts yet</p>
              <p className="text-sm">Use the add contact buttons above to start networking!</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'notes' && (
        <div className="max-w-2xl">
          <div className="space-y-3 mb-4">
            {notes.map((note, i) => (
              <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-start gap-3">
                <FileText size={16} className="text-purple-400 mt-0.5 shrink-0" />
                <p className="text-sm text-gray-700">{note}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newNote}
              onChange={e => setNewNote(e.target.value)}
              placeholder="Add a note about this event..."
              className="flex-1 px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
              onKeyDown={e => {
                if (e.key === 'Enter' && newNote.trim()) {
                  setNotes(p => [...p, newNote.trim()]);
                  setNewNote('');
                }
              }}
            />
            <button
              onClick={() => {
                if (newNote.trim()) {
                  setNotes(p => [...p, newNote.trim()]);
                  setNewNote('');
                }
              }}
              className="px-4 py-2.5 text-white text-sm font-medium rounded-xl"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}
            >
              Add
            </button>
          </div>
        </div>
      )}

      {activeTab === 'matches' && (
        <div className="max-w-2xl space-y-3">
          <div className="bg-purple-50 border border-purple-100 rounded-xl p-4">
            <div className="flex items-center gap-2 text-purple-700 text-sm font-medium mb-1">
              <Lightbulb size={16} />
              AI-Powered Matching Active
            </div>
            <p className="text-purple-600 text-sm">Based on your objectives, here are your best potential matches at this event.</p>
          </div>
          {eventContacts.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0)).map(c => (
            <div key={c.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
                {c.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900 text-sm">{c.name}</p>
                <p className="text-xs text-gray-500">{c.role} · {c.company}</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-purple-600">{c.matchScore || 70}%</div>
                <div className="text-xs text-gray-400">match</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Contact Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">
                {addContact.find(m => m.id === showAddModal)?.label}
              </h3>
              <button onClick={() => setShowAddModal(null)} className="p-1.5 hover:bg-gray-100 rounded-lg">
                <X size={16} className="text-gray-500" />
              </button>
            </div>
            <div className="px-5 py-6 text-center">
              {showAddModal === 'qr' || showAddModal === 'linkedin' || showAddModal === 'whatsapp' || showAddModal === 'nfc' ? (
                <div>
                  <div className="w-32 h-32 mx-auto bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
                    <QrCode size={60} className="text-gray-400" />
                  </div>
                  <p className="text-sm text-gray-600">
                    {showAddModal === 'nfc' ? 'Hold your phone near their device...' : 'Point camera at QR code to scan'}
                  </p>
                </div>
              ) : (
                <div className="space-y-3 text-left">
                  <input placeholder="Full Name" className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-300" />
                  <input placeholder="Company" className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-300" />
                  <input placeholder="Role / Title" className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-300" />
                  <input placeholder="Email" className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-300" />
                  <button
                    onClick={() => setShowAddModal(null)}
                    className="w-full py-2.5 text-white text-sm font-medium rounded-xl"
                    style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}
                  >
                    Add Contact
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
