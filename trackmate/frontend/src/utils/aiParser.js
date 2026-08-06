// AI Engine for TrackMate - Parsing, Prep Checklist, Second-round Predictor, Email Drafts

/**
 * Intelligent parser that extracts event metadata from pasted emails or registration links
 */
export function parseEventFromText(rawText) {
  const text = rawText.trim();
  const lowerText = text.toLowerCase();

  // Determine Event Type
  let type = 'interview';
  if (lowerText.includes('hackathon') || lowerText.includes('devpost') || lowerText.includes('sih') || lowerText.includes('buildathon')) {
    type = 'hackathon';
  } else if (lowerText.includes('contest') || lowerText.includes('codeforces') || lowerText.includes('challenge') || lowerText.includes('assessment') || lowerText.includes('leetcode')) {
    type = 'contest';
  } else if (lowerText.includes('intern') || lowerText.includes('fellowship') || lowerText.includes('trainee')) {
    type = 'internship';
  } else if (lowerText.includes('interview') || lowerText.includes('screening') || lowerText.includes('phone call')) {
    type = 'interview';
  }

  // Determine Platform
  let platform = 'Email';
  if (lowerText.includes('unstop.com') || lowerText.includes('unstop')) platform = 'Unstop';
  else if (lowerText.includes('linkedin.com') || lowerText.includes('linkedin')) platform = 'LinkedIn';
  else if (lowerText.includes('devpost.com') || lowerText.includes('devpost')) platform = 'Devpost';
  else if (lowerText.includes('hackerrank.com') || lowerText.includes('hackerrank')) platform = 'HackerRank';
  else if (lowerText.includes('whatsapp') || lowerText.includes('wa.me')) platform = 'WhatsApp';

  // Extract Company Name
  let company = 'Tech Organization';
  const companyMatches = [
    'Google', 'Amazon', 'Meta', 'Microsoft', 'Apple', 'Netflix', 'Uber', 'Atlassian',
    'Flipkart', 'Swiggy', 'Zomato', 'Salesforce', 'Adobe', 'Goldman Sachs', 'JPMorgan', 'Oracle'
  ];
  for (const c of companyMatches) {
    if (new RegExp(`\\b${c}\\b`, 'i').test(text)) {
      company = c;
      break;
    }
  }
  if (company === 'Tech Organization' && platform === 'Unstop') {
    company = 'National Campus Partner';
  }

  // Extract Title
  let title = `${company} ${type.charAt(0).toUpperCase() + type.slice(1)} Event`;
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  if (lines.length > 0) {
    const firstLine = lines[0];
    if (firstLine.length < 80 && !firstLine.startsWith('http')) {
      title = firstLine;
    }
  }

  // Extract Round Name
  let round = 'Round 1: Initial Evaluation';
  if (lowerText.includes('round 2') || lowerText.includes('technical round')) round = 'Round 2: Technical Deep Dive';
  else if (lowerText.includes('final') || lowerText.includes('grand finale')) round = 'Final Round & Presentation';
  else if (lowerText.includes('online assessment') || lowerText.includes('oa')) round = 'Online Coding Assessment (OA)';
  else if (lowerText.includes('screening')) round = 'Recruiter Phone Screen';

  // Estimate Deadline (Default: 3 days from now if not explicitly detected)
  let deadlineDate = new Date(Date.now() + 3 * 24 * 3600 * 1000);
  
  // Try extracting date pattern like 2026-08-10 or Aug 15 or tomorrow
  if (lowerText.includes('tomorrow')) {
    deadlineDate = new Date(Date.now() + 24 * 3600 * 1000);
  } else if (lowerText.includes('tonight')) {
    deadlineDate = new Date(Date.now() + 8 * 3600 * 1000);
  }

  const roleOrTheme = type === 'hackathon' ? 'Innovation & AI Solutions' : 'Software Engineering';

  // Generate customized prep checklist
  const prepChecklist = generatePrepChecklist(type, title, roleOrTheme);

  // Generate Second-round prediction
  const predictedSecondRound = predictSecondRound(type, company, round);

  // Generate Prep materials
  const prepMaterials = generatePrepMaterials(type, company, roleOrTheme);

  return {
    id: 'evt-' + Date.now(),
    title,
    company,
    platform,
    type,
    round,
    deadline: deadlineDate.toISOString(),
    status: 'upcoming',
    themeOrRole: roleOrTheme,
    isTeam: type === 'hackathon',
    teamMembers: type === 'hackathon' ? [{ name: 'You (Lead)', role: 'Fullstack Lead', status: 'ready' }] : [],
    link: text.includes('http') ? (text.match(/https?:\/\/[^\s]+/)?.[0] || '') : '',
    notes: `AI Auto-extracted from ${platform} registration content.`,
    prepChecklist,
    predictedSecondRound,
    prepMaterials
  };
}

/**
 * Generates tailored prep checklist items based on event type & role
 */
export function generatePrepChecklist(eventType, eventTitle, themeOrRole) {
  const idPrefix = 'task-' + Math.floor(Math.random() * 10000);

  if (eventType === 'hackathon') {
    return [
      { id: `${idPrefix}-1`, text: 'Define problem statement & core user persona', completed: false, category: 'Product Strategy', assignedTo: 'Me' },
      { id: `${idPrefix}-2`, text: 'Setup GitHub repository boilerplate & CI/CD workflow', completed: false, category: 'Tech Setup', assignedTo: 'Me' },
      { id: `${idPrefix}-3`, text: 'Design low-fidelity UI wireframes & user flow', completed: false, category: 'Design', assignedTo: 'Me' },
      { id: `${idPrefix}-4`, text: 'Build MVP core features & connect LLM/Database APIs', completed: false, category: 'Development', assignedTo: 'Me' },
      { id: `${idPrefix}-5`, text: 'Prepare 3-minute pitch deck & record backup video demo', completed: false, category: 'Pitch & Demo', assignedTo: 'Me' }
    ];
  } else if (eventType === 'interview') {
    return [
      { id: `${idPrefix}-1`, text: 'Review core DSA (Trees, Graphs, DP, Sliding Window)', completed: false, category: 'Technical DSA', assignedTo: 'Me' },
      { id: `${idPrefix}-2`, text: 'Practice 3 System Design concepts (Load Balancing, Caching, DB Sharding)', completed: false, category: 'System Design', assignedTo: 'Me' },
      { id: `${idPrefix}-3`, text: 'Prepare 5 STAR method behavioral stories matching company values', completed: false, category: 'Behavioral', assignedTo: 'Me' },
      { id: `${idPrefix}-4`, text: 'Research recent tech blogs & product launches of the company', completed: false, category: 'Company Research', assignedTo: 'Me' },
      { id: `${idPrefix}-5`, text: 'Test IDE setup, webcam, audio, and draft 3 questions for interviewer', completed: false, category: 'Logistics', assignedTo: 'Me' }
    ];
  } else if (eventType === 'internship') {
    return [
      { id: `${idPrefix}-1`, text: 'Tailor resume bullets to emphasize relevant project achievements', completed: false, category: 'Resume Prep', assignedTo: 'Me' },
      { id: `${idPrefix}-2`, text: 'Brush up on Object-Oriented Programming (OOP) & SQL queries', completed: false, category: 'Core CS', assignedTo: 'Me' },
      { id: `${idPrefix}-3`, text: 'Complete online assessment practice on HackerRank', completed: false, category: 'Assessment', assignedTo: 'Me' }
    ];
  } else { // contest
    return [
      { id: `${idPrefix}-1`, text: 'Review fast I/O code templates in C++/Python/Java', completed: false, category: 'Template Setup', assignedTo: 'Me' },
      { id: `${idPrefix}-2`, text: 'Solve 3 previous contest problems under timed conditions', completed: false, category: 'Practice', assignedTo: 'Me' },
      { id: `${idPrefix}-3`, text: 'Check platform rules, submission limits & environment details', completed: false, category: 'Rules', assignedTo: 'Me' }
    ];
  }
}

/**
 * Calculates second-round prediction estimation based on past patterns
 */
export function predictSecondRound(eventType, company, roundName) {
  let probability = '78%';
  let estimatedTimeline = '4 to 7 days post-event';
  let likelyFormat = 'Technical Deep-Dive Interview';
  let keyTopics = ['Problem Solving Speed', 'Edge Case Handling', 'Code Cleanliness'];

  if (eventType === 'hackathon') {
    probability = '85%';
    estimatedTimeline: '2 to 3 days after submission';
    likelyFormat = 'Jury Demo & Q&A Round (15 mins)';
    keyTopics = ['Technical Feasibility', 'Business Impact & Novelty', 'Live Working Demo'];
  } else if (eventType === 'interview') {
    probability = '72%';
    estimatedTimeline = '3 to 5 business days';
    likelyFormat = 'Round 2: System Architecture & Low Level Design';
    keyTopics = ['Scalability & Concurrency', 'Database Choice', 'Behavioral Leadership'];
  } else if (eventType === 'contest') {
    probability = '65%';
    estimatedTimeline = '10 to 14 days (after global plagiarism audit)';
    likelyFormat = 'Proctored Verification Assessment';
    keyTopics = ['Algorithmic Efficiency', 'Space Complexity', 'Clean Execution'];
  }

  return {
    probability,
    estimatedTimeline,
    likelyFormat,
    keyTopics
  };
}

/**
 * Auto-generates study materials or hackathon project ideas
 */
export function generatePrepMaterials(eventType, company, themeOrRole) {
  if (eventType === 'interview' || eventType === 'internship' || eventType === 'contest') {
    return {
      interviewQuestions: [
        { q: `How would you handle high concurrent traffic spikes in a ${company} service?`, type: 'System Architecture' },
        { q: `Implement an LRU Cache with O(1) get and put operations in your choice of language.`, type: 'Coding DSA' },
        { q: `Describe a time when you had to take ownership of a failing project under tight deadlines.`, type: 'Behavioral STAR' }
      ],
      studyPlan: [
        { day: 'Day 1', focus: 'DSA Speed & Edge Case Handling (Hash Maps, Pointers, Binary Search)' },
        { day: 'Day 2', focus: 'System Design components (API Gateway, Microservices, Caching)' },
        { day: 'Day 3', focus: 'Behavioral STAR stories + Live Mock Interview session' }
      ]
    };
  } else { // Hackathon
    return {
      hackathonIdeas: [
        {
          title: `Smart ${themeOrRole || 'AI Workflows'} Copilot`,
          description: `An intelligent dashboard leveraging LLM agents and realtime event streams to streamline student developer productivity.`,
          techStack: 'React, Tailwind CSS, FastAPI, SQLite, Gemini API',
          pitchHook: 'Transforming complex student workflows into zero-overhead automated insights.'
        },
        {
          title: 'EcoSync — Realtime Sensor & Analytics Hub',
          description: 'A web app visualizing environmental sensor telemetry with anomaly detection alerts.',
          techStack: 'Vite, Node.js, WebSockets, Chart.js',
          pitchHook: 'Democratizing smart sensor intelligence for communities.'
        }
      ]
    };
  }
}

/**
 * Drafts polite reschedule or withdrawal email for students
 */
export function generateRescheduleEmail({ title, company, deadline, recipientName = 'Hiring Team / Organizers', reason = 'a scheduling overlap with another mandatory technical interview', requestType = 'reschedule' }) {
  const formattedDate = new Date(deadline).toLocaleString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  if (requestType === 'reschedule') {
    return {
      subject: `Reschedule Request — ${title} (${company})`,
      body: `Dear ${recipientName},

Thank you for selecting me for the ${title} scheduled for ${formattedDate}.

I am extremely excited about this opportunity with ${company}. However, I have an unavoidable scheduling conflict at this exact time due to ${reason}.

Would it be possible to reschedule my slot to an alternative time? I am fully available during the following windows:
- Tomorrow, 2:00 PM – 6:00 PM EST
- Day after tomorrow, 10:00 AM – 4:00 PM EST

I sincerely apologize for any inconvenience caused and appreciate your flexibility.

Best regards,
Amman Kumar D
Computer Science Student | TrackMate User`
    };
  } else {
    return {
      subject: `Withdrawal Notice — ${title} (${company})`,
      body: `Dear ${recipientName},

I am writing to politely withdraw my registration/candidacy for ${title} (${company}).

Due to unexpected personal commitments and overlapping competition timelines, I will unfortunately not be able to participate in this round.

Thank you very much for your time, consideration, and for organizing such a wonderful opportunity. I hope to apply for future opportunities with ${company}.

Warm regards,
Amman Kumar D`
    };
  }
}
