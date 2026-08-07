import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroCountdown from './components/HeroCountdown';
import MemoryAgentBanner from './components/MemoryAgentBanner';
import ConflictAlertBanner from './components/ConflictAlertBanner';
import StreakAccountabilityWidget from './components/StreakAccountabilityWidget';
import KanbanBoard from './components/KanbanBoard';
import TimelineCalendarView from './components/TimelineCalendarView';
import AddEventModal from './components/AddEventModal';
import EventDetailModal from './components/EventDetailModal';
import ProjectAiAssistantModal from './components/ProjectAiAssistantModal';
import EmptyState from './components/EmptyState';
import { INITIAL_EVENTS, INITIAL_MEMORY_PROFILE } from './data/mockData';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeView, setActiveView] = useState('kanban'); // 'kanban' or 'timeline'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('All Platforms');

  // Load state from localStorage or initial mock data
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('trackmate_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [memoryProfile, setMemoryProfile] = useState(() => {
    const saved = localStorage.getItem('trackmate_memory');
    return saved ? JSON.parse(saved) : INITIAL_MEMORY_PROFILE;
  });

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isAiAssistantModalOpen, setIsAiAssistantModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('trackmate_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('trackmate_memory', JSON.stringify(memoryProfile));
  }, [memoryProfile]);

  // Conflict Detection Engine
  const conflicts = detectConflicts(events);

  // Handlers
  const handleAddEvent = (newEvent) => {
    setEvents(prev => [newEvent, ...prev]);
  };

  const handleUpdateStatus = (eventId, newStatus) => {
    setEvents(prev => prev.map(e => e.id === eventId ? { ...e, status: newStatus } : e));
    if (selectedEvent && selectedEvent.id === eventId) {
      setSelectedEvent(prev => ({ ...prev, status: newStatus }));
    }
  };

  const handleToggleTask = (eventId, taskId) => {
    setEvents(prev => prev.map(e => {
      if (e.id === eventId) {
        const updatedChecklist = e.prepChecklist.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t);
        return { ...e, prepChecklist: updatedChecklist };
      }
      return e;
    }));

    if (selectedEvent && selectedEvent.id === eventId) {
      setSelectedEvent(prev => ({
        ...prev,
        prepChecklist: prev.prepChecklist.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
      }));
    }
  };

  const handleAddTask = (eventId, taskText) => {
    const newTask = {
      id: 'task-' + Date.now(),
      text: taskText,
      completed: false,
      category: 'Custom Prep',
      assignedTo: 'Me'
    };

    setEvents(prev => prev.map(e => {
      if (e.id === eventId) {
        return { ...e, prepChecklist: [...(e.prepChecklist || []), newTask] };
      }
      return e;
    }));

    if (selectedEvent && selectedEvent.id === eventId) {
      setSelectedEvent(prev => ({
        ...prev,
        prepChecklist: [...(prev.prepChecklist || []), newTask]
      }));
    }
  };

  const handleAddTasksToEvent = (eventId, newTasksArray) => {
    setEvents(prev => prev.map(e => {
      if (e.id === eventId) {
        return { ...e, prepChecklist: [...(e.prepChecklist || []), ...newTasksArray] };
      }
      return e;
    }));
  };

  const handleAssignTask = (eventId, taskId, teammateName) => {
    setEvents(prev => prev.map(e => {
      if (e.id === eventId) {
        return {
          ...e,
          prepChecklist: e.prepChecklist.map(t => t.id === taskId ? { ...t, assignedTo: teammateName } : t)
        };
      }
      return e;
    }));
  };

  const handleApplyInsight = (insight) => {
    if (insight.relatedEventId) {
      const targetEvent = events.find(e => e.id === insight.relatedEventId);
      if (targetEvent) {
        handleAddTask(targetEvent.id, '30-min Focused DSA Review Session (Memory Nudge)');
        setSelectedEvent(targetEvent);
      }
    }
  };

  const handleResolveConflict = (conflictPair) => {
    if (conflictPair.eventA) {
      setSelectedEvent(conflictPair.eventA);
    }
  };

  // Calculate stats
  const totalCompletedTasks = events.reduce((acc, evt) => {
    return acc + (evt.prepChecklist?.filter(t => t.completed)?.length || 0);
  }, 0);

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} font-sans`}>
      
      {/* Top Header */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        onOpenAiAssistantModal={() => setIsAiAssistantModalOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeView={activeView}
        setActiveView={setActiveView}
        streakCount={memoryProfile.prepStreak || 4}
        conflictCount={conflicts.length}
        onOpenConflictModal={() => conflicts.length > 0 && handleResolveConflict(conflicts[0])}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Conflict Detector Banner */}
        <ConflictAlertBanner conflicts={conflicts} onResolveConflict={handleResolveConflict} />

        {/* Memory Agent Proactive Nudge Banner */}
        <MemoryAgentBanner memoryProfile={memoryProfile} onApplyInsight={handleApplyInsight} />

        {/* Hero Urgency Countdown Cards */}
        <HeroCountdown events={events} onSelectEvent={(evt) => setSelectedEvent(evt)} />

        {/* Streak & Accountability Bar */}
        <StreakAccountabilityWidget streakCount={memoryProfile.prepStreak || 4} completedCount={totalCompletedTasks} />

        {/* Main Content View (Kanban vs Timeline) */}
        {activeView === 'kanban' ? (
          <KanbanBoard
            events={events}
            onSelectEvent={(evt) => setSelectedEvent(evt)}
            onUpdateStatus={handleUpdateStatus}
            searchQuery={searchQuery}
            selectedPlatform={selectedPlatform}
            setSelectedPlatform={setSelectedPlatform}
          />
        ) : (
          <TimelineCalendarView
            events={events}
            onSelectEvent={(evt) => setSelectedEvent(evt)}
          />
        )}

      </main>

      {/* Add Opportunity Modal */}
      <AddEventModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddEvent={handleAddEvent}
      />

      {/* Event Detail & Prep Hub Modal */}
      <EventDetailModal
        event={selectedEvent}
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onToggleTask={handleToggleTask}
        onAddTask={handleAddTask}
        onUpdateStatus={handleUpdateStatus}
        onAssignTask={handleAssignTask}
      />

      {/* AI Project & Interview Assistant Modal */}
      <ProjectAiAssistantModal
        isOpen={isAiAssistantModalOpen}
        onClose={() => setIsAiAssistantModalOpen(false)}
        events={events}
        onAddTasksToEvent={handleAddTasksToEvent}
      />

    </div>
  );
}

/**
 * Detects overlapping or close deadlines (within 4 hours of each other)
 */
function detectConflicts(events) {
  const activeEvents = events.filter(e => e.status === 'upcoming' || e.status === 'in_progress');
  const conflictsList = [];

  for (let i = 0; i < activeEvents.length; i++) {
    for (let j = i + 1; j < activeEvents.length; j++) {
      const eA = activeEvents[i];
      const eB = activeEvents[j];
      const timeA = new Date(eA.deadline).getTime();
      const timeB = new Date(eB.deadline).getTime();
      const diffHours = Math.abs(timeA - timeB) / (1000 * 3600);

      if (diffHours <= 4) {
        conflictsList.push({
          eventA: eA,
          eventB: eB,
          timeDiffHours: diffHours.toFixed(1)
        });
      }
    }
  }

  return conflictsList;
}
