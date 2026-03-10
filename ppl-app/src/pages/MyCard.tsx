import { useState } from 'react';
import { Edit3, QrCode, Copy, Mail, MessageSquare, Download, Check, Globe, Phone } from 'lucide-react';
import { currentUser } from '../data/mockData';

const templates = [
  { id: 'purple', label: 'Purple Gradient', bg: 'linear-gradient(135deg, #4C1D95, #7C3AED)', text: 'text-white' },
  { id: 'dark', label: 'Dark Pro', bg: 'linear-gradient(135deg, #0F172A, #1E293B)', text: 'text-white' },
  { id: 'ocean', label: 'Ocean', bg: 'linear-gradient(135deg, #0EA5E9, #2563EB)', text: 'text-white' },
  { id: 'sunset', label: 'Sunset', bg: 'linear-gradient(135deg, #F97316, #EC4899)', text: 'text-white' },
];

export default function MyCard() {
  const [isEditing, setIsEditing] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('purple');
  const [copied, setCopied] = useState(false);
  const [userData, setUserData] = useState(currentUser);

  const currentTemplate = templates.find(t => t.id === selectedTemplate)!;

  const handleCopy = () => {
    navigator.clipboard.writeText(`https://pplai.com/card/${userData.name.replace(' ', '').toLowerCase()}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Digital Card</h1>
          <p className="text-gray-500 text-sm mt-1">Share your professional identity instantly</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl transition-all ${
            isEditing
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'border border-gray-200 text-gray-700 hover:bg-gray-50 bg-white'
          }`}
        >
          <Edit3 size={15} />
          {isEditing ? 'Save Card' : 'Edit Card'}
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Card Preview */}
        <div>
          <h2 className="text-sm font-semibold text-gray-700 mb-3">Card Preview</h2>
          <div
            className="rounded-2xl p-6 shadow-xl text-white relative overflow-hidden min-h-48"
            style={{ background: currentTemplate.bg }}
          >
            {/* Decorative circles */}
            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10" />
            <div className="absolute -bottom-10 -left-6 w-40 h-40 rounded-full bg-white/5" />

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-white font-bold text-lg mb-3">
                    {userData.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 className="text-xl font-bold">{userData.name}</h3>
                  <p className="text-white/80 text-sm">{userData.title}</p>
                  <p className="text-white/60 text-sm">{userData.company}</p>
                </div>
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shrink-0">
                  <QrCode size={40} className="text-gray-800" />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-white/80 text-xs">
                  <Mail size={11} />
                  <span>{userData.email}</span>
                </div>
                <div className="flex items-center gap-2 text-white/80 text-xs">
                  <Phone size={11} />
                  <span>{userData.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-white/80 text-xs">
                  <Globe size={11} />
                  <span>{userData.website}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Template selector */}
          <h3 className="text-sm font-semibold text-gray-700 mt-4 mb-2">Templates</h3>
          <div className="flex gap-2">
            {templates.map(template => (
              <button
                key={template.id}
                onClick={() => setSelectedTemplate(template.id)}
                className={`w-10 h-10 rounded-xl transition-all ${selectedTemplate === template.id ? 'ring-2 ring-purple-600 ring-offset-2 scale-110' : 'hover:scale-105'}`}
                style={{ background: template.bg }}
                title={template.label}
              />
            ))}
          </div>

          {/* QR Code section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mt-4">
            <h3 className="font-semibold text-gray-900 text-sm mb-3">Your QR Code</h3>
            <div className="flex items-center gap-4">
              <div className="w-28 h-28 bg-gray-100 rounded-xl flex items-center justify-center">
                <QrCode size={70} className="text-gray-800" />
              </div>
              <div className="flex-1 space-y-2">
                <p className="text-xs text-gray-500">Share this QR code so others can scan and instantly save your contact.</p>
                <button className="flex items-center gap-2 text-sm text-purple-600 font-medium hover:text-purple-700">
                  <Download size={14} />
                  Download QR Code
                </button>
              </div>
            </div>
          </div>

          {/* Share buttons */}
          <div className="mt-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Share Your Card</h3>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:border-purple-300 hover:text-purple-600 transition-all"
              >
                {copied ? <Check size={15} className="text-green-500" /> : <Copy size={15} />}
                {copied ? 'Copied!' : 'Copy Link'}
              </button>
              <button className="flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:border-blue-300 hover:text-blue-600 transition-all">
                <Mail size={15} />
                Email
              </button>
              <button className="flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:border-green-300 hover:text-green-600 transition-all">
                <MessageSquare size={15} />
                WhatsApp
              </button>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Card Information</h2>
          <div className="space-y-4">
            {[
              { label: 'Full Name', key: 'name', type: 'text' },
              { label: 'Title / Role', key: 'title', type: 'text' },
              { label: 'Company', key: 'company', type: 'text' },
              { label: 'Email', key: 'email', type: 'email' },
              { label: 'Phone', key: 'phone', type: 'tel' },
              { label: 'LinkedIn', key: 'linkedin', type: 'text' },
              { label: 'Website', key: 'website', type: 'text' },
            ].map(field => (
              <div key={field.key}>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">{field.label}</label>
                <input
                  type={field.type}
                  value={userData[field.key as keyof typeof userData]}
                  onChange={e => setUserData(p => ({ ...p, [field.key]: e.target.value }))}
                  disabled={!isEditing}
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm transition-all ${
                    isEditing
                      ? 'border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-300 bg-white'
                      : 'border-gray-100 bg-gray-50 text-gray-600 cursor-default'
                  }`}
                />
              </div>
            ))}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Bio</label>
              <textarea
                value={userData.bio}
                onChange={e => setUserData(p => ({ ...p, bio: e.target.value }))}
                disabled={!isEditing}
                rows={3}
                className={`w-full px-3 py-2.5 border rounded-xl text-sm resize-none transition-all ${
                  isEditing
                    ? 'border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-300 bg-white'
                    : 'border-gray-100 bg-gray-50 text-gray-600 cursor-default'
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
