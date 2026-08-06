import React, { useState } from 'react';
import { Brain, Sparkles, AlertCircle, ArrowRight, Check, X, ShieldAlert } from 'lucide-react';

export default function MemoryAgentBanner({ memoryProfile, onApplyInsight }) {
  const [dismissedIds, setDismissedIds] = useState([]);

  if (!memoryProfile || !memoryProfile.insights) return null;

  const activeInsights = memoryProfile.insights.filter(ins => !dismissedIds.includes(ins.id));

  if (activeInsights.length === 0) return null;

  const insight = activeInsights[0]; // Show top priority insight

  return (
    <div className="mb-6 rounded-2xl bg-gradient-to-r from-indigo-950/80 via-slate-900/90 to-slate-900/90 border border-indigo-500/30 p-4 sm:p-5 relative overflow-hidden shadow-xl shadow-indigo-950/30">
      
      {/* Background ambient light */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
        
        {/* Left Icon & Message */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center shrink-0 mt-0.5">
            <Brain className="w-5 h-5 text-indigo-400 animate-pulse" />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Memory Agent Insight
              </span>
              <span className="text-[10px] px-2 py-0.5 bg-indigo-500/20 text-indigo-200 rounded-full">
                Pattern-Learned Nudge
              </span>
            </div>

            <h4 className="font-semibold text-sm text-slate-100 mb-1">
              {insight.title}
            </h4>

            <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
              "{insight.message}"
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
          <button
            onClick={() => onApplyInsight(insight)}
            className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-500/20 transition-all transform active:scale-95"
          >
            <Check className="w-4 h-4" />
            <span>{insight.actionText || 'Do it now!'}</span>
          </button>

          <button
            onClick={() => setDismissedIds([...dismissedIds, insight.id])}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
            title="Dismiss nudge"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
