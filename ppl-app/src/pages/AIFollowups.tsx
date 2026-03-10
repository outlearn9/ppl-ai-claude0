import { useState } from 'react';
import { Zap, Check, Clock, Send } from 'lucide-react';
import { aiFollowups as initialFollowups } from '../data/mockData';
import AIFollowupCard from '../components/AIFollowupCard';

export default function AIFollowups() {
  const [followups, setFollowups] = useState(initialFollowups);

  const handleApprove = (id: string) => {
    setFollowups(prev => prev.map(f => f.id === id ? { ...f, status: 'approved' as const } : f));
  };

  const handleDismiss = (id: string) => {
    setFollowups(prev => prev.map(f => f.id === id ? { ...f, status: 'dismissed' as const } : f));
  };

  const pending = followups.filter(f => f.status === 'pending');
  const approved = followups.filter(f => f.status === 'approved');
  const sent = followups.filter(f => f.status === 'sent');
  const dismissed = followups.filter(f => f.status === 'dismissed');

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="rounded-2xl p-6 text-white mb-6" style={{ background: 'linear-gradient(135deg, #4C1D95, #7C3AED, #4F46E5)' }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
            <Zap size={18} className="text-white" />
          </div>
          <h1 className="text-xl font-bold">AI Follow-ups</h1>
        </div>
        <p className="text-purple-200 text-sm">Smart follow-up suggestions based on your conversations and objectives.</p>
        <div className="flex gap-4 mt-4">
          <div className="text-center">
            <div className="text-2xl font-bold">{pending.length}</div>
            <div className="text-purple-300 text-xs">Pending</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{approved.length}</div>
            <div className="text-purple-300 text-xs">Approved</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{sent.length}</div>
            <div className="text-purple-300 text-xs">Sent</div>
          </div>
        </div>
      </div>

      {/* Pending */}
      {pending.length > 0 && (
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Clock size={16} className="text-orange-500" />
            <h2 className="font-semibold text-gray-900">Pending Review</h2>
            <span className="bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded-full font-medium">{pending.length}</span>
          </div>
          <div className="space-y-4">
            {pending.map(f => (
              <AIFollowupCard
                key={f.id}
                followup={f}
                onApprove={handleApprove}
                onDismiss={handleDismiss}
              />
            ))}
          </div>
        </section>
      )}

      {/* Approved */}
      {approved.length > 0 && (
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Check size={16} className="text-green-500" />
            <h2 className="font-semibold text-gray-900">Approved — Ready to Send</h2>
            <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium">{approved.length}</span>
          </div>
          <div className="space-y-4">
            {approved.map(f => (
              <AIFollowupCard key={f.id} followup={f} />
            ))}
          </div>
        </section>
      )}

      {/* Sent */}
      {sent.length > 0 && (
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Send size={16} className="text-blue-500" />
            <h2 className="font-semibold text-gray-900">Sent History</h2>
            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-medium">{sent.length}</span>
          </div>
          <div className="space-y-4">
            {sent.map(f => (
              <AIFollowupCard key={f.id} followup={f} />
            ))}
          </div>
        </section>
      )}

      {dismissed.length > 0 && (
        <section>
          <details>
            <summary className="text-sm text-gray-400 cursor-pointer hover:text-gray-600 mb-3">
              {dismissed.length} dismissed suggestions
            </summary>
            <div className="space-y-3 mt-3">
              {dismissed.map(f => (
                <div key={f.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 opacity-50">
                  <p className="text-sm text-gray-500">{f.contactName} — {f.messagePreview.slice(0, 60)}...</p>
                </div>
              ))}
            </div>
          </details>
        </section>
      )}

      {pending.length === 0 && approved.length === 0 && sent.length === 0 && (
        <div className="text-center py-16 text-gray-500">
          <Zap size={40} className="mx-auto mb-3 text-gray-300" />
          <p className="font-medium">No follow-up suggestions yet</p>
          <p className="text-sm">Add contacts at events and AI will suggest personalized follow-ups.</p>
        </div>
      )}
    </div>
  );
}
