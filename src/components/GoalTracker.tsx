import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Target, Flame, Plus, Check, Award, BookOpen, Coffee, Dumbbell, Code, Brain, Trophy, Trash2
} from 'lucide-react';
import { Goal, Habit } from '../types';

interface GoalTrackerProps {
  goals: Goal[];
  habits: Habit[];
  onAddGoal: (goal: Goal) => void;
  onUpdateGoal: (goal: Goal) => void;
  onDeleteGoal: (id: string) => void;
  onToggleHabit: (id: string, date: string) => void;
  onAddHabit: (habit: Habit) => void;
}

export default function GoalTracker({
  goals,
  habits,
  onAddGoal,
  onUpdateGoal,
  onDeleteGoal,
  onToggleHabit,
  onAddHabit
}: GoalTrackerProps) {
  const [activeCategory, setActiveCategory] = useState<'goals' | 'habits'>('goals');
  const [isAddingGoal, setIsAddingGoal] = useState(false);
  const [goalTitle, setGoalTitle] = useState('');
  const [goalCategory, setGoalCategory] = useState<'weekly' | 'monthly' | 'semester' | 'year' | 'career' | 'learning'>('weekly');
  const [goalTarget, setGoalTarget] = useState(5);
  const [goalUnit, setGoalUnit] = useState('times');
  const [goalDeadline, setGoalDeadline] = useState('2026-07-31');

  // Today date helper
  const todayStr = '2026-06-29'; // Dynamic context fallback

  // Custom Habit Icon selector
  const getHabitIcon = (iconName: string) => {
    switch (iconName) {
      case 'dumbbell': return <Dumbbell size={16} className="text-rose-400" />;
      case 'coffee': return <Coffee size={16} className="text-amber-400" />;
      case 'code': return <Code size={16} className="text-indigo-400" />;
      case 'brain': return <Brain size={16} className="text-emerald-400" />;
      default: return <BookOpen size={16} className="text-gray-400" />;
    }
  };

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalTitle.trim()) return;

    const newGoal: Goal = {
      id: Math.random().toString(36).substr(2, 9),
      title: goalTitle,
      category: goalCategory,
      progress: 0,
      target: Number(goalTarget),
      current: 0,
      unit: goalUnit,
      deadline: goalDeadline
    };

    onAddGoal(newGoal);
    setGoalTitle('');
    setIsAddingGoal(false);
  };

  const incrementGoalProgress = (goal: Goal) => {
    const nextCurrent = Math.min(goal.target, goal.current + 1);
    const nextProgress = Math.round((nextCurrent / goal.target) * 100);
    onUpdateGoal({
      ...goal,
      current: nextCurrent,
      progress: nextProgress
    });
  };

  const decrementGoalProgress = (goal: Goal) => {
    const nextCurrent = Math.max(0, goal.current - 1);
    const nextProgress = Math.round((nextCurrent / goal.target) * 100);
    onUpdateGoal({
      ...goal,
      current: nextCurrent,
      progress: nextProgress
    });
  };

  return (
    <div className="space-y-6">
      {/* Category selector */}
      <div className="flex justify-between items-center p-4 rounded-xl glass-panel">
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveCategory('goals')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold font-mono transition-all cursor-pointer ${
              activeCategory === 'goals' ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-300'
            }`}
          >
            STRATEGIC GOAL MAP
          </button>
          <button 
            onClick={() => setActiveCategory('habits')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold font-mono transition-all cursor-pointer ${
              activeCategory === 'habits' ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-300'
            }`}
          >
            DAILY HABIT TRACKS
          </button>
        </div>

        <span className="text-[10px] font-mono text-gray-500">TaskPilot Ledger v1.0</span>
      </div>

      <AnimatePresence mode="wait">
        
        {/* TAB 1: GOAL LEDGER */}
        {activeCategory === 'goals' && (
          <motion.div 
            key="goals"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-display font-bold text-lg text-white">Core Academic & Career Goals</h2>
                <p className="text-xs text-gray-400">Map out milestones that tasks trace execution into.</p>
              </div>
              <button 
                onClick={() => setIsAddingGoal(true)}
                className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus size={14} /> Log New Goal
              </button>
            </div>

            {/* Quick Add Goal Sheet */}
            <AnimatePresence>
              {isAddingGoal && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-4"
                >
                  <h3 className="font-display font-bold text-xs text-amber-300">Formulate Strategic Target</h3>
                  <form onSubmit={handleCreateGoal} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="md:col-span-2">
                      <label className="text-[10px] text-gray-400 font-mono block mb-1">Goal Objective</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Solve 100 Leetcode Problems"
                        value={goalTitle}
                        onChange={(e) => setGoalTitle(e.target.value)}
                        required
                        className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] text-gray-400 font-mono block mb-1">Scope Limit</label>
                      <select 
                        value={goalCategory} 
                        onChange={(e) => setGoalCategory(e.target.value as any)}
                        className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-amber-400"
                      >
                        <option value="weekly">Weekly focus</option>
                        <option value="monthly">Monthly sprint</option>
                        <option value="semester">Academic Semester</option>
                        <option value="year">Annual target</option>
                        <option value="learning">Skill / Learning</option>
                        <option value="career">Career / Project</option>
                      </select>
                    </div>

                    <div className="flex gap-2">
                      <div className="flex-1">
                        <label className="text-[10px] text-gray-400 font-mono block mb-1">Target</label>
                        <input 
                          type="number"
                          value={goalTarget}
                          onChange={(e) => setGoalTarget(Number(e.target.value))}
                          className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-amber-400"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="text-[10px] text-gray-400 font-mono block mb-1">Unit</label>
                        <input 
                          type="text"
                          value={goalUnit}
                          onChange={(e) => setGoalUnit(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-amber-400"
                        />
                      </div>
                    </div>

                    <div className="md:col-span-4 flex justify-end gap-2">
                      <button 
                        type="button" 
                        onClick={() => setIsAddingGoal(false)}
                        className="px-3 py-1.5 rounded-lg text-xs text-gray-400 hover:text-white"
                      >
                        Discard
                      </button>
                      <button 
                        type="submit" 
                        className="px-4 py-1.5 rounded-lg bg-amber-400 text-black font-semibold text-xs"
                      >
                        Deploy Goal Target
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Goals Display grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {goals.map((goal) => (
                <div key={goal.id} className="p-5 rounded-2xl glass-panel border border-white/10 flex flex-col justify-between hover:border-white/20 transition-all">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-amber-400 px-2 py-0.5 rounded-md bg-amber-500/5 border border-amber-500/10 uppercase">
                        {goal.category} Scale
                      </span>
                      <h4 className="text-sm font-bold text-white tracking-tight">{goal.title}</h4>
                    </div>
                    <button 
                      onClick={() => onDeleteGoal(goal.id)}
                      className="p-1 text-gray-500 hover:text-red-400 transition-colors"
                      title="Remove Goal"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-end text-xs font-mono">
                      <span className="text-gray-400">Target progress</span>
                      <span className="text-white font-bold">{goal.current} / {goal.target} {goal.unit}</span>
                    </div>

                    {/* Progress slider bar */}
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="bg-amber-400 h-full transition-all duration-300" style={{ width: `${goal.progress}%` }} />
                    </div>

                    {/* Quick increment controllers */}
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-gray-500 font-mono">Target: {new Date(goal.deadline).toLocaleDateString()}</span>
                      <div className="flex gap-1">
                        <button 
                          onClick={() => decrementGoalProgress(goal)}
                          className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-xs font-mono text-gray-400 hover:text-white"
                        >
                          -1
                        </button>
                        <button 
                          onClick={() => incrementGoalProgress(goal)}
                          className="px-2 py-1 rounded bg-amber-400/10 hover:bg-amber-400 text-amber-300 hover:text-black text-xs font-mono font-bold"
                        >
                          +1 Completed
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TAB 2: HABIT MATRIX */}
        {activeCategory === 'habits' && (
          <motion.div 
            key="habits"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div>
              <h2 className="font-display font-bold text-lg text-white">Atomic Habit Logs</h2>
              <p className="text-xs text-gray-400">Establish standard sub-circuits of your day. Earn streaks for XP multiplication.</p>
            </div>

            {/* Habit Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {habits.map((habit) => {
                const isCheckedToday = habit.completedDates.includes(todayStr);
                
                return (
                  <div key={habit.id} className="p-4 rounded-xl glass-panel border border-white/5 hover:border-white/10 transition-colors flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                        {getHabitIcon(habit.icon)}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-gray-100">{habit.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] font-mono text-gray-400 uppercase">{habit.frequency}</span>
                          <span className="text-[10px] font-mono text-orange-400 flex items-center gap-0.5">
                            <Flame size={10} /> {habit.streak} day streak
                          </span>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => onToggleHabit(habit.id, todayStr)}
                      className={`w-8 h-8 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
                        isCheckedToday 
                          ? 'bg-amber-400 border-amber-400 text-black shadow-lg shadow-amber-400/10' 
                          : 'border-white/10 text-transparent hover:border-amber-400 hover:text-amber-400/50'
                      }`}
                    >
                      <Check size={16} />
                    </button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
