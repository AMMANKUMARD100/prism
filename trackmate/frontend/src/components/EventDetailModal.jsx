import React, { useState } from 'react';
import { 
  X, 
  Clock, 
  CheckCircle2, 
  Plus, 
  Sparkles, 
  Users, 
  Mail, 
  Copy, 
  Check, 
  ExternalLink, 
  HelpCircle, 
  TrendingUp, 
  BookOpen, 
  Code2, 
  ShieldAlert,
  Brain
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { generateRescheduleEmail } from '../utils/aiParser';

export default function EventDetailModal({ 
  event, 
  isOpen, 
  onClose, 
  onToggleTask, 
  onAddTask,
  onUpdateStatus,
  onAssignTask
}) {
  const [activeTab, setActiveTab] = useState('checklist'); // 'checklist', 'prep_material', 'predictor', 'team_sync', 'email_assistant'
  const [newTaskText, setNewTaskText] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [rescheduleReason, setRescheduleReason] = useState('scheduling overlap with another technical interview');

  if (!isOpen || !event) return null;

  // Handle task check with confetti burst
  const handleTaskCheck = (taskId, currentlyCompleted) => {
    onToggleTask(event.id, taskId);

    if (!currentlyCompleted) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  };

  const handleAddNewTaskSubmit = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    onAddTask(event.id, newTaskText);
    setNewTaskText('');
  };

  // Generate Email Draft
  const emailDraft = generateRescheduleEmail({
    title: event.title,
    company: event.company,
    deadline: event.deadline,
    reason: rescheduleReason,
    requestType: 'reschedule'
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(`Subject: ${emailDraft.subject}\n\n${emailDraft.body}`);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const totalTasks = event.prepChecklist?.length || 0;
  const completedTasks = event.prepChecklist?.filter(t => t.completed)?.length || 0;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl relative">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 bg-slate-900/90 relative">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 text-[11px] font-bold rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase">
                  {event.type}
                </span>
                <span className="px-2.5 py-0.5 text-[11px] font-semibold rounded-lg bg-slate-800 text-slate-400 border border-slate-700/60">
                  {event.platform}
                </span>
                {event.isTeam && (
                  <span className="px-2 py-0.5 text-[11px] font-semibold rounded-lg bg-indigo-500/10 text-indigo-300 flex items-center gap-1 border border-indigo-500/20">
                    <Users className="w-3 h-3" /> Team Sync Active
                  </span>
                )}
              </div>

              <h2 className="font-extrabold text-xl text-slate-100">{event.title}</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {event.company} • <span className="text-slate-200 font-semibold">{event.round}</span>
              </p>
            </div>

            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-xl transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Progress Bar */}
          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400">Prep Progress:</span>
              <span className="font-bold text-slate-200">{completedTasks}/{totalTasks} tasks ({progressPercent}%)</span>
            </div>
            <div className="w-48 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-500 to-amber-500 transition-all duration-300" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center bg-slate-950/80 px-6 pt-3 border-b border-slate-800 gap-4 overflow-x-auto">
          <button
            onClick={() => setActiveTab('checklist')}
            className={`pb-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'checklist' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            Prep Checklist
          </button>

          <button
            onClick={() => setActiveTab('prep_material')}
            className={`pb-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'prep_material' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            AI Prep Materials
          </button>

          <button
            onClick={() => setActiveTab('predictor')}
            className={`pb-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'predictor' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <TrendingUp className="w-4 h-4 text-indigo-400" />
            2nd Round Predictor
          </button>

          {event.isTeam && (
            <button
              onClick={() => setActiveTab('team_sync')}
              className={`pb-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'team_sync' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Users className="w-4 h-4 text-indigo-400" />
              Team Sync
            </button>
          )}

          <button
            onClick={() => setActiveTab('email_assistant')}
            className={`pb-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'email_assistant' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Mail className="w-4 h-4 text-amber-400" />
            Reschedule Assistant
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* TAB 1: PREP CHECKLIST */}
          {activeTab === 'checklist' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-200">Personalized Preparation Plan</h3>
                <span className="text-xs text-slate-400">Click checkboxes to complete & fire confetti 🎉</span>
              </div>

              {/* Add New Task Form */}
              <form onSubmit={handleAddNewTaskSubmit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add custom prep task (e.g. Practice 3 System Design questions)..."
                  value={newTaskText}
                  onChange={(e) => setNewTaskText(e.target.value)}
                  className="flex-1 p-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1 shrink-0"
                >
                  <Plus className="w-4 h-4" /> Add Task
                </button>
              </form>

              {/* Checklist Items */}
              <div className="space-y-2">
                {event.prepChecklist?.map((task) => (
                  <div
                    key={task.id}
                    className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                      task.completed
                        ? 'bg-slate-950/40 border-slate-800/60 opacity-65'
                        : 'bg-slate-800/60 border-slate-700/60 hover:border-indigo-500/40'
                    }`}
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => handleTaskCheck(task.id, task.completed)}
                        className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                      />
                      <span className={`text-xs ${task.completed ? 'line-through text-slate-400' : 'text-slate-200 font-medium'}`}>
                        {task.text}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 text-[10px] font-semibold bg-slate-900 text-slate-400 rounded-md border border-slate-800">
                        {task.category || 'General'}
                      </span>
                      {event.isTeam && (
                        <select
                          value={task.assignedTo || 'Me'}
                          onChange={(e) => onAssignTask(event.id, task.id, e.target.value)}
                          className="text-[10px] bg-slate-900 text-indigo-300 border border-slate-700 rounded px-1.5 py-0.5"
                        >
                          <option value="Me">Assigned: Me</option>
                          {event.teamMembers?.map(m => (
                            <option key={m.name} value={m.name}>{m.name}</option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: AI PREP MATERIAL */}
          {activeTab === 'prep_material' && (
            <div className="space-y-5">
              
              {/* Interview Qs & Plan */}
              {event.prepMaterials?.interviewQuestions && (
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-400 mb-3 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" /> Top Technical & Behavioral Practice Questions
                  </h4>
                  <div className="space-y-2">
                    {event.prepMaterials.interviewQuestions.map((q, idx) => (
                      <div key={idx} className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                        <div className="flex items-center justify-between text-[10px] font-semibold text-indigo-300 mb-1">
                          <span>Prompt #{idx + 1}</span>
                          <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300">{q.type}</span>
                        </div>
                        <p className="text-xs text-slate-200 font-medium">{q.q}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Hackathon Project Ideas */}
              {event.prepMaterials?.hackathonIdeas && (
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-1.5">
                    <Code2 className="w-4 h-4" /> AI-Generated Hackathon Directions & Architecture
                  </h4>
                  <div className="space-y-3">
                    {event.prepMaterials.hackathonIdeas.map((idea, idx) => (
                      <div key={idx} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
                        <h5 className="font-bold text-sm text-amber-300">{idea.title}</h5>
                        <p className="text-xs text-slate-300">{idea.description}</p>
                        <div className="text-[11px] text-slate-400">
                          <span className="font-semibold text-indigo-300">Suggested Stack:</span> {idea.techStack}
                        </div>
                        <div className="p-2 bg-indigo-950/40 rounded-xl border border-indigo-500/20 text-xs text-indigo-200">
                          💡 <span className="font-semibold">Pitch Elevator Hook:</span> "{idea.pitchHook}"
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 3: SECOND-ROUND PREDICTOR */}
          {activeTab === 'predictor' && event.predictedSecondRound && (
            <div className="space-y-4">
              
              <div className="p-5 bg-gradient-to-r from-indigo-950/60 to-slate-900 border border-indigo-500/30 rounded-2xl">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    <span className="font-extrabold text-sm text-white">Second-Round Estimate</span>
                  </div>
                  <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full font-black text-xs">
                    {event.predictedSecondRound.probability} Likelihood
                  </span>
                </div>

                <p className="text-xs text-slate-300 mb-3">
                  Based on historical student outcome data & platform round progression benchmarks:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <span className="text-slate-400 font-semibold block mb-0.5">Estimated Timeline:</span>
                    <span className="text-slate-100 font-bold">{event.predictedSecondRound.estimatedTimeline}</span>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <span className="text-slate-400 font-semibold block mb-0.5">Likely Next Round:</span>
                    <span className="text-slate-100 font-bold">{event.predictedSecondRound.likelyFormat}</span>
                  </div>
                </div>

                <div className="mt-3 text-[11px] text-slate-400 italic">
                  * Note: This is a pattern-based estimate derived from past listings, not a guaranteed offer.
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: TEAM SYNC */}
          {activeTab === 'team_sync' && event.isTeam && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-slate-800">
                <div>
                  <h4 className="font-bold text-xs text-slate-200">Team Link Code</h4>
                  <p className="text-xs text-slate-400">Share this code with teammates to split prep tasks</p>
                </div>
                <div className="px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-xl font-mono text-xs font-bold text-indigo-300">
                  TM-TEAM-8921
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-xs text-slate-300">Teammate Roster</h4>
                {event.teamMembers?.map((m, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs">
                    <span className="font-bold text-slate-100">{m.name}</span>
                    <span className="text-slate-400">{m.role}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-300">
                      {m.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: RESCHEDULE ASSISTANT */}
          {activeTab === 'email_assistant' && (
            <div className="space-y-4">
              <div className="p-4 bg-amber-950/40 border border-amber-500/30 rounded-2xl">
                <h4 className="font-bold text-xs text-amber-300 flex items-center gap-1.5 mb-1">
                  <Mail className="w-4 h-4" /> One-Tap Reschedule Email Assistant
                </h4>
                <p className="text-xs text-slate-300">
                  Draft polite professional email to organizers when scheduling conflicts occur.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Reason for Reschedule Request:</label>
                <input
                  type="text"
                  value={rescheduleReason}
                  onChange={(e) => setRescheduleReason(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-100"
                />
              </div>

              <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
                <div className="flex items-center justify-between text-xs text-indigo-300 font-bold border-b border-slate-800 pb-2">
                  <span>Subject: {emailDraft.subject}</span>
                  <button
                    onClick={handleCopyEmail}
                    className="flex items-center gap-1 text-slate-300 hover:text-white text-xs bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
                  </button>
                </div>
                <pre className="text-xs text-slate-300 font-sans whitespace-pre-wrap leading-relaxed pt-2">
                  {emailDraft.body}
                </pre>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
