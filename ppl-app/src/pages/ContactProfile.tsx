import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Linkedin, Plus, X, Tag, MessageSquare, Zap, Image } from 'lucide-react';
import { contacts, aiFollowups } from '../data/mockData';
import AIFollowupCard from '../components/AIFollowupCard';

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

const tagColors = [
  'bg-purple-100 text-purple-700',
  'bg-blue-100 text-blue-700',
  'bg-green-100 text-green-700',
  'bg-orange-100 text-orange-700',
];

export default function ContactProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const contact = contacts.find(c => c.id === id);

  const [tags, setTags] = useState(contact?.tags || []);
  const [newTag, setNewTag] = useState('');
  const [notes, setNotes] = useState(contact?.notes || []);
  const [newNote, setNewNote] = useState('');
  const [showTagInput, setShowTagInput] = useState(false);

  if (!contact) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-500">Contact not found.</p>
        <button onClick={() => navigate('/contacts')} className="mt-4 text-purple-600">Back to Contacts</button>
      </div>
    );
  }

  const contactFollowups = aiFollowups.filter(f => f.contactId === id);

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags(p => [...p, newTag.trim()]);
      setNewTag('');
      setShowTagInput(false);
    }
  };

  const removeTag = (tag: string) => setTags(p => p.filter(t => t !== tag));

  const addNote = () => {
    if (newNote.trim()) {
      setNotes(p => [...p, newNote.trim()]);
      setNewNote('');
    }
  };

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <button
        onClick={() => navigate('/contacts')}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-5 text-sm font-medium"
      >
        <ArrowLeft size={16} />
        Back to Contacts
      </button>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Gradient header */}
            <div className="h-20" style={{ background: 'linear-gradient(135deg, #4C1D95, #7C3AED)' }} />
            <div className="px-5 pb-5 -mt-8">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-bold mb-3 shadow-lg" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
                {getInitials(contact.name)}
              </div>
              {contact.matchScore && (
                <div className="inline-flex items-center gap-1 bg-purple-100 text-purple-700 text-xs font-bold px-2.5 py-1 rounded-full mb-3">
                  <Zap size={11} />
                  {contact.matchScore}% match
                </div>
              )}
              <h1 className="text-xl font-bold text-gray-900">{contact.name}</h1>
              <p className="text-gray-500 text-sm">{contact.role}</p>
              <p className="text-gray-700 text-sm font-medium">{contact.company}</p>

              {contact.bio && (
                <p className="text-gray-500 text-xs mt-3 leading-relaxed">{contact.bio}</p>
              )}

              <div className="mt-4 space-y-2.5">
                <a href={`mailto:${contact.email}`} className="flex items-center gap-2.5 text-sm text-gray-600 hover:text-purple-600 transition-colors">
                  <Mail size={15} className="text-purple-400 shrink-0" />
                  <span className="truncate">{contact.email}</span>
                </a>
                <a href={`tel:${contact.phone}`} className="flex items-center gap-2.5 text-sm text-gray-600 hover:text-purple-600 transition-colors">
                  <Phone size={15} className="text-purple-400 shrink-0" />
                  <span>{contact.phone}</span>
                </a>
                <a href={`https://${contact.linkedin}`} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-sm text-blue-600 hover:text-blue-700 transition-colors">
                  <Linkedin size={15} className="shrink-0" />
                  <span className="truncate">LinkedIn Profile</span>
                </a>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-400 mb-2">Event</p>
                <span className="text-xs bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-lg font-medium">
                  {contact.eventName}
                </span>
              </div>
            </div>
          </div>

          {/* Meeting History */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mt-4">
            <h3 className="font-semibold text-gray-900 text-sm mb-3">Meeting History</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-gray-700">{contact.eventName}</p>
                  <p className="text-xs text-gray-400">{contact.lastInteraction}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Details */}
        <div className="lg:col-span-2 space-y-5">
          {/* Tags */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <Tag size={15} className="text-purple-500" />
                Tags
              </h3>
              <button
                onClick={() => setShowTagInput(!showTagInput)}
                className="flex items-center gap-1 text-purple-600 text-xs font-medium hover:text-purple-700"
              >
                <Plus size={13} />
                Add Tag
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, i) => (
                <div key={tag} className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium ${tagColors[i % tagColors.length]}`}>
                  {tag}
                  <button onClick={() => removeTag(tag)} className="hover:opacity-70">
                    <X size={11} />
                  </button>
                </div>
              ))}
            </div>
            {showTagInput && (
              <div className="flex gap-2 mt-3">
                <input
                  type="text"
                  value={newTag}
                  onChange={e => setNewTag(e.target.value)}
                  placeholder="New tag..."
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
                  onKeyDown={e => e.key === 'Enter' && addTag()}
                />
                <button onClick={addTag} className="px-3 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700">
                  Add
                </button>
              </div>
            )}
          </div>

          {/* Notes */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-3">
              <MessageSquare size={15} className="text-purple-500" />
              Notes
            </h3>
            <div className="space-y-2 mb-3">
              {notes.map((note, i) => (
                <div key={i} className="text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-2.5 flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                  {note}
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newNote}
                onChange={e => setNewNote(e.target.value)}
                placeholder="Add a note..."
                className="flex-1 px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
                onKeyDown={e => e.key === 'Enter' && addNote()}
              />
              <button onClick={addNote} className="px-4 py-2.5 bg-purple-600 text-white text-sm rounded-xl hover:bg-purple-700">
                Add
              </button>
            </div>
          </div>

          {/* AI Follow-up Suggestions */}
          {contactFollowups.length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-3">
                <Zap size={15} className="text-purple-500" />
                AI Follow-up Suggestions
              </h3>
              <div className="space-y-3">
                {contactFollowups.map(f => <AIFollowupCard key={f.id} followup={f} />)}
              </div>
            </div>
          )}

          {/* Shared Media */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-3">
              <Image size={15} className="text-purple-500" />
              Shared Media
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center text-gray-300 text-xs">
                  <Image size={20} />
                </div>
              ))}
              <button className="aspect-square bg-purple-50 rounded-lg flex items-center justify-center text-purple-400 hover:bg-purple-100 transition-colors">
                <Plus size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
