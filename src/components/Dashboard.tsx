import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, Award, Sparkles, Plus, Play, Calendar, AlertTriangle, 
  ChevronRight, Brain, Clock, CheckCircle2, TrendingUp, Zap, HelpCircle, FileText
} from 'lucide-react';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, AreaChart, Area, Cell
} from 'recharts';
import { Task, Goal, Habit, Achievement, UserSession } from '../types';

interface DashboardProps {
  tasks: Task[];
  goals: Goal[];
  habits: Habit[];
  achievements: Achievement[];
  session: UserSession;
  onAddTask: (title: string, desc?: string) => void;
  onQuickParse: (naturalQuery: string) => Promise<void>;
  onCompleteTask: (id: string) => void;
  onSelectTab: (tab: string) => void;
  isDark: boolean;
  isParsing: boolean;
}

export default function Dashboard({
  tasks,
  goals,
  habits,
  achievements,
  session,
  onAddTask,
  onQuickParse,
  onCompleteTask,
  onSelectTab,
  isDark,
  isParsing
}: DashboardProps) {
  const [quickInput, setQuickInput] = useState('');
  const [showQuickAddHelp, setShowQuickAddHelp] = useState(false);

  // Stats derivations
  const totalTasks = tasks.length;
  const completedTasksCount = tasks.filter(t => t.status === 'completed').length;
  const atRiskTasksCount = tasks.filter(t => t.status === 'at_risk').length;
  const pendingTasksCount = tasks.filter(t => t.status === 'todo' || t.status === 'in_progress').length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasksCount / totalTasks) * 100) : 0;
  
  // Calculate dynamic productivity score
  const habitCompletionCount = habits.reduce((acc, h) => acc + h.streak, 0);
  const productivityScore = (completedTasksCount === 0 && habitCompletionCount === 0)
    ? 0
    : Math.min(100, Math.round(
        (completionRate * 0.5) + (session.level * 5) + (habitCompletionCount * 2) + 20
      ));

  // Calculate dynamic streak based on habits
  const maxStreak = habits.length > 0 ? Math.max(...habits.map(h => h.streak)) : 0;

  // Time remaining estimate for upcoming deadlines
  const urgentTasks = tasks
    .filter(t => t.status !== 'completed' && t.deadline)
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 3);

  // Generate heatmap data (28 cells for past 4 weeks)
  const heatmapData = Array.from({ length: 28 }, (_, i) => {
    const value = (i % 5 === 0) ? 0 : (i % 7 === 1 || i % 7 === 4) ? 4 : (i % 3 === 0) ? 3 : 1;
    return { day: i, value };
  });

  // Recharts Chart Data: Weekly Progress
  const weeklyProgressData = [
    { name: 'Mon', completed: 4, planned: 5 },
    { name: 'Tue', completed: 5, planned: 6 },
    { name: 'Wed', completed: 3, planned: 7 },
    { name: 'Thu', completed: 6, planned: 8 },
    { name: 'Fri', completed: 8, planned: 8 },
    { name: 'Sat', completed: 5, planned: 4 },
    { name: 'Sun', completed: completedTasksCount, planned: totalTasks }
  ];

  // AI Suggestions Generator
  const aiSuggestions = [
    {
      id: '1',
      type: 'warning',
      text: `You have ${atRiskTasksCount} tasks at high risk of missing deadlines today.`,
      action: 'Activate Emergency Mode',
      tab: 'scheduler'
    },
    {
      id: '2',
      type: 'insight',
      text: "You completed 4 tasks before lunch yesterday. Maintain your streak today!",
      action: 'Start Deep Work Session',
      tab: 'pomodoro'
    },
    {
      id: '3',
      type: 'coaching',
      text: "Based on previous weeks, you lose momentum on Thursdays after 3 PM. Plan your hard tasks early.",
      action: 'Ask AI Coach',
      tab: 'chat'
    }
  ];

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickInput.trim()) return;
    onQuickParse(quickInput);
    setQuickInput('');
  };

  return (
    <div className="space-y-8" id="dashboard_container">
      {/* Top Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 rounded-2xl glass-panel relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Brain size={120} className="text-amber-400 animate-pulse" />
        </div>
        
        <div className="space-y-1 z-10">
          <div className="flex items-center gap-2 text-amber-400">
            <Sparkles size={16} />
            <span className="text-xs font-mono tracking-widest uppercase">System Level {session.level} Pilot</span>
          </div>
          <h1 className="text-3xl font-display font-bold tracking-tight">
            Welcome back, <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 bg-clip-text text-transparent">{session.name}</span>
          </h1>
          <p className="text-sm text-gray-400 max-w-lg">
            TaskPilot AI is online. Our priority engine expects a completion surge before your upcoming 48-hour milestones.
          </p>
        </div>

        {/* Gamified Stat Badges */}
        <div className="flex items-center gap-4 z-10">
          <div className="px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-300">
              <Zap size={20} />
            </div>
            <div>
              <div className="text-xs text-gray-400 font-mono">PILOT XP</div>
              <div className="text-lg font-bold font-display text-amber-300">{session.xp} XP</div>
            </div>
          </div>

          <div className="px-4 py-3 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-orange-500/20 text-orange-300">
              <Flame size={20} className="animate-bounce" />
            </div>
            <div>
              <div className="text-xs text-gray-400 font-mono">STREAK</div>
              <div className="text-lg font-bold font-display text-orange-300">
                {maxStreak} {maxStreak === 1 ? 'Day' : 'Days'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Core Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Productivity Score */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="p-5 rounded-2xl glass-panel relative flex flex-col justify-between"
          id="stat_productivity_score"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-400">Productivity Index</span>
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <TrendingUp size={16} />
            </div>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <div className="text-3xl font-display font-bold text-emerald-400">{productivityScore}%</div>
              <p className="text-xs text-gray-400 mt-1">Excellent stability rating</p>
            </div>
            <div className="w-16 h-16 flex items-center justify-center relative">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.06)" strokeWidth="4" fill="transparent" />
                <circle cx="32" cy="32" r="28" stroke="#10b981" strokeWidth="4" fill="transparent" 
                        strokeDasharray={2 * Math.PI * 28} 
                        strokeDashoffset={2 * Math.PI * 28 * (1 - productivityScore/100)} />
              </svg>
              <span className="absolute text-xs font-mono">{productivityScore}</span>
            </div>
          </div>
        </motion.div>

        {/* Completion Rate */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="p-5 rounded-2xl glass-panel flex flex-col justify-between"
          id="stat_completion_rate"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-400">Completion Velocity</span>
            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
              <CheckCircle2 size={16} />
            </div>
          </div>
          <div>
            <div className="text-3xl font-display font-bold text-indigo-400">{completionRate}%</div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mt-2">
              <div className="bg-indigo-500 h-full transition-all duration-500" style={{ width: `${completionRate}%` }} />
            </div>
            <p className="text-xs text-gray-400 mt-2">{completedTasksCount} / {totalTasks} milestones processed</p>
          </div>
        </motion.div>

        {/* Upcoming Deadlines Count */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="p-5 rounded-2xl glass-panel flex flex-col justify-between"
          id="stat_upcoming_deadlines"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-400">Deadline Pressure</span>
            <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400">
              <AlertTriangle size={16} />
            </div>
          </div>
          <div>
            <div className="text-3xl font-display font-bold text-rose-400">{atRiskTasksCount} At Risk</div>
            <p className="text-xs text-gray-400 mt-2">
              {pendingTasksCount} total incomplete tasks remaining
            </p>
          </div>
        </motion.div>

        {/* Time Remaining / Dynamic Session */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="p-5 rounded-2xl glass-panel flex flex-col justify-between"
          id="stat_next_milestone"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-400">Next Predicted Gap</span>
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
              <Clock size={16} />
            </div>
          </div>
          <div>
            <div className="text-xl font-display font-bold text-amber-300">
              {urgentTasks.length > 0 ? urgentTasks[0].title.slice(0, 18) + "..." : "No Milestones"}
            </div>
            <p className="text-xs text-gray-400 mt-2">
              {urgentTasks.length > 0 ? `Target: ${new Date(urgentTasks[0].deadline).toLocaleDateString()}` : "Schedule tasks to verify pressure"}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Quick Add Natural Query Block */}
      <div className="p-6 rounded-2xl glass-panel border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full filter blur-xl pointer-events-none" />
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Brain className="text-amber-400" size={18} />
            <h3 className="font-display font-medium text-md text-white">Gemini Smart AI Input</h3>
          </div>
          <button 
            type="button"
            onClick={() => setShowQuickAddHelp(!showQuickAddHelp)}
            className="text-xs text-amber-400 hover:underline flex items-center gap-1"
          >
            <HelpCircle size={12} /> Explain Natural Processing
          </button>
        </div>

        <AnimatePresence>
          {showQuickAddHelp && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 text-xs text-gray-400 bg-white/5 p-3 rounded-lg space-y-1"
            >
              <p className="font-semibold text-gray-300">What does it extract?</p>
              <p>Type any phrase like: <span className="text-amber-300 italic">"Final study for Biology on Wednesday 4pm, study textbook and outline chapter 4, high difficulty"</span></p>
              <p>Gemini will break it into 4 milestones, predict completion hours, assign correct skills, schedule best circadian slots, and formulate recovery rules automatically!</p>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleQuickSubmit} className="flex gap-3">
          <input 
            type="text" 
            value={quickInput}
            onChange={(e) => setQuickInput(e.target.value)}
            placeholder="Describe your upcoming goal, exam, project or meeting..."
            disabled={isParsing}
            className="flex-1 px-4 py-3 rounded-xl bg-black/30 border border-white/10 focus:border-amber-400 focus:outline-none text-sm text-white placeholder-gray-500 transition-colors"
          />
          <button 
            type="submit"
            disabled={isParsing || !quickInput.trim()}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-black font-semibold text-sm hover:opacity-90 disabled:opacity-50 transition-all flex items-center gap-2 cursor-pointer"
          >
            {isParsing ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                Parsing...
              </span>
            ) : (
              <>
                <Plus size={16} /> Process with Gemini
              </>
            )}
          </button>
        </form>
      </div>

      {/* Main Stats and Suggestions Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: AI suggestions & Upcoming List */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* AI Proactive Coach Panel */}
          <div className="p-5 rounded-2xl glass-panel space-y-4">
            <div className="flex items-center gap-2 text-amber-400">
              <Sparkles size={18} />
              <h3 className="font-display font-bold text-lg text-white">AI Real-time Coaching Feed</h3>
            </div>
            
            <div className="space-y-3">
              {aiSuggestions.map((s) => (
                <div key={s.id} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <p className="text-sm text-gray-300">{s.text}</p>
                  <button 
                    onClick={() => onSelectTab(s.tab)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-400/10 hover:bg-amber-400 text-amber-300 hover:text-black transition-colors self-start md:self-auto flex items-center gap-1"
                  >
                    {s.action} <ChevronRight size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Charts: Weekly Activity Tracker */}
          <div className="p-5 rounded-2xl glass-panel">
            <h3 className="font-display font-bold text-lg text-white mb-4">Task Velocity Analytics</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyProgressData}>
                  <defs>
                    <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPlanned" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#312e81" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#312e81" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#6b7280" fontSize={11} tickLine={false} />
                  <YAxis stroke="#6b7280" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#3f3f46' }} />
                  <Area type="monotone" dataKey="planned" stroke="#6366f1" fillOpacity={1} fill="url(#colorPlanned)" name="Task Intake" />
                  <Area type="monotone" dataKey="completed" stroke="#fbbf24" fillOpacity={1} fill="url(#colorCompleted)" name="Completed Milestones" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Task Heatmap Grid */}
          <div className="p-5 rounded-2xl glass-panel">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display font-bold text-md text-white">Productivity Density Mapping</h3>
                <p className="text-xs text-gray-400">Visual index of daily tasks completed across past weeks</p>
              </div>
              <span className="text-xs text-amber-400 font-mono">Heatmap Matrix</span>
            </div>
            
            <div className="flex gap-1 items-center overflow-x-auto pb-2">
              <span className="text-[10px] font-mono text-gray-500 mr-2">LOW</span>
              <div className="grid grid-flow-col grid-rows-7 gap-1">
                {heatmapData.map((cell) => {
                  let colorClass = "bg-white/5";
                  if (cell.value === 1) colorClass = "bg-amber-900/40";
                  if (cell.value === 3) colorClass = "bg-amber-600/60";
                  if (cell.value === 4) colorClass = "bg-amber-400";
                  return (
                    <div 
                      key={cell.day} 
                      className={`w-4 h-4 rounded-xs heatmap-cell cursor-pointer ${colorClass}`}
                      title={`Completed Tasks logged at level ${cell.value}`}
                    />
                  );
                })}
              </div>
              <span className="text-[10px] font-mono text-gray-500 ml-2">BURST</span>
            </div>
          </div>

        </div>

        {/* Right Col: Mini calendar, accomplishments, goals list */}
        <div className="space-y-6">
          
          {/* Calendar Preview Grid */}
          <div className="p-5 rounded-2xl glass-panel space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-md text-white">Interactive Horizon</h3>
              <button onClick={() => onSelectTab('scheduler')} className="text-xs text-amber-400 hover:underline flex items-center gap-1">
                Full Feed <ChevronRight size={12} />
              </button>
            </div>
            
            {/* Days grid preview */}
            <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] font-mono text-gray-500 border-b border-white/5 pb-2">
              <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
            </div>
            <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-mono">
              {Array.from({ length: 30 }, (_, index) => {
                const day = index + 1;
                const isToday = day === 29; // Assuming current local date June 29 2026
                const hasTask = day === 30 || day === 28 || day === 15;
                return (
                  <div 
                    key={day} 
                    className={`py-1.5 rounded-lg flex flex-col items-center justify-center relative ${
                      isToday ? 'bg-amber-400 text-black font-bold' : 'hover:bg-white/5'
                    }`}
                  >
                    <span>{day}</span>
                    {hasTask && !isToday && (
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 absolute bottom-0.5" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Gamified Achievements Progress */}
          <div className="p-5 rounded-2xl glass-panel space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="text-amber-400" size={18} />
                <h3 className="font-display font-bold text-md text-white">Achievements Hub</h3>
              </div>
              <span className="text-xs text-gray-400">{achievements.filter(a => a.unlocked).length} / {achievements.length} Unlocked</span>
            </div>
            
            <div className="space-y-3 max-h-56 overflow-y-auto">
              {achievements.map((a) => (
                <div key={a.id} className={`p-3 rounded-xl border flex items-center gap-3 transition-colors ${
                  a.unlocked ? 'bg-amber-400/5 border-amber-400/25' : 'bg-white/5 border-transparent opacity-60'
                }`}>
                  <span className="text-2xl">{a.icon}</span>
                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-white">{a.title}</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">{a.description}</p>
                  </div>
                  {a.unlocked ? (
                    <span className="text-[10px] font-mono text-amber-400 font-bold">+{a.xpReward} XP</span>
                  ) : (
                    <span className="text-[10px] font-mono text-gray-500">Locked</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Urgent Deadlines Radar */}
          <div className="p-5 rounded-2xl glass-panel space-y-3">
            <h3 className="font-display font-bold text-md text-white">Milestone Radar</h3>
            <div className="space-y-2">
              {tasks.filter(t => t.status !== 'completed').slice(0, 3).map((task) => (
                <div key={task.id} className="p-3 rounded-xl bg-white/5 flex items-center justify-between gap-2 border border-transparent hover:border-white/10 transition-colors">
                  <div>
                    <h4 className="text-xs font-bold text-gray-200">{task.title}</h4>
                    <span className="text-[10px] font-mono text-rose-400">{task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No deadline'}</span>
                  </div>
                  <button 
                    onClick={() => onCompleteTask(task.id)}
                    className="p-1 text-emerald-400 hover:text-emerald-300"
                    title="Mark Completed"
                  >
                    <CheckCircle2 size={16} />
                  </button>
                </div>
              ))}
              {tasks.filter(t => t.status !== 'completed').length === 0 && (
                <p className="text-xs text-gray-500 text-center py-2">No pending tasks found.</p>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
