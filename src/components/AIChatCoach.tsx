import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, MessageSquare, Mic, Volume2, Calendar, FileText, Send, 
  RefreshCw, ClipboardCheck, ArrowRight, User, Compass, HelpCircle, Mail
} from 'lucide-react';
import { Task, Goal, Habit, CoachMessage, AIReview } from '../types';

interface AIChatCoachProps {
  tasks: Task[];
  goals: Goal[];
  habits: Habit[];
  onAddTask: (title: string, desc?: string) => void;
  isParsing: boolean;
}

export default function AIChatCoach({
  tasks,
  goals,
  habits,
  onAddTask,
  isParsing
}: AIChatCoachProps) {
  const [activeCoachTab, setActiveCoachTab] = useState<'chat' | 'voice' | 'weekly' | 'email'>('chat');
  
  // Chat State
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<CoachMessage[]>([
    {
      id: '1',
      sender: 'coach',
      text: "Greetings, pilot! I am your AI Productivity Mentor. I've analyzed your active workloads and deadlines. What tactical strategy can we formulate today?",
      timestamp: '10:24 AM'
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Voice Simulation State
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [voiceReply, setVoiceReply] = useState('');

  // Weekly Review State
  const [weeklyReview, setWeeklyReview] = useState<AIReview | null>(null);
  const [isGeneratingReview, setIsGeneratingReview] = useState(false);

  // Email Generator State
  const [emailScenario, setEmailScenario] = useState('extension');
  const [emailTaskTitle, setEmailTaskTitle] = useState('Biology Research Draft');
  const [emailRecipient, setEmailRecipient] = useState('Professor Henderson');
  const [emailDetails, setEmailDetails] = useState('Required library archives were inaccessible yesterday.');
  const [generatedEmail, setGeneratedEmail] = useState<{ subject: string; body: string } | null>(null);
  const [isGeneratingEmail, setIsGeneratingEmail] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  // Quick suggestions for chat
  const quickChatPrompts = [
    "Am I behind schedule on active deadlines?",
    "Create a study plan for my biology finals",
    "How can I restructure my day after losing focus?"
  ];

  // Speech Synthesis helper
  const speakVerbalReply = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text.slice(0, 160)); // Slice to avoid overly long sound bytes
      utterance.rate = 1.0;
      utterance.pitch = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Submit chat message to Express API
  const handleSendChat = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: CoachMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsChatLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          currentTasks: tasks,
          currentGoals: goals,
          userRole: 'student'
        })
      });

      const data = await response.json();
      const coachMsg: CoachMessage = {
        id: Math.random().toString(),
        sender: 'coach',
        text: data.text || "I've processed your data but could not build a response.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, coachMsg]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Simulated Voice Command triggers
  const triggerVoiceCommandSim = (command: string) => {
    setIsListening(true);
    setVoiceTranscript(command);
    
    setTimeout(() => {
      setIsListening(false);
      let reply = "";
      
      if (command.includes("Add task")) {
        const title = command.replace("Add task", "").trim();
        onAddTask(title, "Enriched task submitted autonomously by Voice Command.");
        reply = `Task pilot confirmation. Added task "${title}" and enriched milestones via Gemini API.`;
      } else if (command.includes("Start Pomodoro")) {
        reply = "Initiating Pomodoro Deep Focus mode. website blocker activated. 25 minutes remaining.";
      } else {
        reply = "Schedule review established. You have 3 urgent items due this week. Morning work sessions advised.";
      }

      setVoiceReply(reply);
      speakVerbalReply(reply);
    }, 1500);
  };

  // Generate Weekly Review via API
  const handleGenerateReview = async () => {
    setIsGeneratingReview(true);
    try {
      const completed = tasks.filter(t => t.status === 'completed');
      const missed = tasks.filter(t => t.status === 'at_risk');
      
      const response = await fetch('/api/ai/weekly-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          completedTasks: completed,
          missedTasks: missed,
          activeHabits: habits,
          userRole: 'student'
        })
      });

      const data = await response.json();
      setWeeklyReview(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingReview(false);
    }
  };

  // Generate Apology/Extension Email via API
  const handleGenerateEmail = async () => {
    setIsGeneratingEmail(true);
    setEmailCopied(false);
    try {
      const response = await fetch('/api/ai/generate-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenario: emailScenario,
          taskTitle: emailTaskTitle,
          recipient: emailRecipient,
          details: emailDetails
        })
      });

      const data = await response.json();
      setGeneratedEmail(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingEmail(false);
    }
  };

  const handleCopyEmail = () => {
    if (!generatedEmail) return;
    navigator.clipboard.writeText(`Subject: ${generatedEmail.subject}\n\n${generatedEmail.body}`);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Tab select bar */}
      <div className="p-4 rounded-xl glass-panel flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-display font-bold text-lg text-white">AI Assistant & Coaching Hub</h2>
          <p className="text-xs text-gray-400">Direct neural synchronization with your productivity companion</p>
        </div>

        <div className="flex flex-wrap gap-1">
          <button 
            onClick={() => setActiveCoachTab('chat')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono uppercase transition-all cursor-pointer ${
              activeCoachTab === 'chat' ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            AI CHAT COACH
          </button>
          <button 
            onClick={() => setActiveCoachTab('voice')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono uppercase transition-all cursor-pointer ${
              activeCoachTab === 'voice' ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            VOICE CONSOLE
          </button>
          <button 
            onClick={() => setActiveCoachTab('weekly')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono uppercase transition-all cursor-pointer ${
              activeCoachTab === 'weekly' ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            WEEKLY REVIEW
          </button>
          <button 
            onClick={() => setActiveCoachTab('email')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono uppercase transition-all cursor-pointer ${
              activeCoachTab === 'email' ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            EMAIL GENERATOR
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        
        {/* TAB 1: AI CHAT COACH */}
        {activeCoachTab === 'chat' && (
          <motion.div 
            key="chat"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Main Chat frame */}
            <div className="lg:col-span-2 p-5 rounded-2xl glass-panel border border-white/10 flex flex-col justify-between min-h-[480px]">
              {/* Message Feed */}
              <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2 pb-4">
                {messages.map((m) => (
                  <div key={m.id} className={`flex items-start gap-3 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`p-2 rounded-xl border shrink-0 ${
                      m.sender === 'user' ? 'bg-amber-400/10 border-amber-400/20 text-amber-300' : 'bg-zinc-800 border-white/10 text-gray-400'
                    }`}>
                      <User size={16} />
                    </div>
                    
                    <div className={`p-4 rounded-2xl text-xs leading-relaxed max-w-md ${
                      m.sender === 'user' ? 'bg-amber-400 text-black font-medium' : 'bg-white/5 border border-white/5 text-gray-200'
                    }`}>
                      {m.text.split('\n').map((line, idx) => (
                        <p key={idx} className={idx > 0 ? "mt-1.5" : ""}>{line}</p>
                      ))}
                    </div>
                  </div>
                ))}

                {isChatLoading && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-zinc-800 border border-white/10 text-gray-400 shrink-0">
                      <Sparkles size={16} className="animate-spin text-amber-400" />
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-xs text-gray-400">
                      Formulating strategic insight via Gemini...
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input form */}
              <div className="border-t border-white/5 pt-4">
                <form onSubmit={(e) => { e.preventDefault(); handleSendChat(chatInput); }} className="flex gap-2">
                  <input 
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask TaskPilot Coach anything..."
                    className="flex-1 px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-amber-400 text-xs focus:outline-none text-white"
                  />
                  <button 
                    type="submit"
                    disabled={isChatLoading || !chatInput.trim()}
                    className="p-3 rounded-xl bg-amber-400 text-black hover:opacity-90 transition-all cursor-pointer disabled:opacity-40"
                  >
                    <Send size={14} />
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar prompt triggers */}
            <div className="space-y-4">
              <div className="p-5 rounded-2xl glass-panel space-y-3">
                <h3 className="font-display font-bold text-xs text-white flex items-center gap-1">
                  <Compass size={14} className="text-amber-400" /> Suggested Strategic Prompts
                </h3>
                <p className="text-xs text-gray-400">Select any prompt below to compile an instantaneous tactical roadmap:</p>
                
                <div className="space-y-2">
                  {quickChatPrompts.map((prompt, idx) => (
                    <button 
                      key={idx}
                      onClick={() => handleSendChat(prompt)}
                      className="w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-gray-300 transition-all border border-transparent hover:border-white/10 flex items-center justify-between gap-2"
                    >
                      <span>{prompt}</span>
                      <ArrowRight size={12} className="shrink-0 text-gray-500" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: VOICE CONSOLE SIMULATION */}
        {activeCoachTab === 'voice' && (
          <motion.div 
            key="voice"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="p-6 rounded-2xl glass-panel flex flex-col items-center justify-center min-h-[400px] text-center space-y-6"
          >
            <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase">Voice Integration Terminal</span>
            
            {/* Animated mic element */}
            <div className="relative flex items-center justify-center">
              <AnimatePresence>
                {isListening && (
                  <motion.div 
                    initial={{ scale: 1, opacity: 0.3 }}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
                    exit={{ scale: 1, opacity: 0.3 }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="absolute w-28 h-28 bg-amber-400/20 rounded-full"
                  />
                )}
              </AnimatePresence>

              <button 
                onClick={() => triggerVoiceCommandSim("Ask Coach today's progress checklist")}
                className={`w-20 h-20 rounded-full flex items-center justify-center z-10 transition-all cursor-pointer ${
                  isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-amber-400 text-black shadow-lg shadow-amber-400/25'
                }`}
                title="Trigger simulated voice listener"
              >
                <Mic size={32} />
              </button>
            </div>

            <div className="space-y-1">
              <h3 className="font-display font-bold text-md text-white">Click any verbal command preset to simulate voice controls:</h3>
              <p className="text-xs text-gray-400">Speaker will synthesize feedback verbally via your device sound channels.</p>
            </div>

            {/* Presets */}
            <div className="flex flex-wrap justify-center gap-2 max-w-xl">
              <button 
                onClick={() => triggerVoiceCommandSim("Add task Submit Math Outline Draft")}
                className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-gray-300 font-mono transition-all"
              >
                🎙️ "Add task Submit Math Outline Draft"
              </button>
              <button 
                onClick={() => triggerVoiceCommandSim("Start Pomodoro Focus Room")}
                className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-gray-300 font-mono transition-all"
              >
                🎙️ "Start Pomodoro Focus Room"
              </button>
              <button 
                onClick={() => triggerVoiceCommandSim("Analyze my week deadlines")}
                className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-gray-300 font-mono transition-all"
              >
                🎙️ "Analyze my week deadlines"
              </button>
            </div>

            {/* Display feedback */}
            {(voiceTranscript || voiceReply) && (
              <div className="w-full max-w-md p-4 rounded-xl bg-black/40 border border-white/5 space-y-3 text-left">
                {voiceTranscript && (
                  <div>
                    <span className="text-[9px] font-mono text-gray-500 block uppercase">User transcript:</span>
                    <p className="text-xs text-amber-300 italic">"{voiceTranscript}"</p>
                  </div>
                )}
                {voiceReply && (
                  <div className="border-t border-white/5 pt-2 flex items-start gap-2">
                    <Volume2 size={14} className="text-emerald-400 mt-0.5 shrink-0" />
                    <div>
                      <span className="text-[9px] font-mono text-gray-500 block uppercase">Coach synthesized reply:</span>
                      <p className="text-xs text-gray-200 leading-relaxed font-sans">{voiceReply}</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}

        {/* TAB 3: WEEKLY REVIEW */}
        {activeCoachTab === 'weekly' && (
          <motion.div 
            key="weekly"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="p-5 rounded-2xl glass-panel flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-md text-white">Dynamic Weekly Retrospective</h3>
                <p className="text-xs text-gray-400 mt-1">Reflect on accomplishments and roadblocks autonomously via Gemini.</p>
              </div>
              <button 
                onClick={handleGenerateReview}
                disabled={isGeneratingReview}
                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isGeneratingReview ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    Compiling retrospectives...
                  </>
                ) : (
                  <>
                    <RefreshCw size={12} /> Compile Weekly Review
                  </>
                )}
              </button>
            </div>

            {weeklyReview ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Achievements block */}
                <div className="p-5 rounded-2xl bg-amber-400/5 border border-amber-400/25 space-y-3">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-amber-400 uppercase block">Weekly Accomplishments</span>
                  <ul className="space-y-2 text-xs text-gray-300 list-disc pl-4 leading-relaxed">
                    {weeklyReview.achievements.map((item, idx) => <li key={idx}>{item}</li>)}
                  </ul>
                </div>

                {/* Failures or road blocks */}
                <div className="p-5 rounded-2xl bg-white/5 border border-transparent space-y-3">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-rose-400 uppercase block">Identified Roadblocks</span>
                  <ul className="space-y-2 text-xs text-gray-300 list-disc pl-4 leading-relaxed">
                    {weeklyReview.failures.map((item, idx) => <li key={idx}>{item}</li>)}
                  </ul>
                </div>

                {/* Suggestions and focus plan */}
                <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-emerald-400 uppercase block">Tactical focus Standard</span>
                    <div className="text-2xl font-bold font-display text-white mt-1">{weeklyReview.productivityScore}%</div>
                    <p className="text-[10px] text-gray-500 font-mono">Productivity stability score</p>
                  </div>

                  <div className="space-y-2 text-xs text-gray-300 leading-relaxed">
                    <span className="font-bold text-amber-400">Improvement Directives:</span>
                    <ul className="space-y-1.5 list-disc pl-4">
                      {weeklyReview.suggestions.slice(0, 2).map((item, idx) => <li key={idx}>{item}</li>)}
                    </ul>
                  </div>
                </div>

              </div>
            ) : (
              <div className="p-12 text-center rounded-2xl glass-panel">
                <FileText className="mx-auto text-gray-500 mb-2" size={32} />
                <p className="text-xs text-gray-400">Click the Compile button to prompt Gemini to aggregate your active logs.</p>
              </div>
            )}
          </motion.div>
        )}

        {/* TAB 4: PROFESSIONAL EMAIL GENERATOR */}
        {activeCoachTab === 'email' && (
          <motion.div 
            key="email"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Form parameters */}
            <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-4">
              <span className="text-[10px] font-mono font-bold tracking-widest text-amber-400 uppercase block">Email Parameters</span>
              
              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-[10px] font-mono text-gray-400 block mb-1">Scenario Type</label>
                  <select 
                    value={emailScenario}
                    onChange={(e) => setEmailScenario(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white"
                  >
                    <option value="extension">Request Deadline Extension</option>
                    <option value="apology">Missed Deadline Apology</option>
                    <option value="proposal">Propose Scheduling Proposal</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-mono text-gray-400 block mb-1">Task or Project Title</label>
                  <input 
                    type="text" 
                    value={emailTaskTitle}
                    onChange={(e) => setEmailTaskTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono text-gray-400 block mb-1">Recipient Name</label>
                  <input 
                    type="text" 
                    value={emailRecipient}
                    onChange={(e) => setEmailRecipient(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono text-gray-400 block mb-1">Roadblock details</label>
                  <textarea 
                    value={emailDetails}
                    onChange={(e) => setEmailDetails(e.target.value)}
                    className="w-full h-16 px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:outline-none"
                  />
                </div>

                <button 
                  onClick={handleGenerateEmail}
                  disabled={isGeneratingEmail}
                  className="w-full py-2.5 rounded-xl bg-amber-400 text-black font-bold text-xs hover:opacity-90 cursor-pointer disabled:opacity-40"
                >
                  {isGeneratingEmail ? "Composing via Gemini..." : "Compose Professional Draft"}
                </button>
              </div>
            </div>

            {/* Generated Output */}
            <div className="lg:col-span-2 p-5 rounded-2xl glass-panel border border-white/10 flex flex-col justify-between min-h-[400px]">
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-emerald-400 uppercase">Generated Professional Draft</span>
                  {generatedEmail && (
                    <button 
                      onClick={handleCopyEmail}
                      className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-gray-300 font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      {emailCopied ? <ClipboardCheck size={12} className="text-emerald-400" /> : <Mail size={12} />}
                      {emailCopied ? "Copied!" : "Copy to Clipboard"}
                    </button>
                  )}
                </div>

                {generatedEmail ? (
                  <div className="space-y-3 text-xs text-gray-200">
                    <div className="bg-black/35 p-3 rounded-lg border border-white/5">
                      <strong className="text-gray-400">Subject:</strong> {generatedEmail.subject}
                    </div>
                    <div className="bg-black/35 p-4 rounded-lg border border-white/5 whitespace-pre-wrap leading-relaxed font-sans select-text">
                      {generatedEmail.body}
                    </div>
                  </div>
                ) : (
                  <div className="p-12 text-center text-gray-500 text-xs">
                    Configure your constraints on the left and click "Compose" to generate a polished, highly professional template.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
