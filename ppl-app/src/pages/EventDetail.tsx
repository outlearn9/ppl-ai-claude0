import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Users, QrCode, Smartphone, Linkedin, MessageCircle, FileText, Plus } from 'lucide-react';
import { api, type Event, type Contact } from '../lib/api';

function initials(name: string) { return name.split(' ').map(n=>n[0]).join('').toUpperCase(); }

export default function EventDetail() {
  const { id } = useParams<{id:string}>();
  const navigate = useNavigate();
  const [event, setEvent] = useState<Event|null>(null);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [tab, setTab] = useState<'contacts'|'notes'|'add'>('contacts');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    Promise.all([api.getEvent(id), api.getContacts({ event_id: id })])
      .then(([ev,cs]) => { setEvent(ev); setContacts(cs); })
      .finally(()=>setLoading(false));
  }, [id]);

  const addMethods = [
    { icon: QrCode, label:'PPL QR Code', desc:'Scan PPL user QR to add contact instantly', color:'rgba(124,58,237,0.15)', textColor:'#A78BFA' },
    { icon: Linkedin, label:'LinkedIn QR', desc:'Scan LinkedIn profile QR code', color:'rgba(10,102,194,0.15)', textColor:'#60A5FA' },
    { icon: MessageCircle, label:'WhatsApp QR', desc:'Scan WhatsApp contact QR', color:'rgba(37,211,102,0.15)', textColor:'#34D399' },
    { icon: Smartphone, label:'NFC Tap', desc:'Tap phones to exchange contact info', color:'rgba(245,158,11,0.15)', textColor:'#FCD34D' },
    { icon: FileText, label:'Manual Entry', desc:'Fill in contact details manually', color:'rgba(255,255,255,0.05)', textColor:'var(--text-secondary)' },
    { icon: Plus, label:'Direct URL', desc:'Enter a profile or website URL', color:'rgba(16,185,129,0.15)', textColor:'#34D399' },
  ];

  if (loading) return <div className="flex items-center justify-center h-screen" style={{ color:'var(--text-muted)' }}>Loading...</div>;
  if (!event) return <div className="p-8 text-center" style={{ color:'var(--text-muted)' }}>Event not found.</div>;

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">
      <button onClick={()=>navigate('/events')} className="flex items-center gap-2 text-sm mb-6 transition-all hover:opacity-80" style={{ color:'var(--text-muted)' }}>
        <ArrowLeft size={16}/>Events
      </button>

      {/* Header */}
      <div className="surface p-6 mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-5" style={{ background:'radial-gradient(circle,#7C3AED,transparent)', transform:'translate(20%,-20%)' }}/>
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold" style={{ color:'var(--text-primary)' }}>{event.name}</h1>
            <div className="flex flex-wrap gap-4 mt-2">
              <div className="flex items-center gap-1.5">
                <Calendar size={13} style={{ color:'var(--text-muted)' }}/>
                <span className="text-sm" style={{ color:'var(--text-secondary)' }}>{event.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin size={13} style={{ color:'var(--text-muted)' }}/>
                <span className="text-sm" style={{ color:'var(--text-secondary)' }}>{event.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users size={13} style={{ color:'var(--text-muted)' }}/>
                <span className="text-sm" style={{ color:'var(--text-secondary)' }}>{event.contact_count} contacts</span>
              </div>
            </div>
          </div>
          <span className={`badge status-${event.status}`}>{event.status}</span>
        </div>
        {event.description && <p className="text-sm mt-4" style={{ color:'var(--text-muted)' }}>{event.description}</p>}
        {event.objectives && (
          <div className="mt-4 rounded-xl p-4" style={{ background:'var(--bg-elevated)' }}>
            <p className="text-xs font-semibold mb-1" style={{ color:'var(--purple-light)' }}>Seeking</p>
            <p className="text-sm" style={{ color:'var(--text-secondary)' }}>{event.objectives}</p>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-6 mb-6" style={{ borderBottom:'1px solid var(--border)' }}>
        {(['contacts','add','notes'] as const).map(t=>(
          <button key={t} onClick={()=>setTab(t)} className={`text-sm font-medium capitalize transition-all ${tab===t?'tab-active':'tab-inactive'}`}>
            {t==='contacts'?`Contacts (${contacts.length})`:t==='add'?'Add People':'Notes'}
          </button>
        ))}
      </div>

      {/* Contacts */}
      {tab==='contacts' && (
        <div className="surface overflow-hidden">
          {contacts.length === 0 ? (
            <div className="text-center py-16">
              <Users size={32} className="mx-auto mb-3" style={{ color:'var(--text-muted)' }}/>
              <p className="font-medium mb-1" style={{ color:'var(--text-primary)' }}>No contacts yet</p>
              <p className="text-sm" style={{ color:'var(--text-muted)' }}>Go to "Add People" to start adding contacts from this event</p>
            </div>
          ) : contacts.map((c,i) => (
            <div key={c.id} onClick={()=>navigate(`/contacts/${c.id}`)} className="flex items-center gap-4 px-6 py-4 cursor-pointer hover:bg-white/[0.02] transition-all" style={{ borderBottom: i<contacts.length-1?'1px solid var(--border)':'none' }}>
              <div className="avatar w-9 h-9 text-xs shrink-0" style={{ background:c.avatar_color }}>{initials(c.name)}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium" style={{ color:'var(--text-primary)' }}>{c.name}</p>
                <p className="text-xs" style={{ color:'var(--text-muted)' }}>{c.role} · {c.company}</p>
              </div>
              <div className="flex flex-wrap gap-1">
                {c.tags.slice(0,2).map(t=><span key={t} className="badge" style={{ background:'var(--bg-elevated)', color:'var(--text-secondary)', fontSize:10 }}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add People */}
      {tab==='add' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {addMethods.map(m => {
            const Icon = m.icon;
            return (
              <button key={m.label} className="surface card-hover p-5 text-left transition-all hover:border-purple-500/30">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background:m.color }}>
                  <Icon size={18} style={{ color:m.textColor }}/>
                </div>
                <h3 className="font-semibold text-sm mb-1" style={{ color:'var(--text-primary)' }}>{m.label}</h3>
                <p className="text-xs" style={{ color:'var(--text-muted)' }}>{m.desc}</p>
              </button>
            );
          })}
        </div>
      )}

      {/* Notes */}
      {tab==='notes' && (
        <div className="surface p-6">
          <textarea className="input-dark" rows={6} placeholder="Add event notes, key takeaways, observations..."/>
          <button className="btn-primary mt-3">Save Notes</button>
        </div>
      )}
    </div>
  );
}
