import { useState, useEffect } from 'react';
import { Edit2, Share2, Mail, Phone, Linkedin, Globe, Copy, Check, QrCode } from 'lucide-react';
import { api, type Card } from '../lib/api';

const TEMPLATES = [
  { id:'gradient-purple', label:'Purple', style:'linear-gradient(135deg, #4C1D95, #7C3AED, #4F46E5)' },
  { id:'gradient-dark', label:'Dark', style:'linear-gradient(135deg, #111827, #1F2937, #374151)' },
  { id:'gradient-ocean', label:'Ocean', style:'linear-gradient(135deg, #0C4A6E, #0369A1, #0EA5E9)' },
  { id:'gradient-rose', label:'Rose', style:'linear-gradient(135deg, #831843, #BE185D, #EC4899)' },
];

export default function MyCard() {
  const [card, setCard] = useState<Card|null>(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<Partial<Card>>({});
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getCards().then(cards => {
      if (cards.length > 0) { setCard(cards[0]); setForm(cards[0]); }
    }).finally(()=>setLoading(false));
  }, []);

  const save = async () => {
    if (!form) return;
    let updated: Card;
    if (card) {
      updated = await api.updateCard(card.id, form as Card);
    } else {
      updated = await api.createCard(form as Card);
    }
    setCard(updated);
    setEditing(false);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(card?.share_url || '');
    setCopied(true);
    setTimeout(()=>setCopied(false), 2000);
  };

  const template = TEMPLATES.find(t=>t.id===(card?.template||'gradient-purple')) || TEMPLATES[0];
  const editTemplate = TEMPLATES.find(t=>t.id===(form?.template||'gradient-purple')) || TEMPLATES[0];
  const currentTemplate = editing ? editTemplate : template;
  const display = editing ? form : card;

  if (loading) return <div className="flex items-center justify-center h-screen" style={{ color:'var(--text-muted)' }}>Loading...</div>;

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold" style={{ color:'var(--text-primary)' }}>My Digital Card</h1>
          <p className="text-sm mt-0.5" style={{ color:'var(--text-muted)' }}>Your professional identity, always in your pocket</p>
        </div>
        <button className="btn-primary" onClick={()=>editing?save():setEditing(true)}>
          {editing ? <><Check size={15}/>Save Card</> : <><Edit2 size={15}/>Edit Card</>}
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Card Preview */}
        <div>
          <p className="text-xs font-semibold mb-3 uppercase tracking-widest" style={{ color:'var(--text-muted)' }}>Preview</p>
          <div className="rounded-2xl p-7 aspect-[1.6/1] flex flex-col justify-between relative overflow-hidden shadow-2xl" style={{ background: currentTemplate.style }}>
            {/* Pattern */}
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10" style={{ background:'white', transform:'translate(30%,-30%)' }}/>
            <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full opacity-10" style={{ background:'white', transform:'translate(-30%,30%)' }}/>
            {/* Top */}
            <div className="flex items-center justify-between relative z-10">
              <div className="text-white font-bold text-2xl tracking-tight opacity-30">PPL</div>
              <QrCode size={28} className="text-white opacity-40"/>
            </div>
            {/* Bottom */}
            <div className="relative z-10">
              <h2 className="text-white text-2xl font-bold">{display?.name || 'Your Name'}</h2>
              <p className="text-white/70 text-sm mt-0.5">{display?.title || 'Your Title'}</p>
              <p className="text-white/60 text-xs mt-0.5">{display?.company || 'Your Company'}</p>
              <div className="flex gap-4 mt-3">
                {display?.email && <span className="text-white/60 text-xs">{display.email}</span>}
                {display?.phone && <span className="text-white/60 text-xs">{display.phone}</span>}
              </div>
            </div>
          </div>

          {/* Templates */}
          {editing && (
            <div className="mt-4">
              <p className="text-xs font-medium mb-2" style={{ color:'var(--text-secondary)' }}>Choose style</p>
              <div className="flex gap-2">
                {TEMPLATES.map(t=>(
                  <button key={t.id} onClick={()=>setForm({...form,template:t.id})} className="flex-1 rounded-xl h-12 transition-all" style={{ background:t.style, outline: form?.template===t.id?'2px solid var(--purple-light)':'none', outlineOffset:2 }} title={t.label}/>
                ))}
              </div>
            </div>
          )}

          {/* Share actions */}
          {!editing && card && (
            <div className="mt-5 flex gap-3">
              <button onClick={copyLink} className="btn-ghost flex-1 justify-center">
                {copied?<Check size={14}/>:<Copy size={14}/>}{copied?'Copied!':'Copy Link'}
              </button>
              <button onClick={()=>window.open(`mailto:?subject=My Digital Card&body=${card.share_url}`)} className="btn-ghost flex-1 justify-center">
                <Share2 size={14}/>Share
              </button>
            </div>
          )}

          {/* QR Code */}
          {!editing && card?.qr_url && (
            <div className="mt-5 surface p-5 text-center">
              <p className="text-xs font-medium mb-3" style={{ color:'var(--text-muted)' }}>Scan to connect</p>
              <img src={card.qr_url} alt="QR Code" className="w-32 h-32 mx-auto rounded-xl" style={{ background:'white', padding:8 }}/>
              <p className="text-xs mt-2" style={{ color:'var(--text-muted)' }}>{card.share_url}</p>
            </div>
          )}
        </div>

        {/* Edit form */}
        <div>
          <p className="text-xs font-semibold mb-3 uppercase tracking-widest" style={{ color:'var(--text-muted)' }}>
            {editing ? 'Edit Details' : 'Your Details'}
          </p>
          <div className="surface p-5 space-y-4">
            {[
              ['name','Name','Your full name'],['title','Title','Job title'],['company','Company','Company name'],
              ['email','Email','email@company.com'],['phone','Phone','+91 99999 00000'],
              ['linkedin','LinkedIn','linkedin.com/in/...'],['website','Website','yoursite.com'],
            ].map(([k,l,ph])=>(
              <div key={k}>
                <label className="text-xs font-medium mb-1.5 block" style={{ color:'var(--text-secondary)' }}>{l}</label>
                {editing ? (
                  <input className="input-dark" placeholder={ph} value={(form as any)[k]||''} onChange={e=>setForm({...form,[k]:e.target.value})}/>
                ) : (
                  <div className="flex items-center gap-2 py-2" style={{ color:'var(--text-primary)', fontSize:14 }}>
                    {k==='email'&&<Mail size={14} style={{ color:'var(--text-muted)' }}/>}
                    {k==='phone'&&<Phone size={14} style={{ color:'var(--text-muted)' }}/>}
                    {k==='linkedin'&&<Linkedin size={14} style={{ color:'var(--text-muted)' }}/>}
                    {k==='website'&&<Globe size={14} style={{ color:'var(--text-muted)' }}/>}
                    {(display as any)?.[k] || <span style={{ color:'var(--text-muted)' }}>—</span>}
                  </div>
                )}
              </div>
            ))}
            {editing && (
              <div>
                <label className="text-xs font-medium mb-1.5 block" style={{ color:'var(--text-secondary)' }}>Bio</label>
                <textarea className="input-dark" rows={3} placeholder="A short bio..." value={form?.bio||''} onChange={e=>setForm({...form,bio:e.target.value})}/>
              </div>
            )}
            {!editing && card?.bio && (
              <div>
                <label className="text-xs font-medium mb-1" style={{ color:'var(--text-muted)' }}>Bio</label>
                <p className="text-sm" style={{ color:'var(--text-secondary)' }}>{card.bio}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
