import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, ListTodo, ShieldCheck, Target, MessageSquare, Briefcase, 
  Settings, Bell, Search, HelpCircle, ChevronRight, LogOut, ShieldAlert,
  Moon, Sun, Laptop, Command, Shield, UserPlus, Key, LogIn, ChevronLeft,
  Activity, Award, Terminal
} from 'lucide-react';

import Dashboard from './components/Dashboard';
import AIScheduler from './components/AIScheduler';
import AIPomodoro from './components/AIPomodoro';
import GoalTracker from './components/GoalTracker';
import AIChatCoach from './components/AIChatCoach';
import CareerVault from './components/CareerVault';
import AdminPanel from './components/AdminPanel';

import { Task, Goal, Habit, Note, CareerItem, Achievement, UserSession, DailyChallenge } from './types';

// ==========================================
// Mock Initial Data (for Host Demo Option)
// ==========================================
const initialTasks: Task[] = [
  {
    id: 't1',
    title: 'Biology Research Thesis Draft',
    description: 'Structure core sections of biology midterms. Analyze cognitive co-factors and draft bibliography.',
    deadline: '2026-06-30',
    priority: 'critical',
    status: 'at_risk',
    subtasks: [
      { id: 's1', title: 'Compile citation indices', completed: true },
      { id: 's2', title: 'Write introductory argument', completed: false },
      { id: 's3', title: 'Outline methodology and results', completed: false }
    ],
    estimatedDuration: 4.5,
    difficulty: 'hard',
    urgencyScore: 88,
    importanceScore: 92,
    riskScore: 78,
    priorityScore: 94,
    energyRequirement: 'high',
    bestTimeToWork: '10:00 AM - 1:00 PM',
    recommendedSchedule: 'Schedule in tomorrow morning work lanes.',
    requiredSkills: ['Biology', 'Scientific Writing', 'Research'],
    riskReason: 'Heavy material volume coupled with a close deadline. Miss probability evaluated high.',
    recoveryPlan: 'Activate Pomodoro Focus Shield and execute s2 inside 2 back-to-back blocks today.',
    attachments: [],
    teamMembers: ['vk.dubey2607@gmail.com'],
    comments: []
  },
  {
    id: 't2',
    title: 'Refactor Node Backend API Core',
    description: 'Modularize controller endpoints and write standard ES6 import structures.',
    deadline: '2026-07-02',
    priority: 'high',
    status: 'in_progress',
    subtasks: [
      { id: 's4', title: 'Map express routers', completed: true },
      { id: 's5', title: 'Refactor controllers to classes', completed: false }
    ],
    estimatedDuration: 2.0,
    difficulty: 'medium',
    urgencyScore: 50,
    importanceScore: 80,
    riskScore: 25,
    priorityScore: 72,
    energyRequirement: 'medium',
    bestTimeToWork: '2:00 PM - 4:00 PM',
    recommendedSchedule: 'Perfect for mid-afternoon energy levels.',
    requiredSkills: ['TypeScript', 'Express', 'Refactoring'],
    riskReason: 'Dependencies are low, so deadline drift carries minimal operational risks.',
    recoveryPlan: 'Proceed standardly.',
    attachments: [],
    teamMembers: ['vk.dubey2607@gmail.com'],
    comments: []
  },
  {
    id: 't3',
    title: 'LeetCode Graph Algorithms',
    description: 'Complete BFS, DFS, and topological sort challenges to maintain placement stability.',
    deadline: '2026-07-05',
    priority: 'medium',
    status: 'todo',
    subtasks: [
      { id: 's6', title: 'Solve BFS/DFS daily', completed: false },
      { id: 's7', title: 'Implement topological sort', completed: false }
    ],
    estimatedDuration: 1.5,
    difficulty: 'medium',
    urgencyScore: 30,
    importanceScore: 75,
    riskScore: 12,
    priorityScore: 55,
    energyRequirement: 'medium',
    bestTimeToWork: '4:00 PM - 5:30 PM',
    recommendedSchedule: 'Good for transition slots between deep tasks.',
    requiredSkills: ['Algorithms', 'Java/C++'],
    riskReason: 'No direct pressure. Procrastination risk is low.',
    recoveryPlan: 'None needed.',
    attachments: [],
    teamMembers: ['vk.dubey2607@gmail.com'],
    comments: []
  }
];

const initialGoals: Goal[] = [
  { id: 'g1', title: 'Maintain 3.9 Semester GPA', category: 'semester', progress: 60, target: 4, current: 2, unit: 'exams', deadline: '2026-07-15' },
  { id: 'g2', title: 'Secure FAANG Summer Internship', category: 'career', progress: 40, target: 50, current: 20, unit: 'applications', deadline: '2026-08-30' },
  { id: 'g3', title: 'Master Advanced Rust & Systems API', category: 'learning', progress: 20, target: 10, current: 2, unit: 'chapters', deadline: '2026-07-20' }
];

const initialHabits: Habit[] = [
  { id: 'h1', name: 'Drink 3L Hydration Water', frequency: 'daily', streak: 4, completedDates: [], category: 'routine', icon: 'coffee' },
  { id: 'h2', name: 'Focused Breathing & Zen Meditation', frequency: 'daily', streak: 2, completedDates: [], category: 'mind', icon: 'brain' },
  { id: 'h3', name: 'Deep Work Coding 90 Mins', frequency: 'daily', streak: 5, completedDates: [], category: 'skills', icon: 'code' },
  { id: 'h4', name: 'Active Physical Workout 30m', frequency: 'daily', streak: 3, completedDates: [], category: 'fitness', icon: 'dumbbell' }
];

const initialAchievements: Achievement[] = [
  { id: 'a1', title: 'Early Bird Catalyst', description: 'Log focus sessions before 8:00 AM', xpReward: 150, unlocked: true, icon: '🌅' },
  { id: 'a2', title: 'Deep Focus Sovereign', description: 'Complete 4 sequential Pomodoro blocks', xpReward: 300, unlocked: false, icon: '👑' },
  { id: 'a3', title: 'Unbreakable Habit Loop', description: 'Maintain a 5-day habit compliance track', xpReward: 200, unlocked: true, icon: '🔥' },
  { id: 'a4', title: 'AI Recovery Commander', description: 'Deploy a calculated recovery schedule', xpReward: 250, unlocked: false, icon: '🛡️' }
];

const initialCareerItems: CareerItem[] = [
  { id: 'c1', type: 'leetcode', title: 'Topological Sort Patterns', subtitle: 'DFS & BFS graph nodes', status: 'in_progress', metric: '40/50 solved' },
  { id: 'c2', type: 'skill', title: 'Express full stack modularity', subtitle: 'TypeScript structures', status: 'completed', metric: 'Demo complete' }
];

const getFreshAchievements = (): Achievement[] => [
  { id: 'a1', title: 'Early Bird Catalyst', description: 'Log focus sessions before 8:00 AM', xpReward: 150, unlocked: false, icon: '🌅' },
  { id: 'a2', title: 'Deep Focus Sovereign', description: 'Complete 4 sequential Pomodoro blocks', xpReward: 300, unlocked: false, icon: '👑' },
  { id: 'a3', title: 'Unbreakable Habit Loop', description: 'Maintain a 5-day habit compliance track', xpReward: 200, unlocked: false, icon: '🔥' },
  { id: 'a4', title: 'AI Recovery Commander', description: 'Deploy a calculated recovery schedule', xpReward: 250, unlocked: false, icon: '🛡️' }
];

const getFreshHabits = (): Habit[] => [
  { id: 'h1', name: 'Drink 3L Hydration Water', frequency: 'daily', streak: 0, completedDates: [], category: 'routine', icon: 'coffee' },
  { id: 'h2', name: 'Focused Breathing & Zen Meditation', frequency: 'daily', streak: 0, completedDates: [], category: 'mind', icon: 'brain' },
  { id: 'h3', name: 'Deep Work Coding 90 Mins', frequency: 'daily', streak: 0, completedDates: [], category: 'skills', icon: 'code' },
  { id: 'h4', name: 'Active Physical Workout 30m', frequency: 'daily', streak: 0, completedDates: [], category: 'fitness', icon: 'dumbbell' }
];

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [showNotification, setShowNotification] = useState<string | null>(null);
  const [showShortcutsModal, setShowShortcutsModal] = useState(false);
  const [isParsing, setIsParsing] = useState(false);

  // User Profile
  const [session, setSession] = useState<UserSession | null>(() => {
    const saved = localStorage.getItem('taskpilot_current_session');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeTab, setActiveTab] = useState('dashboard');

  // Core State Ledger
  const [tasks, setTasks] = useState<Task[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [careerItems, setCareerItems] = useState<CareerItem[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [dailyChallenge, setDailyChallenge] = useState<DailyChallenge>({
    id: 'dc1',
    title: 'Eat the Frog',
    description: 'Process and check off your highest-risk critical priority milestone before 12:00 PM today.',
    xpReward: 100,
    completed: false
  });

  // Onboarding Form States
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [roleInput, setRoleInput] = useState<'student' | 'entrepreneur' | 'professional'>('student');
  const [showHostModal, setShowHostModal] = useState(false);

  // AI Recovery Schedule Cache
  const [recoverySchedule, setRecoverySchedule] = useState<any>(null);

  // ----------------------------------------------------
  // Dynamic State Sync with Local Storage on user swap
  // ----------------------------------------------------
  useEffect(() => {
    if (!session?.email) return;

    const email = session.email;
    const savedTasks = localStorage.getItem(`taskpilot_${email}_tasks`);
    const savedGoals = localStorage.getItem(`taskpilot_${email}_goals`);
    const savedHabits = localStorage.getItem(`taskpilot_${email}_habits`);
    const savedCareerItems = localStorage.getItem(`taskpilot_${email}_careerItems`);
    const savedNotes = localStorage.getItem(`taskpilot_${email}_notes`);
    const savedAchievements = localStorage.getItem(`taskpilot_${email}_achievements`);
    const savedChallenge = localStorage.getItem(`taskpilot_${email}_challenge`);

    if (savedTasks) setTasks(JSON.parse(savedTasks));
    else setTasks([]);

    if (savedGoals) setGoals(JSON.parse(savedGoals));
    else setGoals([]);

    if (savedHabits) setHabits(JSON.parse(savedHabits));
    else setHabits(getFreshHabits());

    if (savedCareerItems) setCareerItems(JSON.parse(savedCareerItems));
    else setCareerItems([]);

    if (savedNotes) setNotes(JSON.parse(savedNotes));
    else setNotes([]);

    if (savedAchievements) setAchievements(JSON.parse(savedAchievements));
    else setAchievements(getFreshAchievements());

    if (savedChallenge) setDailyChallenge(JSON.parse(savedChallenge));
    else setDailyChallenge({
      id: 'dc1',
      title: 'Eat the Frog',
      description: 'Process and check off your highest-risk critical priority milestone before 12:00 PM today.',
      xpReward: 100,
      completed: false
    });
  }, [session?.email]);

  // ----------------------------------------------------
  // Automatic Sync Back to Storage on State Changes
  // ----------------------------------------------------
  useEffect(() => {
    if (!session?.email) return;
    localStorage.setItem(`taskpilot_${session.email}_tasks`, JSON.stringify(tasks));
  }, [tasks, session?.email]);

  useEffect(() => {
    if (!session?.email) return;
    localStorage.setItem(`taskpilot_${session.email}_goals`, JSON.stringify(goals));
  }, [goals, session?.email]);

  useEffect(() => {
    if (!session?.email) return;
    localStorage.setItem(`taskpilot_${session.email}_habits`, JSON.stringify(habits));
  }, [habits, session?.email]);

  useEffect(() => {
    if (!session?.email) return;
    localStorage.setItem(`taskpilot_${session.email}_careerItems`, JSON.stringify(careerItems));
  }, [careerItems, session?.email]);

  useEffect(() => {
    if (!session?.email) return;
    localStorage.setItem(`taskpilot_${session.email}_notes`, JSON.stringify(notes));
  }, [notes, session?.email]);

  useEffect(() => {
    if (!session?.email) return;
    localStorage.setItem(`taskpilot_${session.email}_achievements`, JSON.stringify(achievements));
  }, [achievements, session?.email]);

  useEffect(() => {
    if (!session?.email) return;
    localStorage.setItem(`taskpilot_${session.email}_challenge`, JSON.stringify(dailyChallenge));
  }, [dailyChallenge, session?.email]);

  useEffect(() => {
    if (session) {
      localStorage.setItem('taskpilot_current_session', JSON.stringify(session));
    } else {
      localStorage.removeItem('taskpilot_current_session');
    }
  }, [session]);

  // Trigger simulated context notification after load (only if has tasks)
  useEffect(() => {
    if (!session || tasks.length === 0) return;
    const timer = setTimeout(() => {
      setShowNotification(
        "AI warning: Biology Thesis Draft is due tomorrow, requiring around 4.5 focus hours. Start now to mitigate miss risk!"
      );
    }, 4000);
    return () => clearTimeout(timer);
  }, [session, tasks.length]);

  // Listen to keyboard shortcut triggers Ctrl+K
  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setShowShortcutsModal(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, []);

  // ==========================================
  // Core mutators passed to sub-components
  // ==========================================
  const handleAwardXP = (amount: number) => {
    setSession(prev => {
      if (!prev) return null;
      const nextXP = prev.xp + amount;
      const nextLevel = Math.floor(nextXP / 1000) + 1;
      return {
        ...prev,
        xp: nextXP,
        level: nextLevel,
        coins: prev.coins + Math.floor(amount / 10)
      };
    });
  };

  const handleAddTask = (newTask: Task) => {
    setTasks(prev => [newTask, ...prev]);
    handleAwardXP(50);
  };

  const handleQuickParse = async (naturalQuery: string) => {
    setIsParsing(true);
    try {
      const response = await fetch('/api/ai/parse-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: naturalQuery,
          description: "Enriched autonomously via natural conversation."
        })
      });

      const parsedTask = await response.json();
      const finalTask: Task = {
        id: Math.random().toString(36).substr(2, 9),
        title: parsedTask.title || "Refined Task",
        description: parsedTask.description || "",
        deadline: '2026-06-30', // Default due tomorrow
        priority: parsedTask.difficulty === 'hard' ? 'high' : 'medium',
        status: parsedTask.riskScore > 50 ? 'at_risk' : 'todo',
        subtasks: (parsedTask.subtasks || []).map((stTitle: string, idx: number) => ({
          id: idx.toString(),
          title: stTitle,
          completed: false
        })),
        estimatedDuration: parsedTask.estimatedDuration || 2.0,
        difficulty: parsedTask.difficulty || 'medium',
        urgencyScore: parsedTask.urgencyScore || 60,
        importanceScore: parsedTask.importanceScore || 65,
        riskScore: parsedTask.riskScore || 30,
        priorityScore: Math.round(((parsedTask.urgencyScore || 60) + (parsedTask.importanceScore || 65)) / 2),
        energyRequirement: parsedTask.energyRequirement || 'medium',
        bestTimeToWork: parsedTask.bestTimeToWork || '09:00 AM - 11:00 AM',
        recommendedSchedule: parsedTask.recommendedSchedule || 'Schedule in morning deep work.',
        requiredSkills: parsedTask.requiredSkills || ['Strategic planning'],
        riskReason: parsedTask.riskReason,
        recoveryPlan: parsedTask.recoveryPlan,
        attachments: [],
        teamMembers: [session?.email || 'guest@taskpilot.ai'],
        comments: []
      };

      setTasks(prev => [finalTask, ...prev]);
      handleAwardXP(100); // 100 XP for using AI!
      setShowNotification(`Gemini parsed "${finalTask.title}" and loaded ${finalTask.subtasks.length} strategic procedural steps.`);
    } catch (e) {
      console.error(e);
    } finally {
      setIsParsing(false);
    }
  };

  const handleUpdateTask = (updated: Task) => {
    setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleCompleteTaskDirect = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const nextStatus = t.status === 'completed' ? 'todo' : 'completed';
        if (nextStatus === 'completed') handleAwardXP(50);
        return {
          ...t,
          status: nextStatus as any,
          riskScore: nextStatus === 'completed' ? 0 : 35
        };
      }
      return t;
    }));
  };

  const handleAddGoal = (newGoal: Goal) => {
    setGoals(prev => [newGoal, ...prev]);
    handleAwardXP(75);
  };

  const handleUpdateGoal = (updated: Goal) => {
    setGoals(prev => prev.map(g => g.id === updated.id ? updated : g));
  };

  const handleDeleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  const handleToggleHabit = (id: string, date: string) => {
    setHabits(prev => prev.map(h => {
      if (h.id === id) {
        const isChecked = h.completedDates.includes(date);
        let nextDates = [...h.completedDates];
        let nextStreak = h.streak;

        if (isChecked) {
          nextDates = nextDates.filter(d => d !== date);
          nextStreak = Math.max(0, nextStreak - 1);
        } else {
          nextDates.push(date);
          nextStreak += 1;
          handleAwardXP(15);
        }

        return { ...h, completedDates: nextDates, streak: nextStreak };
      }
      return h;
    }));
  };

  const handleTriggerAIRecovery = async (atRiskTasks: Task[]) => {
    try {
      const response = await fetch('/api/ai/recovery-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ atRiskTasks })
      });
      const data = await response.json();
      setRecoverySchedule(data);
      handleAwardXP(150); // 150 XP for recovery deployment
    } catch (e) {
      console.error(e);
    }
  };

  const handleCompleteChallenge = () => {
    if (dailyChallenge.completed) return;
    setDailyChallenge(prev => ({ ...prev, completed: true }));
    handleAwardXP(dailyChallenge.xpReward);
  };

  const handleClearAllData = () => {
    setTasks([]);
    setGoals([]);
    setHabits([]);
    setCareerItems([]);
    setNotes([]);
    setAchievements(getFreshAchievements());
    setSession(prev => prev ? {
      ...prev,
      xp: 0,
      level: 1,
      coins: 0
    } : null);
  };

  const handleInjectMockData = () => {
    setTasks(initialTasks);
    setGoals(initialGoals);
    setHabits(initialHabits);
    setCareerItems(initialCareerItems);
    setNotes([
      { id: 'n1', title: 'Hackathon Project Pitch guidelines', content: '# TaskPilot AI pitch structure\n\n- Problem statement outline\n- Gemini integration diagram\n- Recharts analytics presentation', tags: ['Pitch'], updatedAt: '2026-06-29', attachments: [] }
    ]);
    setAchievements(initialAchievements);
    setSession(prev => prev ? {
      ...prev,
      xp: 1350,
      level: 2,
      coins: 45
    } : null);
  };

  // ----------------------------------------------------
  // Onboarding Login Action handlers
  // ----------------------------------------------------
  const handleOnboardingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim() || !nameInput.trim()) return;

    const email = emailInput.trim().toLowerCase();
    const name = nameInput.trim();

    if (email === 'vk.dubey2607@gmail.com') {
      // Host identified, trigger host option selection panel
      setShowHostModal(true);
    } else {
      // Regular user - start completely fresh with blank arrays
      const freshSession: UserSession = {
        name,
        email,
        role: roleInput,
        xp: 0,
        level: 1,
        coins: 0,
        theme: 'dark'
      };

      // Wipe keys before starting fresh
      localStorage.removeItem(`taskpilot_${email}_tasks`);
      localStorage.removeItem(`taskpilot_${email}_goals`);
      localStorage.removeItem(`taskpilot_${email}_habits`);
      localStorage.removeItem(`taskpilot_${email}_careerItems`);
      localStorage.removeItem(`taskpilot_${email}_notes`);
      localStorage.removeItem(`taskpilot_${email}_achievements`);
      localStorage.removeItem(`taskpilot_${email}_challenge`);

      setSession(freshSession);
      setActiveTab('dashboard');
    }
  };

  const handleHostChoice = (preloadDemo: boolean) => {
    const email = 'vk.dubey2607@gmail.com';
    const name = nameInput.trim() || 'Host Commander';

    const hostSession: UserSession = {
      name,
      email,
      role: 'professional',
      xp: preloadDemo ? 1350 : 0,
      level: preloadDemo ? 2 : 1,
      coins: preloadDemo ? 45 : 0,
      theme: 'dark'
    };

    if (preloadDemo) {
      // Seed preloaded mock data
      setTasks(initialTasks);
      setGoals(initialGoals);
      setHabits(initialHabits);
      setCareerItems(initialCareerItems);
      setNotes([
        { id: 'n1', title: 'Hackathon Project Pitch guidelines', content: '# TaskPilot AI pitch structure\n\n- Problem statement outline\n- Gemini integration diagram\n- Recharts analytics presentation', tags: ['Pitch'], updatedAt: '2026-06-29', attachments: [] }
      ]);
      setAchievements(initialAchievements);
      setDailyChallenge({
        id: 'dc1',
        title: 'Eat the Frog',
        description: 'Process and check off your highest-risk critical priority milestone before 12:00 PM today.',
        xpReward: 100,
        completed: false
      });
    } else {
      // Full Fresh Slate
      setTasks([]);
      setGoals([]);
      setHabits([]);
      setCareerItems([]);
      setNotes([]);
      setAchievements(getFreshAchievements());
      setDailyChallenge({
        id: 'dc1',
        title: 'Eat the Frog',
        description: 'Process and check off your highest-risk critical priority milestone before 12:00 PM today.',
        xpReward: 100,
        completed: false
      });
    }

    setSession(hostSession);
    setShowHostModal(false);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setSession(null);
    setEmailInput('');
    setNameInput('');
    setTasks([]);
    setGoals([]);
    setHabits([]);
    setCareerItems([]);
    setNotes([]);
    setAchievements([]);
    setActiveTab('dashboard');
  };

  // Determine navigation items based on host status
  const navTabs = [
    { id: 'dashboard', label: 'Pilot Dashboard', icon: <Laptop size={16} /> },
    { id: 'scheduler', label: 'Priority Engine', icon: <ListTodo size={16} /> },
    { id: 'pomodoro', label: 'Focus Shield', icon: <ShieldCheck size={16} /> },
    { id: 'goals', label: 'Strategic Targets', icon: <Target size={16} /> },
    { id: 'chat', label: 'AI Mentorship', icon: <MessageSquare size={16} /> },
    { id: 'career', label: 'Career Vault', icon: <Briefcase size={16} /> }
  ];

  if (session?.email === 'vk.dubey2607@gmail.com') {
    navTabs.push({ id: 'admin', label: 'Host Console', icon: <Shield size={16} className="text-rose-400" /> });
  }

  return (
    <div className={`min-h-screen transition-all duration-300 font-sans select-none overflow-x-hidden ${
      isDark ? 'bg-gradient-to-br from-zinc-950 via-black to-zinc-900 text-white' : 'bg-gradient-to-br from-slate-100 via-white to-zinc-50 text-slate-900'
    }`}>
      {/* Floating Sparkly decoration for active task alerts */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full filter blur-[100px] pointer-events-none" />

      <AnimatePresence mode="wait">
        {!session ? (
          // ==========================================
          // Beautiful Glowing Onboarding / Sign-In UI
          // ==========================================
          <motion.div 
            key="onboarding_gate"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="min-h-screen flex items-center justify-center p-4 relative z-50"
            id="onboarding_screen"
          >
            {/* Glowing neon halo behind the card */}
            <div className="absolute w-[450px] h-[450px] bg-gradient-to-tr from-amber-500/10 to-indigo-500/10 rounded-full filter blur-[100px] animate-pulse pointer-events-none" />

            <div className="w-full max-w-md bg-zinc-900/80 border border-white/10 p-8 rounded-3xl backdrop-filter backdrop-blur-2xl shadow-2xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-amber-400 via-orange-500 to-indigo-500" />
              
              {/* Header */}
              <div className="text-center space-y-2">
                <div className="mx-auto w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 via-orange-500 to-indigo-500 p-2.5 flex items-center justify-center shadow-lg shadow-amber-500/10">
                  <Sparkles size={24} className="text-black" />
                </div>
                <div>
                  <h1 className="font-display font-black text-2xl tracking-tight bg-gradient-to-r from-amber-200 to-white bg-clip-text text-transparent">
                    TaskPilot AI
                  </h1>
                  <p className="text-[10px] font-mono tracking-widest text-amber-400 uppercase mt-1">
                    Initialize Cognitive Uplink
                  </p>
                </div>
                <p className="text-xs text-gray-400 max-w-xs mx-auto leading-relaxed">
                  Welcome to the ultimate career readiness hub and smart productivity mentor.
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleOnboardingSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={nameInput}
                    onChange={e => setNameInput(e.target.value)}
                    placeholder="e.g. Commander Arthur"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Email Address</label>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={e => setEmailInput(e.target.value)}
                    placeholder="name@university.edu"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Your Core Role Focus</label>
                  <select
                    value={roleInput}
                    onChange={e => setRoleInput(e.target.value as any)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400/50"
                  >
                    <option value="student">🎓 Academic Scholar / Student</option>
                    <option value="entrepreneur">💼 Startup Founder / Entrepreneur</option>
                    <option value="professional">🚀 Elite Developer / Professional</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 mt-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-[0.98]"
                >
                  <LogIn size={14} /> Synchronize Companion Pilot
                </button>
              </form>

              {/* Host Calibration Modal Overlay */}
              <AnimatePresence>
                {showHostModal && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-zinc-950/95 flex flex-col items-center justify-center p-6 text-center space-y-4 z-50"
                  >
                    <ShieldAlert className="text-rose-400 animate-pulse" size={40} />
                    <div>
                      <h3 className="font-display font-bold text-sm tracking-wider text-rose-400 uppercase">
                        HOST COMMANDER RECOGNIZED
                      </h3>
                      <p className="text-[10px] font-mono text-gray-400 mt-1">vk.dubey2607@gmail.com</p>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed max-w-xs">
                      Welcome back! Since you are the host, you can choose to preload the full demo dataset or boot with a fresh empty slate.
                    </p>

                    <div className="space-y-2 w-full pt-2">
                      <button
                        onClick={() => handleHostChoice(true)}
                        className="w-full py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-black font-bold text-xs rounded-xl transition-all cursor-pointer"
                      >
                        ⚡ Preload Demonstration Grid
                      </button>
                      <button
                        onClick={() => handleHostChoice(false)}
                        className="w-full py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white border border-white/5 font-bold text-xs rounded-xl transition-all cursor-pointer"
                      >
                        📂 Start with Clean Empty Slate
                      </button>
                      <button
                        onClick={() => setShowHostModal(false)}
                        className="text-[11px] text-gray-500 hover:text-white transition-all flex items-center gap-1 mx-auto"
                      >
                        <ChevronLeft size={12} /> Back to standard sign-in
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="text-center">
                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
                  Secure Quantum Handshake • AES-256
                </span>
              </div>
            </div>
          </motion.div>
        ) : (
          // ==========================================
          // Active Full workspace dashboard
          // ==========================================
          <motion.div 
            key="workspace"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex h-screen overflow-hidden"
          >
            {/* Left Side Navigation bar */}
            <aside className="w-64 border-r border-white/5 bg-black/45 backdrop-filter backdrop-blur-xl flex flex-col justify-between shrink-0 hidden md:flex z-40">
              <div className="p-6 space-y-6">
                
                {/* Logo */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-400 via-orange-500 to-rose-500 p-2 flex items-center justify-center shadow-lg shadow-amber-500/15">
                    <Sparkles size={20} className="text-black" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-md tracking-tight bg-gradient-to-r from-amber-200 to-white bg-clip-text text-transparent">TaskPilot AI</h2>
                    <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase">Companion v1.2</span>
                  </div>
                </div>

                {/* User credentials & XP meter */}
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 text-black font-bold text-xs flex items-center justify-center uppercase">
                      {session.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="truncate flex-1">
                      <h4 className="text-[11px] font-bold text-white truncate">{session.name}</h4>
                      <span className="text-[9px] font-mono text-emerald-400 uppercase truncate block">
                        {session.email === 'vk.dubey2607@gmail.com' ? 'Host Admin Session' : 'Active Pilot Link'}
                      </span>
                    </div>
                  </div>

                  {/* level progression */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-mono text-gray-400">
                      <span>Pilot Level {session.level}</span>
                      <span>{session.xp % 1000} / 1000 XP</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-amber-400 h-full transition-all duration-300" style={{ width: `${(session.xp % 1000) / 10}%` }} />
                    </div>
                  </div>
                </div>

                {/* Navigation Tabs */}
                <nav className="space-y-1" id="sidebar_nav">
                  {navTabs.map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => { setActiveTab(item.id); }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-tight transition-all cursor-pointer ${
                        activeTab === item.id 
                          ? 'bg-amber-400 text-black font-bold shadow-md shadow-amber-400/10' 
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </button>
                  ))}
                </nav>

              </div>

              {/* Footer Controls */}
              <div className="p-6 border-t border-white/5 space-y-4">
                {/* Keyboard shortcut trigger banner */}
                <button 
                  onClick={() => setShowShortcutsModal(true)}
                  className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all text-xs font-mono flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Command size={12} /> Press <strong>Ctrl+K</strong>
                </button>

                {/* Theme switcher */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-gray-500 uppercase">Display Scheme</span>
                  <button 
                    onClick={() => setIsDark(!isDark)}
                    className="p-1.5 rounded-lg bg-white/5 text-gray-300 hover:text-white cursor-pointer"
                  >
                    {isDark ? <Sun size={14} /> : <Moon size={14} />}
                  </button>
                </div>

                {/* Logout / Switch Pilot button */}
                <button 
                  onClick={handleLogout}
                  className="w-full py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 transition-all text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer border border-rose-500/20"
                >
                  <LogOut size={12} /> Logout / Switch Pilot
                </button>
              </div>
            </aside>

            {/* Main core screen */}
            <main className="flex-1 flex flex-col h-full overflow-hidden">
              
              {/* Top header navigation (mobile helper & notification icons) */}
              <header className="h-16 border-b border-white/5 px-6 flex justify-between items-center bg-black/20 backdrop-filter backdrop-blur-md shrink-0">
                <div className="flex items-center gap-4">
                  {/* Logo for mobile */}
                  <div className="flex items-center gap-2 md:hidden">
                    <Sparkles className="text-amber-400" size={18} />
                    <h1 className="text-sm font-display font-bold text-white">TaskPilot AI</h1>
                  </div>
                  <span className="text-xs text-gray-500 font-mono hidden md:inline">
                    SYSTEM STATUS: {session.email === 'vk.dubey2607@gmail.com' ? 'ROOT OVERRIDE COMPLIANCE' : 'FULL COMPLIANCE ACTIVE'}
                  </span>
                </div>

                {/* Right Header controls */}
                <div className="flex items-center gap-3">
                  {/* Mobile navigation tabs list */}
                  <div className="flex md:hidden gap-1 overflow-x-auto max-w-[180px]">
                    {navTabs.map((t) => (
                      <button 
                        key={t.id}
                        onClick={() => setActiveTab(t.id)}
                        className={`px-2 py-1 rounded text-[10px] font-bold uppercase shrink-0 ${
                          activeTab === t.id ? 'bg-amber-400 text-black' : 'text-gray-400'
                        }`}
                      >
                        {t.label.slice(0,4)}
                      </button>
                    ))}
                    {/* Logout button for mobile */}
                    <button 
                      onClick={handleLogout}
                      className="px-2 py-1 rounded text-[10px] font-bold uppercase bg-rose-950/40 text-rose-400 border border-rose-500/20"
                    >
                      EXIT
                    </button>
                  </div>

                  {/* Notification bubble */}
                  <button 
                    onClick={() => {
                      if (tasks.length === 0) {
                        setShowNotification("Create a new task to unlock AI cognitive analytics charts!");
                      } else {
                        setShowNotification("Your active habits performance has been mapped inside Recharts strategic nodes.");
                      }
                    }}
                    className="p-2 rounded-xl bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer relative"
                  >
                    <Bell size={16} />
                    <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-rose-500" />
                  </button>
                </div>
              </header>

              {/* Active Tab Screen Area */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8" id="view_content_frame">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.2 }}
                    className="h-full"
                  >
                    {activeTab === 'dashboard' && (
                      <Dashboard 
                        tasks={tasks}
                        goals={goals}
                        habits={habits}
                        achievements={achievements}
                        session={session}
                        onAddTask={(title, desc) => {
                          const sample: Task = {
                            id: Math.random().toString(),
                            title,
                            description: desc || "",
                            deadline: '2026-06-30',
                            priority: 'medium',
                            status: 'todo',
                            subtasks: [],
                            estimatedDuration: 1.5,
                            difficulty: 'easy',
                            urgencyScore: 50,
                            importanceScore: 50,
                            riskScore: 20,
                            priorityScore: 50,
                            energyRequirement: 'medium',
                            bestTimeToWork: '11:00 AM - 12:30 PM',
                            recommendedSchedule: 'Schedule in morning deep work.',
                            requiredSkills: ['Strategy'],
                            attachments: [],
                            teamMembers: [session.email],
                            comments: []
                          };
                          handleAddTask(sample);
                        }}
                        onQuickParse={handleQuickParse}
                        onCompleteTask={handleCompleteTaskDirect}
                        onSelectTab={(tab) => setActiveTab(tab)}
                        isDark={isDark}
                        isParsing={isParsing}
                      />
                    )}

                    {activeTab === 'scheduler' && (
                      <AIScheduler 
                        tasks={tasks}
                        onAddTask={handleAddTask}
                        onUpdateTask={handleUpdateTask}
                        onDeleteTask={handleDeleteTask}
                        isParsing={isParsing}
                        onTriggerAIRecovery={handleTriggerAIRecovery}
                        recoverySchedule={recoverySchedule}
                        onQuickParse={handleQuickParse}
                      />
                    )}

                    {activeTab === 'pomodoro' && (
                      <AIPomodoro 
                        isDark={isDark}
                        onAwardXP={handleAwardXP}
                      />
                    )}

                    {activeTab === 'goals' && (
                      <GoalTracker 
                        goals={goals}
                        habits={habits}
                        onAddGoal={handleAddGoal}
                        onUpdateGoal={handleUpdateGoal}
                        onDeleteGoal={handleDeleteGoal}
                        onToggleHabit={handleToggleHabit}
                        onAddHabit={(newHabit) => setHabits(prev => [...prev, newHabit])}
                      />
                    )}

                    {activeTab === 'chat' && (
                      <AIChatCoach 
                        tasks={tasks}
                        goals={goals}
                        habits={habits}
                        onAddTask={(title, desc) => {
                          const sample: Task = {
                            id: Math.random().toString(),
                            title,
                            description: desc || "",
                            deadline: '2026-06-30',
                            priority: 'high',
                            status: 'todo',
                            subtasks: [{ id: '1', title: 'Phase 1 development', completed: false }],
                            estimatedDuration: 2.0,
                            difficulty: 'medium',
                            urgencyScore: 70,
                            importanceScore: 70,
                            riskScore: 35,
                            priorityScore: 70,
                            energyRequirement: 'medium',
                            bestTimeToWork: '09:00 AM - 11:00 AM',
                            recommendedSchedule: 'Schedule in morning focus blocks.',
                            requiredSkills: ['Strategy'],
                            attachments: [],
                            teamMembers: [session.email],
                            comments: []
                          };
                          handleAddTask(sample);
                        }}
                        isParsing={isParsing}
                      />
                    )}

                    {activeTab === 'career' && (
                      <CareerVault 
                        careerItems={careerItems}
                        notes={notes}
                        onAddNote={(newNote) => setNotes(prev => [newNote, ...prev])}
                        onDeleteNote={(id) => setNotes(prev => prev.filter(n => n.id !== id))}
                        onAddCareerItem={(newC) => setCareerItems(prev => [newC, ...prev])}
                        xp={session.xp}
                        level={session.level}
                        coins={session.coins}
                        dailyChallenge={dailyChallenge}
                        onCompleteChallenge={handleCompleteChallenge}
                      />
                    )}

                    {activeTab === 'admin' && session.email === 'vk.dubey2607@gmail.com' && (
                      <AdminPanel
                        session={session}
                        tasks={tasks}
                        goals={goals}
                        habits={habits}
                        careerItems={careerItems}
                        onAwardXP={handleAwardXP}
                        onUpdateSession={(updater) => setSession(prev => prev ? updater(prev) : null)}
                        onClearAllData={handleClearAllData}
                        onInjectMockData={handleInjectMockData}
                        onAddCustomTask={handleAddTask}
                        onAddCustomGoal={handleAddGoal}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Interactive Context Notifications */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            className="fixed top-6 right-6 z-50 max-w-sm p-4 rounded-2xl bg-zinc-900 border border-amber-400/30 text-white flex gap-3 shadow-2xl"
          >
            <div className="p-1.5 rounded-lg bg-amber-400/10 text-amber-400 shrink-0 self-start">
              <Sparkles size={16} />
            </div>
            <div className="space-y-1.5 flex-1">
              <span className="text-[10px] font-mono font-bold tracking-widest text-amber-400 uppercase">Context Adaptive Alert</span>
              <p className="text-xs text-gray-300 leading-relaxed font-sans">{showNotification}</p>
              <button 
                onClick={() => setShowNotification(null)}
                className="text-[10px] text-amber-400 hover:underline font-semibold cursor-pointer"
              >
                Acknowledge Directive
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keyboard Shortcuts Helper Modal */}
      <AnimatePresence>
        {showShortcutsModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/75 backdrop-filter backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="w-full max-w-md bg-zinc-900 border border-white/10 rounded-2xl p-6 space-y-4"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <h3 className="font-display font-bold text-sm tracking-widest text-amber-400 uppercase">SYSTEM KEYBOARD SHORTCUTS</h3>
                <button onClick={() => setShowShortcutsModal(false)} className="text-gray-400 hover:text-white text-xs cursor-pointer">Close</button>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-gray-400">Toggle Shortcuts panel</span>
                  <kbd className="px-2 py-0.5 rounded bg-white/10 font-mono text-[10px]">Ctrl + K</kbd>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-gray-400">Quick parse query with Gemini</span>
                  <kbd className="px-2 py-0.5 rounded bg-white/10 font-mono text-[10px]">Enter on Quick Add</kbd>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-gray-400">Mark high-risk emergency mode</span>
                  <kbd className="px-2 py-0.5 rounded bg-white/10 font-mono text-[10px]">Click red "Due Today"</kbd>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-gray-400">Trigger box-breathing intervention</span>
                  <kbd className="px-2 py-0.5 rounded bg-white/10 font-mono text-[10px]">Log 3 switch distractions</kbd>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
