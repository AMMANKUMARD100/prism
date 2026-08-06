import React from 'react';
import { Sparkles, Plus, CalendarX } from 'lucide-react';

export default function EmptyState({ onOpenAddModal, resetFilters }) {
  return (
    <div className="py-16 px-4 text-center bg-slate-900/40 rounded-3xl border border-slate-800/80 my-6">
      <div className="w-16 h-16 rounded-3xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mx-auto mb-4">
        <CalendarX className="w-8 h-8" />
      </div>

      <h3 className="text-lg font-bold text-slate-100 mb-1">No opportunities found</h3>
      <p className="text-xs text-slate-400 max-w-sm mx-auto mb-6">
        No hackathons, interviews, or contests match your current search query or platform filters.
      </p>

      <div className="flex items-center justify-center gap-3">
        <button
          onClick={resetFilters}
          className="px-4 py-2 bg-slate-800 text-slate-300 font-semibold text-xs rounded-xl border border-slate-700 hover:text-white"
        >
          Clear Filters
        </button>
        <button
          onClick={onOpenAddModal}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-md"
        >
          <Plus className="w-4 h-4" />
          Add First Opportunity
        </button>
      </div>
    </div>
  );
}
