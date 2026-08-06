import React from 'react';
import { Flame, CheckCircle, Trophy, Calendar, Award } from 'lucide-react';

export default function StreakAccountabilityWidget({ streakCount, completedCount }) {
  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 mb-8">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Flame & streak info */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/20 shrink-0">
            <Flame className="w-7 h-7 fill-white animate-bounce" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-lg text-slate-100">{streakCount} Day Preparation Streak</h3>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-500/20 text-amber-300 rounded-full border border-amber-500/30">
                ACTIVE
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Gentle consistency tracking • <span className="text-slate-200 font-semibold">{completedCount} tasks completed</span> this week
            </p>
          </div>
        </div>

        {/* Weekly consistency mini grid */}
        <div className="flex items-center gap-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
            const isCompleted = idx <= 3; // First 4 days completed
            return (
              <div key={day} className="flex flex-col items-center gap-1">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold transition-all ${
                  isCompleted 
                    ? 'bg-amber-500 text-slate-950 shadow-sm shadow-amber-500/20' 
                    : 'bg-slate-800 text-slate-500 border border-slate-700/60'
                }`}>
                  {isCompleted ? '✓' : ''}
                </div>
                <span className="text-[10px] text-slate-400 font-semibold">{day}</span>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
