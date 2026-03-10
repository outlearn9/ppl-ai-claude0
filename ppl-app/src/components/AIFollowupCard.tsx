import { useState } from 'react';
import { Check, X, Edit3, Mail, Linkedin, Phone, MessageSquare, Clock, Zap } from 'lucide-react';
import type { AIFollowup } from '../data/mockData';

interface AIFollowupCardProps {
  followup: AIFollowup;
  onApprove?: (id: string) => void;
  onDismiss?: (id: string) => void;
}

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

const actionIcons = {
  email: Mail,
  linkedin: Linkedin,
  call: Phone,
  whatsapp: MessageSquare,
};

const actionColors = {
  email: 'text-blue-600 bg-blue-50',
  linkedin: 'text-blue-700 bg-blue-50',
  call: 'text-green-600 bg-green-50',
  whatsapp: 'text-green-500 bg-green-50',
};

const priorityColors = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-yellow-100 text-yellow-700',
  low: 'bg-gray-100 text-gray-600',
};

export default function AIFollowupCard({ followup, onApprove, onDismiss }: AIFollowupCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState(followup.messagePreview);

  const ActionIcon = actionIcons[followup.actionType];

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 card-hover">
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
          {getInitials(followup.contactName)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-gray-900 text-sm">{followup.contactName}</h3>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityColors[followup.priority]}`}>
              {followup.priority}
            </span>
          </div>
          <p className="text-xs text-gray-500">{followup.contactCompany}</p>
        </div>
        <div className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg ${actionColors[followup.actionType]}`}>
          <ActionIcon size={13} />
          <span className="capitalize">{followup.actionType}</span>
        </div>
      </div>

      {/* AI Badge */}
      <div className="flex items-center gap-1.5 mb-3">
        <Zap size={12} className="text-purple-500" />
        <span className="text-xs text-purple-600 font-medium">AI Generated</span>
      </div>

      {/* Message */}
      <div className="mb-4">
        {isEditing ? (
          <textarea
            className="w-full text-sm text-gray-700 bg-gray-50 border border-purple-200 rounded-lg p-3 resize-none focus:outline-none focus:ring-2 focus:ring-purple-300"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        ) : (
          <p className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3 leading-relaxed line-clamp-3">
            "{message}"
          </p>
        )}
      </div>

      {/* Timing */}
      <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
        <Clock size={13} className="text-purple-400" />
        <span>Suggested timing: <strong>{followup.suggestedTiming}</strong></span>
      </div>

      {/* Actions */}
      {followup.status === 'pending' && (
        <div className="flex gap-2">
          <button
            onClick={() => onApprove?.(followup.id)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-green-500 text-white text-sm font-medium rounded-lg hover:bg-green-600 transition-colors"
          >
            <Check size={15} />
            Approve
          </button>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center justify-center gap-1.5 px-3 py-2 border border-gray-200 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Edit3 size={15} />
          </button>
          <button
            onClick={() => onDismiss?.(followup.id)}
            className="flex items-center justify-center gap-1.5 px-3 py-2 bg-red-50 text-red-600 text-sm font-medium rounded-lg hover:bg-red-100 transition-colors"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {followup.status === 'approved' && (
        <div className="flex items-center gap-2 text-sm text-green-600 font-medium bg-green-50 rounded-lg px-3 py-2">
          <Check size={15} />
          Approved — Ready to send
        </div>
      )}

      {followup.status === 'sent' && (
        <div className="flex items-center gap-2 text-sm text-gray-500 font-medium bg-gray-50 rounded-lg px-3 py-2">
          <Mail size={15} />
          Sent
        </div>
      )}
    </div>
  );
}
