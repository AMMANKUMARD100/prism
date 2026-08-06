// Initial rich dataset for TrackMate

// Helper to construct relative dates in ISO string format
const now = new Date();
const addHours = (h) => new Date(now.getTime() + h * 3600 * 1000).toISOString();
const addDays = (d) => new Date(now.getTime() + d * 24 * 3600 * 1000).toISOString();
const subDays = (d) => new Date(now.getTime() - d * 24 * 3600 * 1000).toISOString();

export const INITIAL_EVENTS = [
  {
    id: 'evt-1',
    title: 'Google SDE Intern Technical Interview',
    company: 'Google',
    platform: 'Email',
    type: 'interview',
    round: 'Round 1: Algorithms & Data Structures',
    deadline: addHours(34), // ~1.4 days from now
    status: 'in_progress',
    themeOrRole: 'Software Engineer Intern - University Graduate 2026',
    isTeam: false,
    teamMembers: [],
    link: 'https://careers.google.com/interview/schedule-ref-84920',
    notes: 'Interviewer: Senior Staff Engineer from Mountain View team. Focus on graph algorithms & dynamic programming.',
    prepChecklist: [
      { id: 'c1', text: 'Review Graphs (BFS/DFS, Topological Sort, Dijkstra)', completed: true, category: 'Technical', assignedTo: 'Me' },
      { id: 'c2', text: 'Practice 5 Dynamic Programming problems on LeetCode', completed: false, category: 'Technical', assignedTo: 'Me' },
      { id: 'c3', text: 'Prepare STAR method responses for 3 behavioral scenarios', completed: true, category: 'Behavioral', assignedTo: 'Me' },
      { id: 'c4', text: 'Research Google Cloud Architecture recent updates', completed: false, category: 'Company Research', assignedTo: 'Me' },
      { id: 'c5', text: 'Test Google Meet webcam, microphone & virtual whiteboard link', completed: false, category: 'Logistics', assignedTo: 'Me' }
    ],
    predictedSecondRound: {
      probability: '84%',
      estimatedTimeline: '3 to 5 days after Round 1',
      likelyFormat: 'System Design & Code Craftsmanship (45 mins)',
      keyTopics: ['Distributed Caching', 'Rate Limiters', 'API Design best practices']
    },
    prepMaterials: {
      interviewQuestions: [
        { q: 'Given a directed graph, find if a cycle exists and print the topological ordering.', type: 'DSA' },
        { q: 'How would you design a scalable short-link service like Bitly with high concurrency?', type: 'System Design' },
        { q: 'Tell me about a time you had a technical disagreement with a team member. How did you resolve it?', type: 'Behavioral' }
      ],
      studyPlan: [
        { day: 'Day 1', focus: 'DSA & Graph Algorithms (Topological Sort, Dijkstra, Trie)' },
        { day: 'Day 2', focus: 'System Design basics & Scalability tradeoffs' },
        { day: 'Day 3', focus: 'Behavioral STAR stories & Live Mock Interview' }
      ]
    }
  },
  {
    id: 'evt-2',
    title: 'Smart India Hackathon 2026 Grand Finale',
    company: 'Ministry of Education & Unstop',
    platform: 'Unstop',
    type: 'hackathon',
    round: 'Final Prototype Submission & Live Pitch',
    deadline: addHours(37), // Dangerously close to Event 1! Triggers conflict detection!
    status: 'upcoming',
    themeOrRole: 'AI & IoT for Smart Agriculture & Flood Warning Systems',
    isTeam: true,
    teamMembers: [
      { name: 'You (Lead)', role: 'Fullstack & ML', status: 'ready' },
      { name: 'Alex Rivera', role: 'UI/UX & Pitch Deck', status: 'in_progress' },
      { name: 'Priya Sharma', role: 'Backend & Cloud API', status: 'ready' }
    ],
    link: 'https://unstop.com/hackathons/smart-india-hackathon-2026',
    notes: 'Problem statement #SIH1492: Early warning flood detection system using sensor IoT arrays & ML prediction.',
    prepChecklist: [
      { id: 'c201', text: 'Finalize architecture diagram & API documentation', completed: true, category: 'System Architecture', assignedTo: 'Priya Sharma' },
      { id: 'c202', text: 'Train LightGBM model on historical rainfall dataset', completed: true, category: 'AI/ML', assignedTo: 'You (Lead)' },
      { id: 'c203', text: 'Design 8-slide pitch deck (Problem, Tech Stack, Demo, Impact)', completed: false, category: 'Pitch Deck', assignedTo: 'Alex Rivera' },
      { id: 'c204', text: 'Record 3-minute video demo of prototype dashboard', completed: false, category: 'Demo Video', assignedTo: 'You (Lead)' },
      { id: 'c205', text: 'Verify deployment on Vercel & Railway staging links', completed: false, category: 'DevOps', assignedTo: 'Priya Sharma' }
    ],
    predictedSecondRound: {
      probability: '92%',
      estimatedTimeline: 'Live Jury Q&A immediately following pitch',
      likelyFormat: '10-min presentation + 5-min Jury grill session',
      keyTopics: ['Model Accuracy & Latency', 'Hardware Cost Scaling', 'Data Privacy compliance']
    },
    prepMaterials: {
      hackathonIdeas: [
        {
          title: 'HydroGuard AI — Realtime River Basin Risk Predictor',
          description: 'A React + FastAPI dashboard integrating satellite rainfall data and local sensor webhooks to predict flash floods 4 hours ahead.',
          techStack: 'React, Tailwind, Python, FastAPI, TensorFlow Lite, PostgreSQL',
          pitchHook: 'Preventing $50M in seasonal agriculture damages with edge-ready sensor intelligence.'
        },
        {
          title: 'CropYield Edge — Farmer SMS Alert & Sensor Hub',
          description: 'Off-grid IoT node system broadcasting low-latency weather warnings to rural farmers via SMS & voice calls.',
          techStack: 'Twilio API, Express.js, Redis, Arduino/ESP32, React Native',
          pitchHook: 'Zero-internet flood & soil alerts delivered directly to feature phones.'
        }
      ]
    }
  },
  {
    id: 'evt-3',
    title: 'Meta Frontend Engineer Challenge',
    company: 'Meta',
    platform: 'HackerRank',
    type: 'contest',
    round: 'Online Coding Assessment (90 Mins)',
    deadline: addDays(6),
    status: 'upcoming',
    themeOrRole: 'Frontend Platform & Web Performance Engineering',
    isTeam: false,
    teamMembers: [],
    link: 'https://hackerrank.com/meta-frontend-screening-2026',
    notes: 'Focus on vanilla JavaScript DOM manipulation, custom hooks, virtualized lists, and CSS layouts.',
    prepChecklist: [
      { id: 'c301', text: 'Solve top 10 Frontend Coding Challenges (Debounce, Throttle, Deep Clone)', completed: true, category: 'JS Core', assignedTo: 'Me' },
      { id: 'c302', text: 'Review React Fiber architecture, re-render optimization & useMemo/useCallback', completed: false, category: 'React Concepts', assignedTo: 'Me' },
      { id: 'c303', text: 'Practice building custom AutoComplete & Virtual List from scratch without libraries', completed: false, category: 'UI Widgets', assignedTo: 'Me' }
    ],
    predictedSecondRound: {
      probability: '68%',
      estimatedTimeline: '7 to 10 days post-assessment',
      likelyFormat: '2x Virtual Onsite Rounds (Technical UI + System Architecture)',
      keyTopics: ['Web Vitals Optimization', 'Component API Design', 'State Hydration']
    },
    prepMaterials: {
      interviewQuestions: [
        { q: 'Implement a custom event emitter class with on, off, and emit methods.', type: 'JavaScript' },
        { q: 'How would you optimize rendering a list of 100,000 feed items in React without lag?', type: 'Performance' },
        { q: 'Explain how the event loop handles Microtasks vs Macrotasks in Node & Browser.', type: 'JS Architecture' }
      ],
      studyPlan: [
        { day: 'Day 1-2', focus: 'Master Async JS, Promises, Event Loop & Custom Polyfills' },
        { day: 'Day 3-4', focus: 'Build 4 common UI Widgets from scratch under 30 mins each' },
        { day: 'Day 5-6', focus: 'Timed practice on HackerRank UI test environment' }
      ]
    }
  },
  {
    id: 'evt-4',
    title: 'Atlassian Global Student Hackathon',
    company: 'Atlassian',
    platform: 'Devpost',
    type: 'hackathon',
    round: 'Project Submission',
    deadline: addDays(11),
    status: 'upcoming',
    themeOrRole: 'Next-Gen Developer Productivity & AI Workflows',
    isTeam: true,
    teamMembers: [
      { name: 'You (Lead)', role: 'Frontend & Extension', status: 'in_progress' },
      { name: 'Rohan Verma', role: 'Backend & AI Prompts', status: 'ready' }
    ],
    link: 'https://atlassian.devpost.com',
    notes: 'Must integrate Jira or Confluence API into an AI agent tool.',
    prepChecklist: [
      { id: 'c401', text: 'Register team on Devpost & link GitHub repository', completed: true, category: 'Registration', assignedTo: 'You (Lead)' },
      { id: 'c402', text: 'Explore Atlassian Forge CLI & REST API endpoints', completed: false, category: 'API Setup', assignedTo: 'Rohan Verma' },
      { id: 'c403', text: 'Build Chrome Extension MVP connecting Jira issues with Gemini API', completed: false, category: 'Development', assignedTo: 'You (Lead)' }
    ],
    predictedSecondRound: {
      probability: '75%',
      estimatedTimeline: '2 weeks after deadline',
      likelyFormat: 'Top 10 Finalist Live Showcase',
      keyTopics: ['User Experience', 'Forge Platform integration depth', 'Market Feasibility']
    },
    prepMaterials: {
      hackathonIdeas: [
        {
          title: 'JiraPulse AI — Autonomous Sprint Retrospective Agent',
          description: 'An AI assistant that analyzes commit messages, PR reviews, and Jira tickets to generate automated sprint health scores and blocker resolutions.',
          techStack: 'React, Node.js, Atlassian Forge, OpenAI API',
          pitchHook: 'Saving engineering leads 4 hours per sprint by automating blocker triage.'
        }
      ]
    }
  },
  {
    id: 'evt-5',
    title: 'Amazon SDE I Online Assessment (OA)',
    company: 'Amazon',
    platform: 'Email',
    type: 'interview',
    round: 'OA Round 1: Coding & Work Simulation',
    deadline: subDays(2),
    status: 'completed',
    themeOrRole: 'Software Development Engineer I',
    isTeam: false,
    teamMembers: [],
    link: 'https://amazon.jobs/candidate/oa-ref-9182',
    notes: 'Completed both OA problems with 100% test cases passing. Awaiting phone screen invite.',
    prepChecklist: [
      { id: 'c501', text: 'Review Amazon Leadership Principles (Customer Obsession, Bias for Action)', completed: true, category: 'Behavioral', assignedTo: 'Me' },
      { id: 'c502', text: 'Solve top 20 Amazon tagged questions on LeetCode', completed: true, category: 'Technical', assignedTo: 'Me' }
    ],
    predictedSecondRound: {
      probability: '88%',
      estimatedTimeline: 'Results in 5 business days',
      likelyFormat: 'Final Round 3x 45-min Onsite Interview',
      keyTopics: ['Object Oriented Design', 'Data Structure Selection', 'Leadership Principles']
    },
    prepMaterials: {}
  },
  {
    id: 'evt-6',
    title: 'Uber Tech Internship Assignment',
    company: 'Uber',
    platform: 'LinkedIn',
    type: 'internship',
    round: 'Take-home System Design & API Task',
    deadline: subDays(5),
    status: 'missed',
    themeOrRole: 'Backend Engineering Intern',
    isTeam: false,
    teamMembers: [],
    link: 'https://linkedin.com/jobs/uber-backend-intern',
    notes: 'Deadline missed due to mid-semester university exams. Memory agent flagged this pattern.',
    prepChecklist: [
      { id: 'c601', text: 'Set up Go REST server starter project', completed: false, category: 'Setup', assignedTo: 'Me' }
    ],
    predictedSecondRound: {
      probability: '0%',
      estimatedTimeline: 'Expired',
      likelyFormat: 'N/A',
      keyTopics: []
    },
    prepMaterials: {}
  }
];

export const INITIAL_MEMORY_PROFILE = {
  prepStreak: 4, // 4 days active streak
  totalCompletedTasks: 18,
  skippedCategories: [
    { name: 'DSA Review', count: 3, lastImpact: 'Felt underprepared during Amazon screening & missed Uber assignment deadline' },
    { name: 'Pitch Deck Preparation', count: 2, lastImpact: 'Finished slides 30 minutes before presentation at HackX' }
  ],
  insights: [
    {
      id: 'mem-1',
      title: 'DSA Review Pattern Detected',
      message: 'You skipped DSA review in 2 past interview prep checklists and reported feeling stressed. Want to block 30 mins now for Google interview algorithms?',
      type: 'warning',
      actionText: 'Add 30-min DSA Block',
      relatedEventId: 'evt-1'
    },
    {
      id: 'mem-2',
      title: 'Last-minute Pitch Deck Crunch',
      message: 'You usually finish presentation decks 30 minutes before hackathon demos. Alex Rivera has 3 uncompleted slides for SIH 2026. Send a friendly ping?',
      type: 'tip',
      actionText: 'Nudge Teammate',
      relatedEventId: 'evt-2'
    }
  ]
};
