import React, { useState } from 'react';
import { X, Sparkles, Upload, Link as LinkIcon, FileText, Check, AlertCircle, Loader2 } from 'lucide-react';
import { parseEventFromText } from '../utils/aiParser';

export default function AddEventModal({ isOpen, onClose, onAddEvent }) {
  const [activeTab, setActiveTab] = useState('paste'); // 'paste', 'ocr', 'manual'
  const [pasteText, setPasteText] = useState('');
  const [isExtracting, setIsExtracting] = useState(false);

  // Manual Form State
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    type: 'hackathon',
    platform: 'Unstop',
    round: 'Round 1: Initial Evaluation',
    deadline: new Date(Date.now() + 48 * 3600 * 1000).toISOString().slice(0, 16),
    themeOrRole: '',
    isTeam: false,
    link: '',
    notes: ''
  });

  if (!isOpen) return null;

  // Handle AI Auto-Extract from Pasted Text or Link
  const handleAIExtract = () => {
    if (!pasteText.trim()) return;
    setIsExtracting(true);

    setTimeout(() => {
      const extracted = parseEventFromText(pasteText);
      onAddEvent(extracted);
      setIsExtracting(false);
      onClose();
    }, 1200);
  };

  // Sample Email Prompts for instant demo testing
  const sampleEmails = [
    {
      label: 'Sample Google Interview Email',
      text: `From: no-reply@google.com\nSubject: Interview Invitation: Software Engineer Intern 2026\nHi Amman,\nWe are pleased to invite you for Round 1: Coding & Data Structures for the Google SDE Intern position. Your interview slot is scheduled for tomorrow at 3:00 PM EST via Google Meet.`
    },
    {
      label: 'Sample Unstop Hackathon Link',
      text: `https://unstop.com/hackathons/smart-india-hackathon-2026-national-grand-finale-109283\nTheme: AI & IoT for Smart Cities & Agriculture. Final prototype submission deadline: Friday, 11:59 PM. Team size: 3 members.`
    }
  ];

  const handleSubmitManual = (e) => {
    e.preventDefault();
    const newEvt = parseEventFromText(`${formData.title} ${formData.company} ${formData.type}`);
    newEvt.title = formData.title || newEvt.title;
    newEvt.company = formData.company || newEvt.company;
    newEvt.type = formData.type;
    newEvt.platform = formData.platform;
    newEvt.round = formData.round;
    newEvt.deadline = new Date(formData.deadline).toISOString();
    newEvt.themeOrRole = formData.themeOrRole;
    newEvt.isTeam = formData.isTeam;
    newEvt.link = formData.link;
    newEvt.notes = formData.notes;

    onAddEvent(newEvt);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-100">Add Opportunity to TrackMate</h3>
              <p className="text-xs text-slate-400">Auto-extract details with AI or enter manually</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-xl transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center bg-slate-950/60 px-5 pt-3 border-b border-slate-800 gap-4">
          <button
            onClick={() => setActiveTab('paste')}
            className={`pb-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'paste'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Paste Email / Link (AI Extract)
          </button>

          <button
            onClick={() => setActiveTab('ocr')}
            className={`pb-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'ocr'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Upload className="w-4 h-4" />
            Screenshot Import (OCR)
          </button>

          <button
            onClick={() => setActiveTab('manual')}
            className={`pb-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'manual'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            Manual Entry
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-6">
          
          {/* TAB 1: Paste Email / Link */}
          {activeTab === 'paste' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Paste Registration Email, Confirmation Message, or Opportunity Link:
                </label>
                <textarea
                  rows={5}
                  value={pasteText}
                  onChange={(e) => setPasteText(e.target.value)}
                  placeholder="e.g. 'Congratulations! You have registered for Google SDE Intern Technical Round 1 scheduled for Aug 10th...'"
                  className="w-full p-3 bg-slate-950 border border-slate-700/80 rounded-2xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              {/* Quick Preset Buttons for Instant Testing */}
              <div>
                <span className="text-[11px] text-slate-400 font-medium block mb-1.5">Try sample input:</span>
                <div className="flex flex-wrap gap-2">
                  {sampleEmails.map((sample, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPasteText(sample.text)}
                      className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-indigo-300 rounded-lg border border-slate-700/60 font-medium transition-colors"
                    >
                      + {sample.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleAIExtract}
                  disabled={!pasteText.trim() || isExtracting}
                  className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-500/25 transition-all"
                >
                  {isExtracting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Extracting with LLM AI...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Extract & Save Event</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: OCR Screenshot Parse */}
          {activeTab === 'ocr' && (
            <div className="space-y-4 text-center py-4">
              <div className="border-2 border-dashed border-slate-700 hover:border-indigo-500 rounded-3xl p-8 bg-slate-950/40 transition-colors cursor-pointer group">
                <Upload className="w-10 h-10 text-indigo-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h4 className="font-bold text-sm text-slate-200">Drag & Drop Registration Screenshot</h4>
                <p className="text-xs text-slate-400 mt-1">PNG, JPG, WEBP — AI OCR parses event name, deadline, and platform</p>
                
                <button
                  type="button"
                  onClick={() => setPasteText("Sample extracted registration screenshot for HackNation 2026 on Unstop. Submission deadline in 3 days.")}
                  className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-indigo-300 rounded-xl border border-slate-700"
                >
                  Simulate Screenshot Drop
                </button>
              </div>

              {pasteText && (
                <div className="text-left bg-indigo-950/40 p-3 rounded-xl border border-indigo-500/30">
                  <p className="text-xs text-indigo-200 font-semibold mb-1">OCR Detected Text:</p>
                  <p className="text-xs text-slate-300 italic">{pasteText}</p>
                  <button
                    onClick={handleAIExtract}
                    className="mt-3 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl"
                  >
                    Extract Event from OCR
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Manual Entry Form */}
          {activeTab === 'manual' && (
            <form onSubmit={handleSubmitManual} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Opportunity Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Google SDE Intern Interview"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Company / Organization *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Google"
                    value={formData.company}
                    onChange={e => setFormData({ ...formData, company: e.target.value })}
                    className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Event Type</label>
                  <select
                    value={formData.type}
                    onChange={e => setFormData({ ...formData, type: e.target.value })}
                    className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-100"
                  >
                    <option value="hackathon">Hackathon</option>
                    <option value="interview">Interview</option>
                    <option value="internship">Internship</option>
                    <option value="contest">Contest / OA</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Platform</label>
                  <select
                    value={formData.platform}
                    onChange={e => setFormData({ ...formData, platform: e.target.value })}
                    className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-100"
                  >
                    <option value="Unstop">Unstop</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Devpost">Devpost</option>
                    <option value="Email">Email</option>
                    <option value="HackerRank">HackerRank</option>
                    <option value="WhatsApp">WhatsApp</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Deadline Date & Time</label>
                  <input
                    type="datetime-local"
                    required
                    value={formData.deadline}
                    onChange={e => setFormData({ ...formData, deadline: e.target.value })}
                    className="w-full p-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-100"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="isTeam"
                  checked={formData.isTeam}
                  onChange={e => setFormData({ ...formData, isTeam: e.target.checked })}
                  className="rounded bg-slate-950 border-slate-700 text-indigo-600 focus:ring-indigo-500"
                />
                <label htmlFor="isTeam" className="text-xs text-slate-300 font-semibold cursor-pointer">
                  Team Event (Enable Team Sync & task splitting)
                </label>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-slate-800 text-slate-300 font-semibold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-md"
                >
                  Save Opportunity
                </button>
              </div>
            </form>
          )}

        </div>

      </div>
    </div>
  );
}
