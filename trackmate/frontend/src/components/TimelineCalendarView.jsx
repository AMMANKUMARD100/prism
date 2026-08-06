import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Filter, Clock, ExternalLink, Users, Sparkles, CheckCircle2 } from 'lucide-react';

const PLATFORM_COLORS = {
  Unstop: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
  LinkedIn: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  Devpost: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  Email: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  HackerRank: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  WhatsApp: 'bg-green-500/20 text-green-300 border-green-500/30',
  Default: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
};

export default function TimelineCalendarView({ events, onSelectEvent }) {
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [viewMode, setViewMode] = useState('agenda'); // 'agenda' or 'month'

  const currentYear = selectedMonth.getFullYear();
  const currentMonthIdx = selectedMonth.getMonth();

  const monthName = selectedMonth.toLocaleString('en-US', { month: 'long', year: 'numeric' });

  // Sorted events for timeline agenda
  const sortedEvents = [...events].sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

  return (
    <div className="bg-slate-900/60 rounded-2xl p-4 sm:p-6 border border-slate-800 space-y-6">
      
      {/* Header controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-indigo-400" />
            Cross-Platform Unified Timeline
          </h2>
          <p className="text-xs text-slate-400">All registrations from Unstop, LinkedIn, Devpost & Email in one view</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-800 p-1 rounded-xl border border-slate-700">
            <button
              onClick={() => setViewMode('agenda')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                viewMode === 'agenda' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Agenda View
            </button>
            <button
              onClick={() => setViewMode('month')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                viewMode === 'month' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Month View
            </button>
          </div>
        </div>
      </div>

      {/* Platform Badges Legend */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-slate-400 font-medium mr-2">Connected Platforms:</span>
        {Object.entries(PLATFORM_COLORS).filter(([k]) => k !== 'Default').map(([platform, colorClass]) => (
          <span key={platform} className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${colorClass}`}>
            • {platform}
          </span>
        ))}
      </div>

      {/* Agenda View Mode */}
      {viewMode === 'agenda' ? (
        <div className="space-y-4">
          {sortedEvents.map(evt => {
            const dateObj = new Date(evt.deadline);
            const dateStr = dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
            const timeStr = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
            const platformColor = PLATFORM_COLORS[evt.platform] || PLATFORM_COLORS.Default;

            return (
              <div 
                key={evt.id}
                onClick={() => onSelectEvent(evt)}
                className="group bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 hover:border-indigo-500/60 rounded-2xl p-4 transition-all duration-200 cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  {/* Date Badge */}
                  <div className="w-16 h-16 rounded-xl bg-slate-900 border border-slate-700 flex flex-col items-center justify-center shrink-0">
                    <span className="text-[10px] font-bold text-indigo-400 uppercase">{dateObj.toLocaleString('en-US', { month: 'short' })}</span>
                    <span className="text-lg font-black text-white">{dateObj.getDate()}</span>
                    <span className="text-[9px] text-slate-400">{dateObj.toLocaleString('en-US', { weekday: 'short' })}</span>
                  </div>

                  {/* Details */}
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 text-[10px] font-bold rounded border uppercase ${platformColor}`}>
                        {evt.platform}
                      </span>
                      <span className="px-2 py-0.5 text-[10px] font-semibold rounded bg-slate-900 text-slate-300 border border-slate-700/60">
                        {evt.type}
                      </span>
                      {evt.isTeam && (
                        <span className="px-2 py-0.5 text-[10px] font-semibold rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1">
                          <Users className="w-3 h-3" /> Team
                        </span>
                      )}
                    </div>

                    <h4 className="font-bold text-sm text-slate-100 group-hover:text-indigo-300 transition-colors">
                      {evt.title}
                    </h4>

                    <p className="text-xs text-slate-400">
                      {evt.company} • <span className="text-slate-300 font-medium">{evt.round}</span>
                    </p>
                  </div>
                </div>

                {/* Right time & action */}
                <div className="flex items-center gap-4 text-xs shrink-0 self-end md:self-center">
                  <div className="text-right">
                    <div className="font-bold text-amber-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {timeStr}
                    </div>
                    <div className="text-[10px] text-slate-400 capitalize">Status: {evt.status.replace('_', ' ')}</div>
                  </div>

                  <button className="px-3 py-1.5 rounded-xl bg-indigo-600/20 text-indigo-300 group-hover:bg-indigo-600 group-hover:text-white font-semibold transition-all">
                    View Prep Hub
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        /* Month Grid View */
        <div className="text-center py-8">
          <p className="text-sm font-semibold text-slate-300 mb-2">Month View Calendar Grid</p>
          <div className="grid grid-cols-7 gap-2 max-w-4xl mx-auto">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d} className="text-xs font-bold text-slate-400 py-2">{d}</div>
            ))}
            {Array.from({ length: 31 }).map((_, i) => {
              const dayNum = i + 1;
              const dayEvents = events.filter(e => new Date(e.deadline).getDate() === dayNum);

              return (
                <div key={i} className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-2 min-h-[70px] text-left">
                  <span className="text-xs font-bold text-slate-300">{dayNum}</span>
                  {dayEvents.map(e => (
                    <div 
                      key={e.id} 
                      onClick={() => onSelectEvent(e)}
                      className="mt-1 px-1.5 py-0.5 bg-indigo-600/30 border border-indigo-500/40 rounded text-[9px] font-medium text-indigo-200 truncate cursor-pointer hover:bg-indigo-600"
                    >
                      {e.title}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
