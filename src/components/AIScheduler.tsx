import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Calendar, ShieldAlert, Sparkles, AlertOctagon, HelpCircle, 
  Trash2, CheckCircle, ChevronDown, ChevronUp, RefreshCw, Zap, Clock, Brain, UserMinus
} from 'lucide-react';
import { Task, Priority, TaskStatus, SubTask } from '../types';

interface AISchedulerProps {
  tasks: Task[];
  onAddTask: (task: Task) => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  isParsing: boolean;
  onTriggerAIRecovery: (atRiskTasks: Task[]) => Promise<void>;
  recoverySchedule: {
    recoverySchedule: string;
    compressedTimeline: Array<{ time: string; taskTitle: string; energyNeeded: string }>;
    focusBlocksCount: number;
    motivationalQuote: string;
  } | null;
  onQuickParse: (query: string) => Promise<void>;
}

export default function AIScheduler({
  tasks,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  isParsing,
  onTriggerAIRecovery,
  recoverySchedule,
  onQuickParse
}: AISchedulerProps) {
  const [activeSubView, setActiveSubView] = useState<'manager' | 'planner' | 'emergency' | 'recovery'>('manager');
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);
  
  // Custom manual task input state
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [deadline, setDeadline] = useState('2026-06-30');
  const [manualPriority, setManualPriority] = useState<Priority>('medium');
  const [naturalQuery, setNaturalQuery] = useState('');

  // Daily Schedule Blocks
  const dailyBlocks = [
    { id: '1', time: '08:30 AM', type: 'routine', label: 'Morning Ritual & Warm-up (Water, Light Yoga)', duration: '30m' },
    { id: '2', time: '09:00 AM', type: 'deep', label: 'Deep Work Session #1 - Core Complex Tasks', duration: '120m' },
    { id: '3', time: '11:00 AM', type: 'break', label: 'AI Structured Mind Decompression Break', duration: '20m' },
    { id: '4', time: '11:20 AM', type: 'secondary', label: 'Urgent Correspondence & Administrative Clearance', duration: '40m' },
    { id: '5', time: '12:00 PM', type: 'lunch', label: 'High-Protein Nourishment & Offline Rest', duration: '60m' },
    { id: '6', time: '01:00 PM', type: 'deep', label: 'Deep Work Session #2 - System Review & Creative Outlining', duration: '90m' },
    { id: '7', time: '02:30 PM', type: 'break', label: 'Hydration & Breathing Retraining (Box Breathing)', duration: '15m' },
    { id: '8', time: '02:45 PM', type: 'buffer', label: 'AI Adaptive Buffer: Catch-up Session or Rescheduling', duration: '75m' },
    { id: '9', time: '04:00 PM', type: 'coaching', label: 'Productivity Review & Next-Day Preparation Alignment', duration: '30m' },
    { id: '10', time: '10:00 PM', type: 'routine', label: 'Digital Sunset & Melatonin Stabilization Phase', duration: '—' },
  ];

  // Helper: toggle task subtask checklist
  const handleToggleSubtask = (taskId: string, subtaskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    const updatedSubtasks = task.subtasks.map(sub => 
      sub.id === subtaskId ? { ...sub, completed: !sub.completed } : sub
    );
    onUpdateTask({ ...task, subtasks: updatedSubtasks });
  };

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    // Build immediate smart prioritized parameters
    const mockEnriched: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      description: desc,
      deadline,
      priority: manualPriority,
      status: 'todo',
      subtasks: [
        { id: '1', title: 'Phase 1: Initial Research & Setup', completed: false },
        { id: '2', title: 'Phase 2: Core implementation build', completed: false },
        { id: '3', title: 'Phase 3: Refactoring & Submission verification', completed: false }
      ],
      estimatedDuration: manualPriority === 'high' ? 4 : manualPriority === 'critical' ? 6 : 2,
      difficulty: manualPriority === 'high' || manualPriority === 'critical' ? 'hard' : 'medium',
      urgencyScore: manualPriority === 'critical' ? 95 : manualPriority === 'high' ? 75 : 50,
      importanceScore: manualPriority === 'high' || manualPriority === 'critical' ? 85 : 55,
      riskScore: manualPriority === 'critical' ? 80 : 35,
      priorityScore: manualPriority === 'critical' ? 90 : manualPriority === 'high' ? 70 : 45,
      energyRequirement: manualPriority === 'high' || manualPriority === 'critical' ? 'high' : 'medium',
      bestTimeToWork: '10:00 AM - 12:00 PM',
      recommendedSchedule: 'Schedule immediately inside morning deep work cycles.',
      requiredSkills: ['Action Planning', 'Prototyping'],
      attachments: [],
      teamMembers: [' vk.dubey2607@gmail.com (You) '],
      comments: []
    };

    onAddTask(mockEnriched);
    setIsAddingTask(false);
    setTitle('');
    setDesc('');
  };

  const handleNaturalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!naturalQuery.trim()) return;
    await onQuickParse(naturalQuery);
    setNaturalQuery('');
    setIsAddingTask(false);
  };

  // Derivative: Filter tasks due today
  const tasksDueToday = tasks.filter(t => {
    if (t.status === 'completed') return false;
    if (!t.deadline) return false;
    const today = new Date('2026-06-29'); // Local current date limit
    const deadlineDate = new Date(t.deadline);
    return deadlineDate.getDate() === today.getDate() && deadlineDate.getMonth() === today.getMonth();
  });

  const triggerRecovery = () => {
    const atRisk = tasks.filter(t => t.status === 'at_risk' || t.riskScore > 50);
    onTriggerAIRecovery(atRisk);
    setActiveSubView('recovery');
  };

  return (
    <div className="space-y-6">
      {/* View Header with Mode Selectors */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 rounded-xl glass-panel">
        <div className="flex items-center gap-2">
          <Brain className="text-amber-400" size={22} />
          <div>
            <h2 className="font-display font-bold text-lg text-white">AI Priority & Scheduling Engine</h2>
            <p className="text-xs text-gray-400">Autonomous timeline mapping and risk recovery</p>
          </div>
        </div>

        {/* Horizontal Navigation */}
        <div className="flex gap-1.5 overflow-x-auto">
          <button 
            onClick={() => setActiveSubView('manager')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
              activeSubView === 'manager' ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-300 hover:bg-white/10'
            }`}
          >
            ACTIVE TASKS
          </button>
          <button 
            onClick={() => setActiveSubView('planner')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
              activeSubView === 'planner' ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-300 hover:bg-white/10'
            }`}
          >
            DAILY AGENDA
          </button>
          <button 
            onClick={() => setActiveSubView('emergency')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer relative ${
              activeSubView === 'emergency' ? 'bg-red-500 text-white' : 'bg-white/5 text-gray-300 hover:bg-white/10'
            }`}
          >
            DUE TODAY {tasksDueToday.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white w-4 h-4 rounded-full text-[9px] flex items-center justify-center font-bold">
                {tasksDueToday.length}
              </span>
            )}
          </button>
          <button 
            onClick={() => setActiveSubView('recovery')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
              activeSubView === 'recovery' ? 'bg-indigo-600 text-white' : 'bg-white/5 text-gray-300 hover:bg-white/10'
            }`}
          >
            RECOVERY MODE
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        
        {/* VIEW 1: ACTIVE TASKS MANAGER */}
        {activeSubView === 'manager' && (
          <motion.div 
            key="manager"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Intelligent Action Bar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex flex-wrap gap-2">
                <button 
                  onClick={() => setIsAddingTask(true)}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={14} /> Intake New Milestone
                </button>
                <button 
                  onClick={triggerRecovery}
                  className="px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold flex items-center gap-1.5 hover:bg-indigo-500/20 cursor-pointer"
                >
                  <ShieldAlert size={14} /> Dynamic Recovery Protocol
                </button>
              </div>

              <div className="text-xs text-gray-400 font-mono flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg">
                <Sparkles size={12} className="text-amber-400" /> Auto-reordering: ON (Risk Priority Sorted)
              </div>
            </div>

            {/* AI Task Intake Dialog */}
            <AnimatePresence>
              {isAddingTask && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-6 rounded-2xl glass-panel space-y-6 border border-white/10"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <h3 className="font-display font-bold text-md text-white flex items-center gap-2">
                      <Sparkles size={16} className="text-amber-400" /> Advanced Scheduling Dialog
                    </h3>
                    <button 
                      type="button" 
                      onClick={() => setIsAddingTask(false)}
                      className="text-gray-400 hover:text-white text-xs"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Mode A: Gemini Natural processing */}
                    <form onSubmit={handleNaturalSubmit} className="space-y-4 border-r border-white/5 pr-0 md:pr-6">
                      <div className="space-y-1">
                        <label className="text-xs font-mono text-amber-300">Option 1: Ask Gemini AI (Recommended)</label>
                        <p className="text-[10px] text-gray-400">Pasted syllabus, voice scripts, or deadline schedules automatically processed into refined subtasks, skills, and energy blocks.</p>
                      </div>
                      <textarea 
                        value={naturalQuery}
                        onChange={(e) => setNaturalQuery(e.target.value)}
                        placeholder="e.g. 'Draft system layout for engineering project, deadline thursday, need to verify API models, write schemas, high workload'"
                        className="w-full h-24 p-3 rounded-xl bg-black/30 border border-white/10 focus:border-amber-400 focus:outline-none text-xs text-white placeholder-gray-500"
                        disabled={isParsing}
                      />
                      <button 
                        type="submit" 
                        disabled={isParsing || !naturalQuery.trim()}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-black text-xs font-bold transition-all disabled:opacity-40 cursor-pointer"
                      >
                        {isParsing ? "Decompressing via Gemini..." : "Generate AI Optimized Tasks"}
                      </button>
                    </form>

                    {/* Mode B: Manual Standard Forms */}
                    <form onSubmit={handleManualAdd} className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-xs font-mono text-amber-300">Option 2: Direct Entry</label>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="col-span-2">
                          <input 
                            type="text" 
                            placeholder="Milestone Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg bg-black/30 border border-white/10 text-xs text-white focus:outline-none focus:border-amber-400"
                          />
                        </div>
                        <div className="col-span-2">
                          <textarea 
                            placeholder="Contextual description..."
                            value={desc}
                            onChange={(e) => setDesc(e.target.value)}
                            className="w-full h-12 px-3 py-2 rounded-lg bg-black/30 border border-white/10 text-xs text-white focus:outline-none focus:border-amber-400"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-gray-400 font-mono block mb-1">Target Date</label>
                          <input 
                            type="date"
                            value={deadline}
                            onChange={(e) => setDeadline(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-black/30 border border-white/10 text-xs text-white focus:outline-none focus:border-amber-400"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-gray-400 font-mono block mb-1">Criticality</label>
                          <select 
                            value={manualPriority}
                            onChange={(e) => setManualPriority(e.target.value as Priority)}
                            className="w-full px-3 py-2 rounded-lg bg-black/30 border border-white/10 text-xs text-white focus:outline-none focus:border-amber-400"
                          >
                            <option value="low">Low Priority</option>
                            <option value="medium">Medium Priority</option>
                            <option value="high">High Priority</option>
                            <option value="critical">Critical Level</option>
                          </select>
                        </div>
                      </div>
                      <button 
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white text-xs font-bold transition-all cursor-pointer"
                      >
                        Quick Add Immediate Task
                      </button>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Task Interactive list */}
            <div className="space-y-4">
              {tasks.length === 0 ? (
                <div className="p-12 text-center rounded-2xl glass-panel">
                  <AlertOctagon className="mx-auto text-gray-500 mb-2" size={32} />
                  <p className="text-sm font-semibold text-gray-300">No active tasks mapped.</p>
                  <p className="text-xs text-gray-500 mt-1">Submit your goals above to start our autonomous priority scheduling.</p>
                </div>
              ) : (
                tasks.map((task) => {
                  const isExpanded = expandedTaskId === task.id;
                  
                  // Priority indicator color
                  let priBadgeColor = "text-emerald-400 bg-emerald-500/10";
                  if (task.priority === 'medium') priBadgeColor = "text-amber-300 bg-amber-500/10";
                  if (task.priority === 'high') priBadgeColor = "text-orange-400 bg-orange-500/10";
                  if (task.priority === 'critical') priBadgeColor = "text-rose-400 bg-rose-500/10 animate-pulse";

                  // Dynamic Risk Level calculations
                  let riskBadgeColor = "text-emerald-400";
                  if (task.riskScore > 30) riskBadgeColor = "text-amber-400";
                  if (task.riskScore > 60) riskBadgeColor = "text-rose-400";

                  return (
                    <motion.div 
                      key={task.id} 
                      className={`rounded-2xl glass-panel border transition-all overflow-hidden ${
                        task.status === 'completed' ? 'opacity-65 bg-zinc-900/30' : 'hover:border-white/15'
                      } ${task.status === 'at_risk' ? 'border-red-500/40 shadow-lg shadow-red-500/5' : 'border-white/10'}`}
                    >
                      {/* Main Task Card Title Block */}
                      <div className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div className="flex items-start gap-3 flex-1">
                          <button 
                            type="button"
                            onClick={() => {
                              const nextStatus: TaskStatus = task.status === 'completed' ? 'todo' : 'completed';
                              onUpdateTask({ ...task, status: nextStatus, riskScore: nextStatus === 'completed' ? 0 : 45 });
                            }}
                            className={`p-1 rounded-lg border flex items-center justify-center mt-1 transition-all cursor-pointer ${
                              task.status === 'completed' ? 'bg-amber-400 border-amber-400 text-black' : 'border-gray-500 text-transparent hover:border-amber-400'
                            }`}
                          >
                            <CheckCircle size={14} />
                          </button>

                          <div className="space-y-1">
                            <h4 className={`text-sm font-bold text-white tracking-tight ${task.status === 'completed' ? 'line-through text-gray-500' : ''}`}>
                              {task.title}
                            </h4>
                            <p className="text-xs text-gray-400 max-w-xl">
                              {task.description || "No detail outline provided. Click Expand to prompt AI detail breakdowns."}
                            </p>
                            <div className="flex flex-wrap items-center gap-2 mt-2">
                              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md uppercase ${priBadgeColor}`}>
                                {task.priority}
                              </span>
                              <span className="text-[10px] font-mono text-gray-400 flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded-md">
                                <Clock size={10} /> {task.estimatedDuration || 2} Hrs
                              </span>
                              {task.deadline && (
                                <span className="text-[10px] font-mono text-gray-400 flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded-md">
                                  <Calendar size={10} /> Due {new Date(task.deadline).toLocaleDateString()}
                                </span>
                              )}
                              {task.bestTimeToWork && (
                                <span className="text-[10px] font-mono text-amber-300 bg-amber-500/5 px-2 py-0.5 rounded-md">
                                  Best Work Window: {task.bestTimeToWork}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Right: AI Risk metrics & Expand trigger */}
                        <div className="flex items-center gap-4 self-end md:self-auto">
                          <div className="text-right">
                            <div className="text-[10px] font-mono text-gray-400">AI MISS RISK</div>
                            <div className={`text-md font-bold font-display ${riskBadgeColor}`}>
                              {task.riskScore}%
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button 
                              onClick={() => setExpandedTaskId(isExpanded ? null : task.id)}
                              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
                              title="Toggle Subtasks & Analytics"
                            >
                              {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </button>
                            <button 
                              onClick={() => onDeleteTask(task.id)}
                              className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-colors cursor-pointer"
                              title="Delete Milestone"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Expandable Subtasks, Priority Engine details, Recovery Recommendations */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div 
                            initial={{ height: 0 }}
                            animate={{ height: 'auto' }}
                            exit={{ height: 0 }}
                            className="bg-black/25 border-t border-white/5 p-5 space-y-5"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              {/* Subtasks checklists */}
                              <div className="md:col-span-1 space-y-2">
                                <span className="text-[10px] font-mono font-bold tracking-widest text-amber-400 block uppercase">Procedural Steps</span>
                                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                                  {task.subtasks.map((sub) => (
                                    <div key={sub.id} className="flex items-center gap-2">
                                      <input 
                                        type="checkbox"
                                        checked={sub.completed}
                                        onChange={() => handleToggleSubtask(task.id, sub.id)}
                                        className="rounded border-gray-600 bg-black text-amber-400 focus:ring-0"
                                      />
                                      <span className={`text-xs ${sub.completed ? 'line-through text-gray-500' : 'text-gray-300'}`}>
                                        {sub.title}
                                      </span>
                                    </div>
                                  ))}
                                  {task.subtasks.length === 0 && (
                                    <p className="text-xs text-gray-500 italic">No procedural milestones. Add some in edit state.</p>
                                  )}
                                </div>
                              </div>

                              {/* AI Priority breakdown score details */}
                              <div className="space-y-3">
                                <span className="text-[10px] font-mono font-bold tracking-widest text-amber-400 block uppercase">AI Priority Breakdown</span>
                                <div className="space-y-2">
                                  <div>
                                    <div className="flex justify-between text-xs font-mono mb-1">
                                      <span className="text-gray-400">Urgency Score</span>
                                      <span className="text-white font-bold">{task.urgencyScore}%</span>
                                    </div>
                                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                      <div className="bg-orange-500 h-full" style={{ width: `${task.urgencyScore}%` }} />
                                    </div>
                                  </div>

                                  <div>
                                    <div className="flex justify-between text-xs font-mono mb-1">
                                      <span className="text-gray-400">Importance Score</span>
                                      <span className="text-white font-bold">{task.importanceScore}%</span>
                                    </div>
                                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                      <div className="bg-indigo-500 h-full" style={{ width: `${task.importanceScore}%` }} />
                                    </div>
                                  </div>

                                  <div>
                                    <div className="flex justify-between text-xs font-mono mb-1">
                                      <span className="text-gray-400">Skill alignment:</span>
                                    </div>
                                    <div className="flex flex-wrap gap-1">
                                      {(task.requiredSkills || ["Focus", "Strategy"]).map((skill, sIdx) => (
                                        <span key={sIdx} className="text-[9px] font-mono bg-white/5 px-2 py-0.5 rounded text-amber-300 border border-white/5">{skill}</span>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Risk Reason & recovery recommendations */}
                              <div className="space-y-2 text-xs">
                                <span className="text-[10px] font-mono font-bold tracking-widest text-rose-400 block uppercase">Deadline Risk Analysis</span>
                                <div className="p-3 rounded-xl bg-rose-500/5 border border-rose-500/10 space-y-2">
                                  <p className="text-gray-300 leading-relaxed font-sans text-[11px]">
                                    <span className="font-bold text-rose-400">Reason:</span> {task.riskReason || "Dynamic factors evaluate high cognitive load or compressed timeline limits."}
                                  </p>
                                  <p className="text-gray-300 leading-relaxed font-sans text-[11px]">
                                    <span className="font-bold text-amber-400">AI Recovery Rule:</span> {task.recoveryPlan || "Tackle inside morning slots immediately with website blocker activated."}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })
              )}
            </div>
          </motion.div>
        )}

        {/* VIEW 2: AI DAILY PLANNER HOUR agenda */}
        {activeSubView === 'planner' && (
          <motion.div 
            key="planner"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="p-5 rounded-2xl glass-panel relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-md text-amber-300">Intelligent Circadian Planner</h3>
                <p className="text-xs text-gray-400 mt-1">Autonomous daily schedule aligned with focus energy levels.</p>
              </div>
              <button 
                onClick={() => {}} 
                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw size={12} /> Regenerate Daily Agenda
              </button>
            </div>

            {/* Vertical itinerary logs */}
            <div className="relative pl-6 space-y-4 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
              {dailyBlocks.map((block) => {
                let badgeStyle = "border-gray-500/20 bg-gray-500/10 text-gray-400";
                if (block.type === 'deep') badgeStyle = "border-indigo-500/20 bg-indigo-500/10 text-indigo-400";
                if (block.type === 'break') badgeStyle = "border-emerald-500/20 bg-emerald-500/10 text-emerald-400";
                if (block.type === 'buffer') badgeStyle = "border-amber-500/20 bg-amber-500/10 text-amber-300";
                if (block.type === 'coaching') badgeStyle = "border-rose-500/20 bg-rose-500/10 text-rose-400";

                return (
                  <div key={block.id} className="relative group">
                    {/* Circle dot marker */}
                    <div className="absolute -left-[20px] top-1.5 w-3.5 h-3.5 rounded-full bg-black border-2 border-amber-400 group-hover:scale-125 transition-transform" />
                    
                    <div className="p-4 rounded-xl glass-panel border border-white/5 hover:border-white/10 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 pl-6">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        <span className="font-mono text-xs font-bold text-amber-300">{block.time}</span>
                        <span className={`px-2 py-0.5 rounded border text-[10px] font-mono ${badgeStyle}`}>
                          {block.type.toUpperCase()}
                        </span>
                        <p className="text-xs text-gray-200 font-medium">{block.label}</p>
                      </div>
                      <span className="text-xs font-mono text-gray-500 shrink-0">{block.duration}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* VIEW 3: EMERGENCY MODE - DUE TODAY */}
        {activeSubView === 'emergency' && (
          <motion.div 
            key="emergency"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-6 rounded-2xl border-2 border-rose-500/40 bg-rose-500/5 pulse-emergency space-y-6"
          >
            <div className="flex items-center gap-3 text-rose-500">
              <AlertOctagon size={28} className="animate-bounce" />
              <div>
                <h3 className="font-display font-bold text-lg">RED-ALERT: EMERGENCY MODE ACTIVE</h3>
                <p className="text-xs text-rose-400">Critical constraints flagged. Zero external activity advised.</p>
              </div>
            </div>

            {tasksDueToday.length === 0 ? (
              <div className="p-6 text-center text-gray-400 text-xs">
                Excellent work. No pending tasks are marked due today. You are ahead of schedule.
              </div>
            ) : (
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-rose-400 tracking-wider block">MINUTE-BY-MINUTE TACTICAL CRASH PLAN:</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tasksDueToday.map((task, index) => {
                    const startMin = 9 * 60 + index * 60; // 9:00, 10:00, etc.
                    const formatHour = (mins: number) => {
                      const h = Math.floor(mins / 60);
                      const m = mins % 60;
                      return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')} AM`;
                    };

                    return (
                      <div key={task.id} className="p-4 rounded-xl bg-black/40 border border-rose-500/20 space-y-2">
                        <div className="flex justify-between items-center border-b border-rose-500/10 pb-1">
                          <span className="text-xs font-mono text-amber-400">{formatHour(startMin)} - {formatHour(startMin + 50)}</span>
                          <span className="text-[10px] font-mono text-rose-400 font-bold uppercase">FOCUS TASK {index + 1}</span>
                        </div>
                        <h4 className="text-xs font-bold text-white">{task.title}</h4>
                        <p className="text-[11px] text-gray-400">{task.description}</p>
                        <div className="bg-rose-500/10 p-2 rounded text-[10px] text-rose-300 leading-tight">
                          <span className="font-bold">Urgent Directive:</span> Do not read emails or take secondary calls during this block.
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* VIEW 4: AI RECOVERY HUB */}
        {activeSubView === 'recovery' && (
          <motion.div 
            key="recovery"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="p-5 rounded-2xl glass-panel flex flex-col md:flex-row md:items-center justify-between gap-4 border border-indigo-500/20">
              <div>
                <h3 className="font-display font-bold text-md text-indigo-400">Dynamic Schedule Recovery Shield</h3>
                <p className="text-xs text-gray-400 mt-1">If tasks slip, Gemini generates tight micro-interval sprint lanes.</p>
              </div>
              <button 
                onClick={() => {
                  const atRisk = tasks.filter(t => t.status === 'at_risk' || t.riskScore > 50);
                  onTriggerAIRecovery(atRisk);
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw size={12} /> Re-Calculate Recovery Path
              </button>
            </div>

            {recoverySchedule ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Visual Blocks & metrics */}
                <div className="p-5 rounded-2xl bg-indigo-500/5 border border-indigo-500/15 space-y-4">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 uppercase block">Required Focus Units</span>
                  <div className="text-center py-6">
                    <span className="text-5xl font-bold text-white font-display">{recoverySchedule.focusBlocksCount}</span>
                    <p className="text-xs text-gray-400 mt-2">Pomodoro blocks (25m sprints)</p>
                  </div>
                  <div className="p-3 bg-black/40 rounded-xl">
                    <span className="text-[9px] font-mono text-gray-500 block uppercase">Strategic Insight:</span>
                    <p className="text-xs text-indigo-300 italic mt-1 font-serif">"{recoverySchedule.motivationalQuote}"</p>
                  </div>
                </div>

                {/* Timeline map */}
                <div className="md:col-span-2 p-5 rounded-2xl glass-panel space-y-4">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 uppercase block">Compressed Sprint Timetable</span>
                  
                  <div className="space-y-3">
                    {recoverySchedule.compressedTimeline.map((item, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">{idx + 1}</span>
                          <div>
                            <h4 className="text-xs font-bold text-white">{item.taskTitle}</h4>
                            <span className="text-[10px] font-mono text-gray-400">{item.time}</span>
                          </div>
                        </div>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                          item.energyNeeded === 'high' ? 'bg-red-500/10 text-red-400' : 'bg-emerald-500/10 text-emerald-400'
                        }`}>
                          {item.energyNeeded.toUpperCase()} ENERGY
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white/5 p-4 rounded-xl text-xs space-y-1">
                    <span className="font-semibold text-gray-300">Generated Strategy:</span>
                    <p className="text-gray-400 leading-relaxed">{recoverySchedule.recoverySchedule}</p>
                  </div>
                </div>

              </div>
            ) : (
              <div className="p-8 text-center rounded-2xl glass-panel">
                <AlertOctagon className="mx-auto text-indigo-400 mb-2" size={24} />
                <p className="text-xs text-gray-400">Click the Re-Calculate button to formulate a recovery plan for any high-risk milestones.</p>
              </div>
            )}
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
