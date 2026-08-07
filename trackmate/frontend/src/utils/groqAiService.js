// Groq Cloud API Service for TrackMate Real AI Inference

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const DEFAULT_MODEL = 'llama-3.3-70b-versatile';

export function getGroqApiKey() {
  return localStorage.getItem('trackmate_groq_api_key') || import.meta.env.VITE_GROQ_API_KEY || '';
}

export function setGroqApiKey(key) {
  if (key) {
    localStorage.setItem('trackmate_groq_api_key', key.trim());
  } else {
    localStorage.removeItem('trackmate_groq_api_key');
  }
}

/**
 * Call Groq Cloud Chat Completion API
 */
async function callGroqApi({ messages, jsonMode = true, model = DEFAULT_MODEL, apiKey }) {
  const keyToUse = apiKey || getGroqApiKey();

  if (!keyToUse) {
    throw new Error('Groq API Key is missing. Please enter your API Key.');
  }

  const payload = {
    model: model,
    messages: messages,
    temperature: 0.7
  };

  if (jsonMode) {
    payload.response_format = { type: 'json_object' };
  }

  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${keyToUse}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error?.message || `Groq API HTTP Error ${response.status}`);
  }

  const data = await response.json();
  const contentStr = data.choices?.[0]?.message?.content || '';

  if (jsonMode) {
    try {
      return JSON.parse(contentStr);
    } catch (e) {
      console.warn('Failed to parse Groq JSON response, returning raw content');
      return { raw: contentStr };
    }
  }

  return contentStr;
}

/**
 * Analyze GitHub project repo using real Groq LLM inference
 */
export async function analyzeProjectWithGroq({ repoUrl, targetOpportunity, techStackInput, apiKey }) {
  const systemPrompt = `You are an elite Hackathon Judge, Google Staff Engineer, and Technical Director evaluating a student's GitHub project.
Calculate realistic selection/win odds and provide highly actionable, technical recommendations.
Output strictly valid JSON with this exact schema:
{
  "selectionProbability": 84,
  "selectionStatus": "High Shortlist Probability",
  "summary": "Detailed 2-3 sentence overview of project strengths and jury impression.",
  "scores": {
    "innovation": 88,
    "architecture": 82,
    "hackathonFit": 85,
    "documentation": 78
  },
  "suggestions": [
    {
      "title": "Short title",
      "impact": "High | Medium",
      "description": "Detailed explanation of why judges want this.",
      "codeTip": "Specific code snippet or file addition instruction."
    }
  ],
  "interviewQuestions": [
    {
      "q": "Specific technical question about their architecture",
      "type": "System Architecture | Scalability | Trade-offs | Behavioral"
    }
  ]
}`;

  const userPrompt = `Target Opportunity: ${targetOpportunity}
GitHub Repo URL: ${repoUrl}
Tech Stack / Notes: ${techStackInput || 'Fullstack web application'}

Analyze this project for ${targetOpportunity} and return the JSON analysis.`;

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt }
  ];

  return await callGroqApi({ messages, jsonMode: true, apiKey });
}

/**
 * Generate project ideas using real Groq LLM
 */
export async function generateIdeasWithGroq({ domain, teamSize, target, apiKey }) {
  const systemPrompt = `You are a Hackathon Mentor helping university students design winning project concepts.
Return JSON with key "ideas" containing an array of 3 objects with schema:
{
  "ideas": [
    {
      "title": "Project Name",
      "description": "Detailed description of problem solved and workflow",
      "techStack": "React, FastAPI, PostgreSQL, etc.",
      "pitchHook": "Elevator pitch for judges",
      "winFactor": "Why judges will select this"
    }
  ]
}`;

  const userPrompt = `Domain: ${domain}
Team Size: ${teamSize}
Competition Target: ${target}

Generate 3 high-probability winning project ideas for this setup in JSON format.`;

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt }
  ];

  const result = await callGroqApi({ messages, jsonMode: true, apiKey });
  return result.ideas || result;
}

/**
 * Live Interview Coach Q&A with Groq LLM
 */
export async function chatWithGroqInterviewCoach({ question, userAnswer, targetOpportunity, apiKey }) {
  const systemPrompt = `You are a Senior Tech Lead conducting a mock interview for ${targetOpportunity}.
Evaluate the candidate's answer constructively. Give a score out of 10, highlight strengths, and provide a polished answer recommendation.`;

  const userPrompt = `Interview Question: ${question}
Candidate's Answer: ${userAnswer}

Provide structured markdown feedback.`;

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt }
  ];

  return await callGroqApi({ messages, jsonMode: false, apiKey });
}
