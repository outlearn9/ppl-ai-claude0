import { useState, useEffect } from 'react';
import { Compass, Sparkles, X, Plus } from 'lucide-react';
import { api, type Match } from '../lib/api';

function initials(name: string) { return name.split(' ').map(n=>n[0]).join('').toUpperCase(); }
const COLORS = ['#7C3AED','#DB2777','#0891B2','#D97706','#059669'];

const SEEKING_OPTIONS = ['Investors','Partners','Clients','Co-founders','Distributors','Engineers','Advisors'];
const OFFERING_OPTIONS = ['AI Tools','SaaS Platform','Distribution','Investment','Mentorship','Technical Expertise','Market Access'];

export default function Discover() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [seeking, setSeeking] = useState<string[]>(['Investors','Partners']);
  const [offering, setOffering] = useState<string[]>(['AI Tools','SaaS Platform']);

  useEffect(() => { api.getMatches().then(setMatches).finally(()=>setLoading(false)); }, []);

  const toggle = (list: string[], setList: (v:string[])=>void, item: string) => {
    setList(list.includes(item) ? list.filter(x=>x!==item) : [...list, item]);
  };

  const updateProfile = async () => {
    await api.updateProfile(seeking, offering);
  };

  const matchColor = (score: number) => {
    if (score >= 90) return '#34D399';
    if (score >= 75) return '#FCD34D';
    return '#A78BFA';
  };

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold flex items-center gap-2" style={{ color:'var(--text-primary)' }}>
          <Compass size={20} style={{ color:'var(--purple-light)' }}/>Discover
        </h1>
        <p className="text-sm mt-0.5" style={{ color:'var(--text-muted)' }}>AI-powered connection matching based on your goals</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Profile setup */}
        <div className="space-y-5">
          {/* Seeking */}
          <div className="surface p-5">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color:'var(--text-primary)' }}>
              <Sparkles size={14} style={{ color:'var(--purple-light)' }}/>What are you seeking?
            </h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {SEEKING_OPTIONS.map(opt => (
                <button key={opt} onClick={()=>toggle(seeking,setSeeking,opt)} className={`badge transition-all ${seeking.includes(opt)?'cursor-pointer':'cursor-pointer'}`}
                  style={{ background: seeking.includes(opt)?'rgba(124,58,237,0.25)':'var(--bg-elevated)', color: seeking.includes(opt)?'var(--purple-light)':'var(--text-muted)', border:`1px solid ${seeking.includes(opt)?'rgba(124,58,237,0.4)':'var(--border)'}` }}>
                  {seeking.includes(opt)?<X size={9}/>:<Plus size={9}/>}{opt}
                </button>
              ))}
            </div>
          </div>

          {/* Offering */}
          <div className="surface p-5">
            <h3 className="text-sm font-semibold mb-3" style={{ color:'var(--text-primary)' }}>What do you offer?</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {OFFERING_OPTIONS.map(opt => (
                <button key={opt} onClick={()=>toggle(offering,setOffering,opt)} className="badge transition-all"
                  style={{ background: offering.includes(opt)?'rgba(16,185,129,0.2)':'var(--bg-elevated)', color: offering.includes(opt)?'#34D399':'var(--text-muted)', border:`1px solid ${offering.includes(opt)?'rgba(16,185,129,0.3)':'var(--border)'}` }}>
                  {offering.includes(opt)?<X size={9}/>:<Plus size={9}/>}{opt}
                </button>
              ))}
            </div>
          </div>

          <button className="btn-primary w-full justify-center" onClick={updateProfile}>
            <Sparkles size={14}/>Update Profile
          </button>
        </div>

        {/* Right: Matches */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold" style={{ color:'var(--text-primary)' }}>Suggested Connections</h2>
            <span className="badge" style={{ background:'rgba(124,58,237,0.15)', color:'var(--purple-light)' }}>{matches.length} matches</span>
          </div>

          {loading ? (
            <div className="text-center py-20" style={{ color:'var(--text-muted)' }}>Finding matches...</div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {matches.map((m, i) => (
                <div key={m.id} className="surface card-hover p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="avatar w-11 h-11 text-sm shrink-0" style={{ background: COLORS[i%COLORS.length] }}>{initials(m.name)}</div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm" style={{ color:'var(--text-primary)' }}>{m.name}</p>
                      <p className="text-xs" style={{ color:'var(--text-muted)' }}>{m.role} · {m.company}</p>
                    </div>
                    {/* Match score */}
                    <div className="shrink-0 text-center">
                      <div className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm" style={{ background:`rgba(${m.match_score>=90?'16,185,129':m.match_score>=75?'245,158,11':'124,58,237'},0.15)`, color: matchColor(m.match_score) }}>
                        {m.match_score}%
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {m.mutual_interests.map(tag=>(
                      <span key={tag} className="badge" style={{ background:'var(--bg-elevated)', color:'var(--text-secondary)', fontSize:10 }}>{tag}</span>
                    ))}
                  </div>
                  <p className="text-xs mb-4" style={{ color:'var(--text-muted)' }}>Met at {m.event_name}</p>
                  <button className="btn-primary w-full justify-center" style={{ fontSize:13, padding:'7px 14px' }}>
                    <Sparkles size={13}/>Connect
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
