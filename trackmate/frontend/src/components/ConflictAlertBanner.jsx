import React from 'react';
import { ShieldAlert, ArrowRight, X, Clock } from 'lucide-react';

export default function ConflictAlertBanner({ conflicts, onResolveConflict }) {
  if (!conflicts || conflicts.length === 0) return null;

  const conflict = conflicts[0]; // Top conflict pair

  return (
    <div className="mb-6 rounded-2xl bg-amber-950/60 border border-amber-500/40 p-4 sm:p-5 relative overflow-hidden shadow-lg shadow-amber-950/20 animate-soft-pulse">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-400">
            <ShieldAlert className="w-5 h-5" />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                ⚠️ Schedule Conflict Flagged
              </span>
            </div>

            <h4 className="font-semibold text-sm text-slate-100">
              Overlapping Deadlines: <span className="text-amber-300">{conflict.eventA.title}</span> & <span className="text-amber-300">{conflict.eventB.title}</span>
            </h4>

            <p className="text-xs text-slate-300 mt-0.5">
              These events occur within <span className="font-bold text-amber-400">{conflict.timeDiffHours} hours</span> of each other. Use the AI Reschedule Assistant to request a slot change.
            </p>
          </div>
        </div>

        <button
          onClick={() => onResolveConflict(conflict)}
          className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all shrink-0 self-end sm:self-center transform active:scale-95"
        >
          <span>Resolve with AI Email Assistant</span>
          <ArrowRight className="w-4 h-4" />
        </button>

      </div>
    </div>
  );
}
