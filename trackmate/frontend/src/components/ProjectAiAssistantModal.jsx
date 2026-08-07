import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  Github, 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle, 
  Lightbulb, 
  Code2, 
  HelpCircle, 
  Send, 
  Plus, 
  Award, 
  Target, 
  FileText, 
  ArrowRight,
  RefreshCw,
  Zap,
  Layers,
  Cpu,
  Bot,
  Key,
  Check,
  Flame,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { analyzeProjectGithub, generateProjectIdeas, answerInterviewQuestion } from '../utils/aiParser';
import { 
  getGroqApiKey, 
  setGroqApiKey, 
  analyzeProjectWithGroq, 
  generateIdeasWithGroq, 
  chatWithGroqInterviewCoach 
} from '../utils/groqAiService';

export default function ProjectAiAssistantModal({ 
  isOpen, 
  onClose, 
  events = [], 
  onAddTasksToEvent 
}) {
  const [activeTab, setActiveTab] = useState('analyzer'); // 'analyzer', 'ideator', 'interview'
  
  // Groq API Key State
  const [groqApiKeyInput, setGroqApiKeyInput] = useState('');
  const [activeGroqApiKey, setActiveGroqApiKey] = useState('');
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [keySavedMsg, setKeySavedMsg] = useState('');

  // Analyzer Tab State
  const [repoUrl, setRepoUrl] = useState('');
  const [targetOpportunity, setTargetOpportunity] = useState(events[0]?.title || 'Smart India Hackathon 2026');
  const [techStackInput, setTechStackInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [addedTasksSuccess, setAddedTasksSuccess] = useState(false);
  const [apiError, setApiError] = useState(null);

  // Ideator Tab State
  const [ideatorDomain, setIdeatorDomain] = useState('AI & Machine Learning');
  const [ideatorTeamSize, setIdeatorTeamSize] = useState('2-4 Members (Team)');
  const [ideatorTarget, setIdeatorTarget] = useState('National Hackathon');
  const [generatedIdeas, setGeneratedIdeas] = useState(null);
  const [isGeneratingIdeas, setIsGeneratingIdeas] = useState(false);

  // Interview Grill Tab State
  const [userAnswer, setUserAnswer] = useState('');
  const [selectedQuestionIdx, setSelectedQuestionIdx] = useState(0);
  const [chatHistory, setChatHistory] = useState([
    {
      sender: 'ai',
      text: 'Welcome! I am your AI Project Defense Coach. Select a question below or ask me how to explain any part of your project architecture in an interview or hackathon jury presentation!'
    }
  ]);
  const [isAnswering, setIsAnswering] = useState(false);

  // Load Groq Key on Mount
  useEffect(() => {
    const key = getGroqApiKey();
    setActiveGroqApiKey(key);
    setGroqApiKeyInput(key);
  }, [isOpen]);

  if (!isOpen) return null;

  // Save Groq API Key Handler
  const handleSaveApiKey = (e) => {
    e.preventDefault();
    setGroqApiKey(groqApiKeyInput);
    setActiveGroqApiKey(groqApiKeyInput.trim());
    setKeySavedMsg(groqApiKeyInput.trim() ? 'Key Saved!' : 'Key Cleared');
    setShowKeyInput(false);
    setTimeout(() => setKeySavedMsg(''), 2500);
  };

  // Handle GitHub Analysis Simulation & Logic
  const handleRunAnalysis = async (e) => {
    e.preventDefault();
    if (!repoUrl.trim()) return;

    setIsAnalyzing(true);
    setAnalysisStep(1);
    setApiError(null);

    const stepInterval = setInterval(() => {
      setAnalysisStep(prev => (prev < 3 ? prev + 1 : prev));
    }, 600);

    try {
      let result;
      if (activeGroqApiKey) {
        result = await analyzeProjectWithGroq({
          repoUrl,
          targetOpportunity,
          techStackInput,
          apiKey: activeGroqApiKey
        });
      } else {
        // Fallback to built-in AI parser if no Groq Key entered yet
        await new Promise(r => setTimeout(r, 1800));
        result = analyzeProjectGithub(repoUrl, targetOpportunity, techStackInput);
      }

      setAnalysisResult(result);
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error('Groq Analysis error:', err);
      setApiError(err.message || 'Groq API Request failed. Falling back to local AI engine...');
      // Fallback on error
      const fallbackResult = analyzeProjectGithub(repoUrl, targetOpportunity, techStackInput);
      setAnalysisResult(fallbackResult);
    } finally {
      clearInterval(stepInterval);
      setIsAnalyzing(false);
    }
  };

  // Handle Project Ideation Generator
  const handleGenerateIdeas = async (e) => {
    e.preventDefault();
    setIsGeneratingIdeas(true);
    setApiError(null);

    try {
      let ideas;
      if (activeGroqApiKey) {
        ideas = await generateIdeasWithGroq({
          domain: ideatorDomain,
          teamSize: ideatorTeamSize,
          target: ideatorTarget,
          apiKey: activeGroqApiKey
        });
      } else {
        await new Promise(r => setTimeout(r, 1000));
        ideas = generateProjectIdeas({
          domain: ideatorDomain,
          teamSize: ideatorTeamSize,
          target: ideatorTarget
        });
      }

      setGeneratedIdeas(ideas);
    } catch (err) {
      console.error('Groq Ideator error:', err);
      setApiError('Groq API Error: ' + err.message);
      setGeneratedIdeas(generateProjectIdeas({
        domain: ideatorDomain,
        teamSize: ideatorTeamSize,
        target: ideatorTarget
      }));
    } finally {
      setIsGeneratingIdeas(false);
    }
  };

  // Add suggestions as tasks to selected opportunity
  const handleAddSuggestionsToPrep = () => {
    if (!analysisResult || !onAddTasksToEvent) return;
    const targetEvt = events.find(e => e.title === targetOpportunity) || events[0];
    if (!targetEvt) return;

    const newTasks = (analysisResult.suggestions || []).slice(0, 4).map((s, idx) => ({
      id: `task-ai-${Date.now()}-${idx}`,
      text: `[AI Suggestion] ${s.title}: ${s.description}`,
      completed: false,
      category: 'AI Project Refinement',
      assignedTo: 'Me'
    }));

    onAddTasksToEvent(targetEvt.id, newTasks);
    setAddedTasksSuccess(true);
    setTimeout(() => setAddedTasksSuccess(false), 3000);
  };

  // Handle User Practice Answer submission
  const handleSendUserAnswer = async (e) => {
    e.preventDefault();
    if (!userAnswer.trim() || isAnswering) return;

    const currentQ = analysisResult?.interviewQuestions?.[selectedQuestionIdx]?.q || 
      'How does your project handle data consistency and scalability during high traffic spikes?';

    const userMsg = { sender: 'user', text: userAnswer };
    setChatHistory(prev => [...prev, userMsg]);
    const answerText = userAnswer;
    setUserAnswer('');
    setIsAnswering(true);

    try {
      let aiFeedback;
      if (activeGroqApiKey) {
        aiFeedback = await chatWithGroqInterviewCoach({
          question: currentQ,
          userAnswer: answerText,
          targetOpportunity,
          apiKey: activeGroqApiKey
        });
      } else {
        await new Promise(r => setTimeout(r, 900));
        aiFeedback = answerInterviewQuestion(currentQ, answerText, targetOpportunity);
      }

      setChatHistory(prev => [...prev, { sender: 'ai', text: aiFeedback }]);
    } catch (err) {
      console.error('Groq Interview Coach error:', err);
      const fallbackFeedback = answerInterviewQuestion(currentQ, answerText, targetOpportunity);
      setChatHistory(prev => [...prev, { sender: 'ai', text: fallbackFeedback }]);
    } finally {
      setIsAnswering(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl relative">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 relative">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-amber-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 shrink-0">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-extrabold text-xl text-slate-100">AI Project & Interview Assistant</h2>
                  {activeGroqApiKey ? (
                    <span className="px-2.5 py-0.5 text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-500/30 flex items-center gap-1 uppercase tracking-wider">
                      <Zap className="w-3 h-3 text-emerald-400" /> Groq Llama-3.3 70B Connected
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 text-[10px] font-bold bg-amber-500/20 text-amber-300 rounded-full border border-amber-500/30 uppercase tracking-wide">
                      Built-in AI Engine
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Evaluate GitHub repos, calculate selection probability, get hackathon improvements & practice interview defense
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowKeyInput(!showKeyInput)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl border transition-all ${
                  activeGroqApiKey 
                    ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900/60' 
                    : 'bg-indigo-600/20 text-indigo-300 border-indigo-500/30 hover:bg-indigo-600 hover:text-white'
                }`}
                title="Configure Groq API Key"
              >
                <Key className="w-3.5 h-3.5" />
                <span>{activeGroqApiKey ? 'Groq Key Active' : 'Enter Groq API Key'}</span>
              </button>

              <button 
                onClick={onClose} 
                className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-xl transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Groq API Key Configuration Panel */}
          {showKeyInput && (
            <form onSubmit={handleSaveApiKey} className="mt-4 p-3 bg-slate-950 border border-indigo-500/30 rounded-2xl flex items-center gap-3 animate-fadeIn">
              <Key className="w-4 h-4 text-amber-400 shrink-0 ml-1" />
              <input
                type="password"
                placeholder="Enter Groq API Key (gsk_...)"
                value={groqApiKeyInput}
                onChange={(e) => setGroqApiKeyInput(e.target.value)}
                className="flex-1 px-3 py-1.5 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
              />
              <button
                type="submit"
                className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1 shrink-0"
              >
                <Check className="w-3.5 h-3.5" /> Save Key
              </button>
              {activeGroqApiKey && (
                <button
                  type="button"
                  onClick={() => {
                    setGroqApiKey('');
                    setActiveGroqApiKey('');
                    setGroqApiKeyInput('');
                  }}
                  className="px-3 py-1.5 bg-slate-800 text-slate-400 hover:text-rose-400 text-xs rounded-xl border border-slate-700"
                >
                  Clear Key
                </button>
              )}
            </form>
          )}

          {keySavedMsg && (
            <div className="mt-2 text-xs text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> {keySavedMsg}
            </div>
          )}
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center bg-slate-950/90 px-6 pt-3 border-b border-slate-800 gap-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('analyzer')}
            className={`pb-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'analyzer' 
                ? 'border-indigo-500 text-indigo-400' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Github className="w-4 h-4 text-indigo-400" />
            GitHub Analyzer & Selection %
          </button>

          <button
            onClick={() => setActiveTab('ideator')}
            className={`pb-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'ideator' 
                ? 'border-indigo-500 text-indigo-400' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Lightbulb className="w-4 h-4 text-amber-400" />
            Project Decision Helper
          </button>

          <button
            onClick={() => setActiveTab('interview')}
            className={`pb-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'interview' 
                ? 'border-indigo-500 text-indigo-400' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            Interview & Jury Grill Coach
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {apiError && (
            <div className="p-3 bg-amber-950/60 border border-amber-500/40 rounded-xl text-xs text-amber-300 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{apiError}</span>
            </div>
          )}

          {/* TAB 1: GITHUB ANALYZER & SELECTION CALCULATOR */}
          {activeTab === 'analyzer' && (
            <div className="space-y-6">
              
              {/* Form Input */}
              <form onSubmit={handleRunAnalysis} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-indigo-300 flex items-center gap-2">
                    <Github className="w-4 h-4" /> Upload / Paste GitHub Project Link
                  </h3>
                  <span className="text-[11px] text-slate-400">
                    {activeGroqApiKey ? '⚡ Powered by Groq Llama 3.3 70B' : 'Local AI Engine active'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">GitHub Repository URL *</label>
                    <div className="relative">
                      <Github className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="url"
                        placeholder="https://github.com/username/project-repo"
                        value={repoUrl}
                        onChange={(e) => setRepoUrl(e.target.value)}
                        required
                        className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Target Hackathon / Company Opportunity</label>
                    <select
                      value={targetOpportunity}
                      onChange={(e) => setTargetOpportunity(e.target.value)}
                      className="w-full p-2 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                    >
                      {events.map(e => (
                        <option key={e.id} value={e.title}>{e.title} ({e.company})</option>
                      ))}
                      <option value="Smart India Hackathon 2026">Smart India Hackathon 2026</option>
                      <option value="Google SDE Internship">Google SDE Internship</option>
                      <option value="Atlassian Global Hackathon">Atlassian Global Hackathon</option>
                      <option value="Custom General Review">Custom General Review</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Key Tech Stack & Highlights (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. React, Python, FastAPI, TensorFlow Lite, PostgreSQL, Vercel"
                    value={techStackInput}
                    onChange={(e) => setTechStackInput(e.target.value)}
                    className="w-full p-2 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Instant automated code audit & selection odds estimate
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isAnalyzing}
                    className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-500/25 flex items-center gap-2 disabled:opacity-50 transition-all transform active:scale-95"
                  >
                    {isAnalyzing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Analyzing with AI ({analysisStep}/3)...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 text-amber-300" />
                        <span>Analyze & Calculate Selection %</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Scanning Step Animation Banner */}
              {isAnalyzing && (
                <div className="p-6 bg-indigo-950/40 border border-indigo-500/30 rounded-2xl text-center space-y-3 animate-pulse">
                  <div className="w-10 h-10 mx-auto rounded-full bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-indigo-400 animate-spin" />
                  </div>
                  <h4 className="font-bold text-sm text-indigo-200">
                    {activeGroqApiKey ? 'Groq Llama-3.3 LLM Deep-Scan in Progress' : 'AI Deep-Scan in Progress'}
                  </h4>
                  <div className="text-xs text-slate-300 max-w-md mx-auto space-y-1">
                    {analysisStep === 1 && <p>🔍 Step 1/3: Reading repository metadata, README & code complexity...</p>}
                    {analysisStep === 2 && <p>📐 Step 2/3: Benchmarking tech stack against {targetOpportunity} rubrics...</p>}
                    {analysisStep === 3 && <p>🎯 Step 3/3: Calculating selection probability & compiling improvement recommendations...</p>}
                  </div>
                </div>
              )}

              {/* Analysis Result Output */}
              {analysisResult && !isAnalyzing && (
                <div className="space-y-6 animate-fadeIn">
                  
                  {/* Selection Gauge Card */}
                  <div className="p-6 bg-gradient-to-r from-indigo-950/80 via-slate-900 to-slate-900 border border-indigo-500/30 rounded-2xl shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-2 text-center md:text-left flex-1">
                      <div className="flex items-center gap-2 justify-center md:justify-start">
                        <span className="px-2.5 py-0.5 text-[10px] font-bold bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/30 uppercase">
                          AI Assessment Complete
                        </span>
                        <span className="text-xs text-slate-400">Target: <strong className="text-slate-200">{targetOpportunity}</strong></span>
                      </div>
                      <h3 className="text-xl font-extrabold text-white">Estimated Selection Chance</h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {analysisResult.summary}
                      </p>
                    </div>

                    {/* Percentage Score Badge */}
                    <div className="flex flex-col items-center justify-center p-4 bg-slate-950/80 border border-indigo-500/40 rounded-2xl shrink-0 min-w-[150px] shadow-inner">
                      <span className="text-4xl font-black bg-gradient-to-r from-emerald-400 via-amber-300 to-indigo-300 bg-clip-text text-transparent">
                        {analysisResult.selectionProbability}%
                      </span>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400 mt-1">
                        {analysisResult.selectionStatus}
                      </span>
                    </div>
                  </div>

                  {/* 4 Rubric Scores Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Innovation Score</span>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-black text-amber-400">{analysisResult.scores?.innovation || 85}/100</span>
                        <Zap className="w-4 h-4 text-amber-400" />
                      </div>
                    </div>

                    <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Tech Architecture</span>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-black text-indigo-400">{analysisResult.scores?.architecture || 82}/100</span>
                        <Cpu className="w-4 h-4 text-indigo-400" />
                      </div>
                    </div>

                    <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Opportunity Fit</span>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-black text-emerald-400">{analysisResult.scores?.hackathonFit || 88}/100</span>
                        <Target className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>

                    <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Pitch & Docs</span>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-black text-blue-400">{analysisResult.scores?.documentation || 78}/100</span>
                        <FileText className="w-4 h-4 text-blue-400" />
                      </div>
                    </div>
                  </div>

                  {/* Recommendations Section */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-xs uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4" /> Crucial Improvement Suggestions for Winning
                      </h4>
                      <button
                        onClick={handleAddSuggestionsToPrep}
                        disabled={addedTasksSuccess}
                        className="px-3 py-1 bg-indigo-600/30 hover:bg-indigo-600 border border-indigo-500/40 text-indigo-200 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all"
                      >
                        {addedTasksSuccess ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Plus className="w-3.5 h-3.5" />}
                        <span>{addedTasksSuccess ? 'Added to Checklist!' : 'Add to Prep Checklist'}</span>
                      </button>
                    </div>

                    <div className="space-y-3">
                      {analysisResult.suggestions?.map((s, idx) => (
                        <div key={idx} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl flex items-start gap-3">
                          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 shrink-0 mt-0.5">
                            <Zap className="w-4 h-4" />
                          </div>
                          <div className="space-y-1 flex-1">
                            <div className="flex items-center justify-between">
                              <h5 className="font-bold text-xs text-slate-100">{s.title}</h5>
                              <span className="px-2 py-0.5 text-[9px] font-bold uppercase bg-slate-900 text-amber-300 rounded border border-slate-800">
                                {s.impact} Impact
                              </span>
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed">{s.description}</p>
                            <div className="text-[11px] text-indigo-300 pt-1">
                              💡 <strong>Code/Action Tip:</strong> {s.codeTip}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* TAB 2: PROJECT IDEATOR & DECISION HELPER */}
          {activeTab === 'ideator' && (
            <div className="space-y-6">
              
              <form onSubmit={handleGenerateIdeas} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-amber-300 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4" /> Undecided on a Topic? Generate Winning Project Concepts
                  </h3>
                  <span className="text-[11px] text-slate-400">
                    {activeGroqApiKey ? '⚡ Powered by Groq LLM' : 'Built-in Engine'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Domain Focus</label>
                    <select
                      value={ideatorDomain}
                      onChange={(e) => setIdeatorDomain(e.target.value)}
                      className="w-full p-2 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-slate-100"
                    >
                      <option value="AI & Machine Learning">AI & Machine Learning</option>
                      <option value="Fullstack Web & Cloud">Fullstack Web & Cloud</option>
                      <option value="IoT & Smart Hardware">IoT & Smart Hardware</option>
                      <option value="Cybersecurity & Privacy">Cybersecurity & Privacy</option>
                      <option value="Web3 & Decentralized Apps">Web3 & Decentralized Apps</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Team Setup</label>
                    <select
                      value={ideatorTeamSize}
                      onChange={(e) => setIdeatorTeamSize(e.target.value)}
                      className="w-full p-2 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-slate-100"
                    >
                      <option value="Solo Developer">Solo Developer</option>
                      <option value="2-4 Members (Team)">2-4 Members (Team)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Competition Goal</label>
                    <select
                      value={ideatorTarget}
                      onChange={(e) => setIdeatorTarget(e.target.value)}
                      className="w-full p-2 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-slate-100"
                    >
                      <option value="National Hackathon">National Grand Finale (e.g. SIH)</option>
                      <option value="Global Devpost Event">Global Online Event (e.g. Devpost)</option>
                      <option value="SDE Interview Portfolio">SDE Interview Resume Portfolio</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isGeneratingIdeas}
                  className="w-full py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center gap-2"
                >
                  {isGeneratingIdeas ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Lightbulb className="w-4 h-4 fill-slate-950" />}
                  <span>Generate High-Selection Project Blueprints</span>
                </button>
              </form>

              {/* Generated Blueprints Output */}
              {generatedIdeas && (
                <div className="space-y-4 animate-fadeIn">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300">
                    Recommended High-Impact Project Directions
                  </h4>

                  <div className="space-y-4">
                    {generatedIdeas.map((idea, idx) => (
                      <div key={idx} className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-3 hover:border-amber-500/40 transition-all">
                        <div className="flex items-center justify-between gap-2">
                          <h5 className="font-extrabold text-sm text-amber-300 flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 text-xs flex items-center justify-center font-bold">
                              #{idx + 1}
                            </span>
                            {idea.title}
                          </h5>
                          <span className="px-2.5 py-0.5 text-[10px] font-bold bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/30">
                            {idea.winFactor}
                          </span>
                        </div>

                        <p className="text-xs text-slate-300 leading-relaxed">{idea.description}</p>

                        <div className="p-3 bg-slate-900 rounded-xl text-xs space-y-1 border border-slate-800">
                          <div><span className="text-slate-400 font-semibold">Recommended Stack:</span> <span className="text-indigo-300 font-mono">{idea.techStack}</span></div>
                          <div><span className="text-slate-400 font-semibold">Judge Pitch Hook:</span> <span className="text-slate-200 italic">"{idea.pitchHook}"</span></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 3: INTERVIEW & JURY GRILL COACH */}
          {activeTab === 'interview' && (
            <div className="space-y-6">
              
              <div className="p-4 bg-emerald-950/40 border border-emerald-500/30 rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-400">
                    <HelpCircle className="w-4 h-4" /> AI Project Defense & Interview Grill Coach
                  </div>
                  <span className="text-[11px] text-slate-400">
                    {activeGroqApiKey ? '⚡ Powered by Groq Llama-3.3 70B' : 'Built-in Engine'}
                  </span>
                </div>
                <p className="text-xs text-slate-300">
                  Practice explaining your project, technical trade-offs, and architecture choices. Get instant feedback on your answers.
                </p>
              </div>

              {/* Chat Log */}
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl min-h-[220px] max-h-[320px] overflow-y-auto space-y-3">
                {chatHistory.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.sender === 'ai' && (
                      <div className="w-7 h-7 rounded-xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center shrink-0">
                        <Bot className="w-4 h-4 text-indigo-300" />
                      </div>
                    )}
                    
                    <div className={`p-3 rounded-2xl text-xs max-w-[85%] leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-indigo-600 text-white rounded-br-none'
                        : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none whitespace-pre-wrap'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}

                {isAnswering && (
                  <div className="flex items-center gap-2 text-xs text-slate-400 italic">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-indigo-400" />
                    <span>{activeGroqApiKey ? 'Groq Llama-3.3 70B is evaluating your response...' : 'AI Assistant is evaluating your answer...'}</span>
                  </div>
                )}
              </div>

              {/* Sample Grill Prompts */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Select a common project interview question to practice:
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Why did you choose FastAPI over Express for this project?",
                    "How would you handle 100,000 concurrent websocket connections?",
                    "What was the biggest technical bottleneck during development?",
                    "How did you test model accuracy and handle API edge cases?"
                  ].map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSelectedQuestionIdx(idx);
                        setUserAnswer(q);
                      }}
                      className="px-3 py-1.5 text-xs bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-indigo-500/40 text-indigo-300 rounded-xl transition-all text-left"
                    >
                      ❓ {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Form */}
              <form onSubmit={handleSendUserAnswer} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type your explanation or answer here..."
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  className="flex-1 p-3 bg-slate-950 border border-slate-700/80 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  disabled={!userAnswer.trim() || isAnswering}
                  className="px-4 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 shrink-0 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit</span>
                </button>
              </form>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
