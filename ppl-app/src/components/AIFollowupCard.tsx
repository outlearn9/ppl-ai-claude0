import { useState } from 'react';
import { Check, X, Edit3, Mail, Linkedin, Phone, MessageSquare, Clock, Zap } from 'lucide-react';
import type { AIFollowup } from '../data/mockData';

interface AIFollowupCardProps {
  followup: AIFollowup;
  onApprove?: (id: string) => void;
  onDismiss?: (id: string) => void;
}

function initials(name: string) { return name.split(' ').map(n => n[0]).join('').toUpperCase(); }

const actionIcons = { email: Mail, linkedin: Linkedin, call: Phone, whatsapp: MessageSquare };

export default function AIFollowupCard({ followup, onApprove, onDismiss }: AIFollowupCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState(followup.messagePreview);
  const ActionIcon = actionIcons[followup.actionType];

  return (
    <div className="surface card-hover p-5">
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className="avatar w-10 h-10 text-sm shrink-0" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
          {initials(followup.contactName)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{followup.contactName}</h3>
            <span className={`badge priority-${followup.priority}`}>{followup.priority}</span>
          </div>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{followup.contactCompany}</p>
        </div>
        <div className={`badge action-${followup.actionType} shrink-0`}>
          <ActionIcon size={11} /><span className="capitalize ml-1">{followup.actionType}</span>
        </div>
      </div>

      {/* AI Badge */}
      <div className="flex items-center gap-1.5 mb-3">
        <Zap size={11} style={{ color: 'var(--purple-light)' }} />
        <span className="text-xs font-medium" style={{ color: 'var(--purple-light)' }}>AI Generated</span>
      </div>

      {/* Message */}
      <div className="mb-4">
        {isEditing ? (
          <textarea
            className="input-dark resize-none"
            rows={3}
            value={message}
            onChange={e => setMessage(e.target.value)}
          />
        ) : (
          <p className="text-sm leading-relaxed line-clamp-3 px-3 py-2.5 rounded-xl" style={{ color: 'var(--text-secondary)', background: 'var(--bg-elevated)' }}>
            "{message}"
          </p>
        )}
      </div>

      {/* Timing */}
      <div className="flex items-center gap-1.5 text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
        <Clock size={12} style={{ color: 'var(--purple-light)' }} />
        <span>Suggested: <strong style={{ color: 'var(--text-secondary)' }}>{followup.suggestedTiming}</strong></span>
      </div>

      {/* Actions */}
      {followup.status === 'pending' && (
        <div className="flex gap-2">
          <button onClick={() => onApprove?.(followup.id)} className="btn-success flex-1 justify-center" style={{ fontSize: 13, padding: '7px 12px' }}>
            <Check size={14} />Approve
          </button>
          <button onClick={() => setIsEditing(!isEditing)} className="btn-ghost" style={{ fontSize: 13, padding: '7px 12px' }}>
            <Edit3 size={14} />
          </button>
          <button onClick={() => onDismiss?.(followup.id)} className="btn-danger" style={{ fontSize: 13, padding: '7px 12px' }}>
            <X size={14} />
          </button>
        </div>
      )}

      {followup.status === 'approved' && (
        <div className="flex items-center gap-2 text-sm font-medium px-3 py-2.5 rounded-xl" style={{ background: 'rgba(16,185,129,0.1)', color: '#34D399' }}>
          <Check size={14} />Approved — Ready to send
        </div>
      )}

      {followup.status === 'sent' && (
        <div className="flex items-center gap-2 text-sm font-medium px-3 py-2.5 rounded-xl" style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}>
          <Mail size={14} />Sent
        </div>
      )}
    </div>
  );
}
