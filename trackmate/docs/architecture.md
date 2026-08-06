# 🏗️ TrackMate System Architecture & Agent Flow

TrackMate is an autonomous **AI Opportunity & Preparation Copilot** engineered for students managing hackathons, technical interviews, internships, and competitive coding contests.

---

## 🏛️ System Architecture Diagram

```
 +-------------------------------------------------------------------------+
 |                               FRONTEND                                  |
 |   React (Vite) + Tailwind CSS + Lucide Icons + Canvas Confetti           |
 |                                                                         |
 |  [ Hero Countdown ]   [ Memory Agent Nudge ]   [ Conflict Banner ]      |
 |  [ Kanban Board  ]   [ Unified Calendar   ]   [ Add Event (AI Extract)] |
 +-----------------------------------+-------------------------------------+
                                     | REST / Local Sync
                                     v
 +-------------------------------------------------------------------------+
 |                             BACKEND ENGINE                              |
 |              FastAPI / Client AI Engine + SQLite Store                 |
 |                                                                         |
 |  +--------------------+   +---------------------+   +----------------+  |
 |  | AI Extraction LLM  |   | Conflict Detector   |   | Memory Agent   |  |
 |  +--------------------+   +---------------------+   +----------------+  |
 |  | Second Round Predict|  | Prep Generator      |   | Reschedule Aux |  |
 |  +--------------------+   +---------------------+   +----------------+  |
 +-----------------------------------+-------------------------------------+
                                     |
                                     v
                       [ SQLite Database / LocalStorage ]
```

---

## 🧠 Memory Agent & Pattern Feedback Loop
1. **Perceive**: Monitors student behavior (e.g., skipped prep items, completed deadlines, time spent per stage).
2. **Plan**: Detects dangerous patterns (e.g., skipping DSA practice, last-minute pitch deck creation).
3. **Act**: Displays non-shaming proactive nudges with one-click actions ("Do it now").
4. **Adapt**: Updates memory profile to optimize future nudge timing.

---

## 📊 Conflict Detection Logic
- Evaluates active deadlines & interview slots:
  $$\text{TimeDiff} = \frac{|\text{Deadline}_A - \text{Deadline}_B|}{3600 \times 1000} \text{ hours}$$
- If $\text{TimeDiff} \le 4.0\text{ hours}$, a conflict is flagged, offering automated reschedule email generation.
