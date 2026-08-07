import React, { useState } from 'react';
import { 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Flame, 
  ExternalLink, 
  Users, 
  ChevronRight, 
  Sparkles,
  Calendar,
  Layers,
  ArrowRight,
  MoreVertical
} from 'lucide-react';

const COLUMNS = [
  { id: 'upcoming', title: 'Upcoming', badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
  { id: 'in_progress', title: 'In Progress', badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
  { id: 'completed', title: 'Completed', badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
  { id: 'missed', title: 'Missed', badge: 'bg-rose-500/20 text-rose-300 border-rose-500/30' },
];

export default function KanbanBoard({ 
  events, 
  onSelectEvent, 
  onUpdateStatus, 
  searchQuery,
  selectedPlatform,
  setSelectedPlatform
}) {

  // Platform & Type options for filter
  const platforms = ['All Platforms', 'Unstop', 'LinkedIn', 'Email', 'Devpost', 'HackerRank'];
  const types = ['All Types', 'Hackathons', 'Internships'];

  const [selectedType, setSelectedType] = useState('All Types');

  // Filter events by search query, platform & type (AND logic)
  const filteredEvents = events.filter(evt => {
    const matchesSearch = 
      evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.round.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.type.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPlatform = 
      selectedPlatform === 'All Platforms' || evt.platform === selectedPlatform;

    const matchesType = 
      selectedType === 'All Types' || 
      (selectedType === 'Hackathons' && evt.type?.toLowerCase().includes('hackathon')) ||
      (selectedType === 'Internships' && evt.type?.toLowerCase().includes('intern'));

    return matchesSearch && matchesPlatform && matchesType;
  });

  return (
    <div className="space-y-4">
      
      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
        
        <div className="space-y-2">
          {/* Row 1: Filter Platform */}
          <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none">
            <span className="text-xs font-semibold text-slate-400 shrink-0">Filter Platform:</span>
            {platforms.map(p => (
              <button
                key={p}
                onClick={() => setSelectedPlatform(p)}
                className={`px-3 py-1 text-xs font-medium rounded-xl border transition-all shrink-0 ${
                  selectedPlatform === p
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                    : 'bg-slate-800 text-slate-400 border-slate-700/60 hover:text-slate-200'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Row 2: Filter Type */}
          <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none">
            <span className="text-xs font-semibold text-slate-400 shrink-0">Filter Type:</span>
            {types.map(t => (
              <button
                key={t}
                onClick={() => setSelectedType(t)}
                className={`px-3 py-1 text-xs font-medium rounded-xl border transition-all shrink-0 ${
                  selectedType === t
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                    : 'bg-slate-800 text-slate-400 border-slate-700/60 hover:text-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="text-xs text-slate-400 font-medium shrink-0 self-end sm:self-center">
          Showing <span className="text-slate-100 font-bold">{filteredEvents.length}</span> opportunities
        </div>

      </div>

      {/* Kanban Columns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
        {COLUMNS.map(col => {
          const colEvents = filteredEvents.filter(e => e.status === col.id);

          return (
            <div key={col.id} className="bg-slate-900/40 rounded-2xl p-4 border border-slate-800/80 min-h-[500px]">
              
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-sm text-slate-200">{col.title}</h3>
                  <span className={`px-2 py-0.5 text-xs font-bold rounded-full border ${col.badge}`}>
                    {colEvents.length}
                  </span>
                </div>
              </div>

              {/* Cards List */}
              <div className="space-y-3">
                {colEvents.length === 0 ? (
                  <div className="py-12 text-center border-2 border-dashed border-slate-800/80 rounded-xl">
                    <p className="text-xs text-slate-500">No {col.title.toLowerCase()} events</p>
                  </div>
                ) : (
                  colEvents.map(evt => (
                    <KanbanCard 
                      key={evt.id} 
                      event={evt} 
                      onSelectEvent={onSelectEvent} 
                      onUpdateStatus={onUpdateStatus} 
                    />
                  ))
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}

function KanbanCard({ event, onSelectEvent, onUpdateStatus }) {
  const totalTasks = event.prepChecklist?.length || 0;
  const completedTasks = event.prepChecklist?.filter(t => t.completed)?.length || 0;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const formattedDate = new Date(event.deadline).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  return (
    <div 
      onClick={() => onSelectEvent(event)}
      className="group bg-slate-800/70 hover:bg-slate-800 border border-slate-700/60 hover:border-indigo-500/60 rounded-2xl p-4 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md relative overflow-hidden"
    >
      {/* Top Meta */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
          {event.type}
        </span>

        <span className="px-2 py-0.5 text-[10px] font-semibold rounded-md bg-slate-900 text-slate-400 border border-slate-700/50">
          {event.platform}
        </span>
      </div>

      {/* Event Name & Company */}
      <h4 className="font-bold text-sm text-slate-100 group-hover:text-indigo-300 transition-colors line-clamp-2 mb-1">
        {event.title}
      </h4>
      
      <p className="text-xs text-slate-400 mb-3">
        {event.company} • <span className="text-slate-300">{event.round}</span>
      </p>

      {/* Second Round Predictor Badge if available */}
      {event.predictedSecondRound && (
        <div className="mb-3 p-2 rounded-xl bg-indigo-950/40 border border-indigo-500/20 flex items-center justify-between text-[11px]">
          <span className="text-indigo-300 font-semibold flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            2nd Round Predictor:
          </span>
          <span className="font-bold text-amber-400">{event.predictedSecondRound.probability}</span>
        </div>
      )}

      {/* Date & Team tag */}
      <div className="flex items-center justify-between text-[11px] text-slate-400 mb-3">
        <span className="flex items-center gap-1 text-slate-300 font-medium">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          {formattedDate}
        </span>

        {event.isTeam && (
          <span className="flex items-center gap-1 text-indigo-300 font-semibold">
            <Users className="w-3.5 h-3.5" />
            Team
          </span>
        )}
      </div>

      {/* Prep Checklist Bar */}
      {totalTasks > 0 && (
        <div className="space-y-1.5 pt-2 border-t border-slate-700/40">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-slate-400">Prep Checklist</span>
            <span className="font-bold text-slate-300">{completedTasks}/{totalTasks}</span>
          </div>
          <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-500 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* Quick Move Status Bar */}
      <div className="mt-3 pt-2 border-t border-slate-700/40 flex items-center justify-between text-[10px]" onClick={e => e.stopPropagation()}>
        <span className="text-slate-500 font-medium">Move Status:</span>
        <div className="flex items-center gap-1">
          {event.status !== 'in_progress' && (
            <button 
              onClick={() => onUpdateStatus(event.id, 'in_progress')}
              className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 hover:bg-amber-500/20"
              title="Move to In Progress"
            >
              Start
            </button>
          )}
          {event.status !== 'completed' && (
            <button 
              onClick={() => onUpdateStatus(event.id, 'completed')}
              className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
              title="Move to Completed"
            >
              Done
            </button>
          )}
        </div>
      </div>

    </div>
  );
}
