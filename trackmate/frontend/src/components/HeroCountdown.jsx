import React, { useState, useEffect } from 'react';
import { Clock, ExternalLink, CheckCircle2, ArrowRight, Zap, AlertTriangle, Users } from 'lucide-react';

export default function HeroCountdown({ events, onSelectEvent }) {
  // Find top 3 upcoming or in-progress events sorted by deadline urgency
  const urgentEvents = events
    .filter(e => e.status === 'upcoming' || e.status === 'in_progress')
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    .slice(0, 3);

  if (urgentEvents.length === 0) return null;

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              Urgent Priority Deadlines
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-normal">
                Next {urgentEvents.length} up
              </span>
            </h2>
            <p className="text-xs text-slate-400">Ticking countdowns and immediate preparation steps</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {urgentEvents.map((evt, idx) => (
          <CountdownCard key={evt.id} event={evt} isPrimary={idx === 0} onSelectEvent={onSelectEvent} />
        ))}
      </div>
    </section>
  );
}

function CountdownCard({ event, isPrimary, onSelectEvent }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(event.deadline));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(event.deadline));
    }, 1000);
    return () => clearInterval(timer);
  }, [event.deadline]);

  // Calculate checklist progress
  const totalTasks = event.prepChecklist?.length || 0;
  const completedTasks = event.prepChecklist?.filter(t => t.completed)?.length || 0;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Determine urgency theme
  const hoursRemaining = timeLeft.totalHours;
  const isDanger = hoursRemaining <= 24;
  const isWarning = hoursRemaining > 24 && hoursRemaining <= 72;

  const cardBorderClass = isDanger 
    ? 'border-amber-500/50 shadow-lg shadow-amber-500/10' 
    : isWarning 
    ? 'border-indigo-500/40' 
    : 'border-slate-700/60';

  const badgeColor = isDanger 
    ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' 
    : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30';

  return (
    <div 
      onClick={() => onSelectEvent(event)}
      className={`relative group rounded-2xl p-5 bg-gradient-to-b from-slate-800/90 to-slate-900/90 border ${cardBorderClass} hover:border-indigo-500/80 transition-all duration-300 cursor-pointer overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1`}
    >
      {/* Background soft glow accent */}
      {isPrimary && (
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
      )}

      {/* Header Pill & Platform */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className={`px-2.5 py-1 text-[11px] font-bold rounded-lg border uppercase tracking-wider ${badgeColor}`}>
          {event.type}
        </span>
        
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <span className="px-2 py-0.5 bg-slate-800 rounded-md text-[10px] font-semibold border border-slate-700/50">
            {event.platform}
          </span>
          {event.isTeam && (
            <span className="p-1 bg-indigo-500/20 rounded-md text-indigo-300" title="Team Event">
              <Users className="w-3 h-3" />
            </span>
          )}
        </div>
      </div>

      {/* Title & Company */}
      <h3 className="font-bold text-sm text-slate-100 group-hover:text-indigo-300 transition-colors line-clamp-1 mb-1">
        {event.title}
      </h3>
      <p className="text-xs text-slate-400 mb-4 line-clamp-1">
        {event.company} • <span className="text-slate-300 font-medium">{event.round}</span>
      </p>

      {/* Countdown Timer Display */}
      <div className="bg-slate-950/60 rounded-xl p-3 mb-4 border border-slate-800 flex items-center justify-between text-center">
        <div className="flex-1 border-r border-slate-800/80 pr-1">
          <div className="text-lg font-black text-white">{timeLeft.days}</div>
          <div className="text-[10px] uppercase text-slate-400 font-medium tracking-wider">Days</div>
        </div>
        <div className="flex-1 border-r border-slate-800/80 px-1">
          <div className="text-lg font-black text-amber-400">{timeLeft.hours}</div>
          <div className="text-[10px] uppercase text-slate-400 font-medium tracking-wider">Hrs</div>
        </div>
        <div className="flex-1 border-r border-slate-800/80 px-1">
          <div className="text-lg font-black text-indigo-300">{timeLeft.minutes}</div>
          <div className="text-[10px] uppercase text-slate-400 font-medium tracking-wider">Mins</div>
        </div>
        <div className="flex-1 pl-1">
          <div className="text-lg font-black text-slate-300">{timeLeft.seconds}</div>
          <div className="text-[10px] uppercase text-slate-400 font-medium tracking-wider">Secs</div>
        </div>
      </div>

      {/* Progress Bar & Action */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-slate-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            Prep Progress
          </span>
          <span className="font-bold text-slate-200">{completedTasks}/{totalTasks} ({progressPercent}%)</span>
        </div>
        
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-indigo-500 to-amber-500 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Quick Launch Button */}
      <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs">
        <span className="text-indigo-400 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
          Open Prep Hub <ArrowRight className="w-3.5 h-3.5" />
        </span>
        {event.link && (
          <a
            href={event.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800 transition-colors"
            title="Open original platform link"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>

    </div>
  );
}

function calculateTimeLeft(deadlineIso) {
  const diff = new Date(deadlineIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: '00', hours: '00', minutes: '00', seconds: '00', totalHours: 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  const totalHours = Math.floor(diff / (1000 * 60 * 60));

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    totalHours
  };
}
