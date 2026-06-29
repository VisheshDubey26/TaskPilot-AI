import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldAlert, Terminal, Users, Cpu, Coins, Award, Trash2, 
  RefreshCw, Play, Plus, Database, Sparkles, Send, CheckCircle2,
  Lock, Settings, Eye, Zap, AlertCircle
} from 'lucide-react';
import { Task, Goal, Habit, CareerItem, UserSession } from '../types';

interface AdminPanelProps {
  session: UserSession;
  tasks: Task[];
  goals: Goal[];
  habits: Habit[];
  careerItems: CareerItem[];
  onAwardXP: (amount: number) => void;
  onUpdateSession: (updater: (prev: UserSession) => UserSession) => void;
  onClearAllData: () => void;
  onInjectMockData: () => void;
  onAddCustomTask: (task: Task) => void;
  onAddCustomGoal: (goal: Goal) => void;
}

export default function AdminPanel({
  session,
  tasks,
  goals,
  habits,
  careerItems,
  onAwardXP,
  onUpdateSession,
  onClearAllData,
  onInjectMockData,
  onAddCustomTask,
  onAddCustomGoal
}: AdminPanelProps) {
  const [logs, setLogs] = useState<Array<{ id: string; time: string; level: 'info' | 'warn' | 'success'; msg: string }>>([]);
  const [coinsInput, setCoinsInput] = useState('50');
  const [xpInput, setXpInput] = useState('200');
  const [mockUserActivity, setMockUserActivity] = useState([
    { email: 'alex.cheng@stanford.edu', level: 12, xp: 11450, status: 'Active Focus Block', activeTab: 'pomodoro', focusTime: 124 },
    { email: 'sarah.m@mit.edu', level: 8, xp: 7200, status: 'Reviewing Goals', activeTab: 'goals', focusTime: 78 },
    { email: 'haruto.s@tokyo.tech', level: 15, xp: 14850, status: 'Idle', activeTab: 'dashboard', focusTime: 210 },
    { email: 'newbie_pilot@gmail.com', level: 1, xp: 120, status: 'First Onboarding', activeTab: 'scheduler', focusTime: 2 }
  ]);
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'terminal' | 'users' | 'state'>('overview');
  const [customNotificationText, setCustomNotificationText] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  // Generate real-time random server-like logs
  useEffect(() => {
    const initialLogs = [
      { id: '1', time: '10:41:02', level: 'info' as const, msg: 'TaskPilot Secure API Gateway Initialized.' },
      { id: '2', time: '10:41:03', level: 'success' as const, msg: `Host session granted for admin vk.dubey2607@gmail.com.` },
      { id: '3', time: '10:42:15', level: 'info' as const, msg: 'Checking client synchronization keys... Verified.' },
      { id: '4', time: '10:43:00', level: 'info' as const, msg: 'AI Cognitive Scheduler engine calibrated successfully.' }
    ];
    setLogs(initialLogs);

    const interval = setInterval(() => {
      const endpoints = ['/api/ai/parse-task', '/api/ai/chat', '/api/ai/recovery-plan', '/api/ai/save-progress'];
      const randomEndpoint = endpoints[Math.floor(Math.random() * endpoints.length)];
      const responseTime = Math.floor(Math.random() * 300) + 150;
      const status = Math.random() > 0.05 ? 'success' : 'warn';
      const timeStr = new Date().toLocaleTimeString();

      const newLog = {
        id: Math.random().toString(),
        time: timeStr,
        level: status as 'info' | 'warn' | 'success',
        msg: status === 'success' 
          ? `GET ${randomEndpoint} | 200 OK | Duration: ${responseTime}ms | Tokens: ${Math.floor(Math.random() * 800) + 400}`
          : `POST ${randomEndpoint} | 429 Rate Limit warning | Auto-throttling active`
      };

      setLogs(prev => [newLog, ...prev.slice(0, 40)]);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleInjectCoins = () => {
    const val = parseInt(coinsInput);
    if (isNaN(val)) return;
    onUpdateSession(prev => ({
      ...prev,
      coins: prev.coins + val
    }));
    triggerToast(`Successfully injected ${val} Pilot Coins.`);
  };

  const handleInjectXP = () => {
    const val = parseInt(xpInput);
    if (isNaN(val)) return;
    onAwardXP(val);
    triggerToast(`Successfully awarded ${val} XP.`);
  };

  const handleForceLevelUp = () => {
    onUpdateSession(prev => ({
      ...prev,
      level: prev.level + 1,
      xp: prev.xp + 1000
    }));
    triggerToast(`Forced Pilot Level up to level ${session.level + 1}.`);
  };

  const handleAddEmergencyTask = () => {
    const emergencyTask: Task = {
      id: 'admin-task-' + Math.random().toString(36).substr(2, 5),
      title: '🚨 CRITICAL SYSTEM BACKEND PATCH',
      description: 'Host-injected task: Audit database access rules and upgrade core middleware packages to resolve vulnerabilities.',
      deadline: new Date().toISOString().split('T')[0],
      priority: 'critical',
      status: 'at_risk',
      subtasks: [
        { id: 'sub-a1', title: 'Disable redundant public endpoints', completed: false },
        { id: 'sub-a2', title: 'Verify server.ts CORS whitelist', completed: true },
        { id: 'sub-a3', title: 'Rotate API access key tokens', completed: false }
      ],
      estimatedDuration: 1.5,
      difficulty: 'hard',
      urgencyScore: 99,
      importanceScore: 100,
      riskScore: 95,
      priorityScore: 99,
      energyRequirement: 'high',
      bestTimeToWork: 'Immediate Execution Required',
      recommendedSchedule: 'Execute immediately inside a Pomodoro Block.',
      requiredSkills: ['Cybersecurity', 'Express.js', 'System Architecture'],
      riskReason: 'Vulnerability exposure carries structural risks to client data telemetry.',
      recoveryPlan: 'Force-execute this task before any other student assignment.',
      attachments: [],
      teamMembers: ['vk.dubey2607@gmail.com'],
      comments: []
    };
    onAddCustomTask(emergencyTask);
    triggerToast('Injected Host Emergency Critical Task.');
  };

  const handleBroadcastNotification = () => {
    if (!customNotificationText.trim()) return;
    triggerToast(`Broadcasting message to all virtual users: "${customNotificationText}"`);
    setLogs(prev => [{
      id: Math.random().toString(),
      time: new Date().toLocaleTimeString(),
      level: 'warn',
      msg: `SYSTEM-WIDE BROADCAST: ${customNotificationText}`
    }, ...prev]);
    setCustomNotificationText('');
  };

  return (
    <div className="space-y-6 h-full pb-12" id="admin_command_center">
      
      {/* Admin Title Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-500 text-[10px] font-mono tracking-widest uppercase font-bold border border-rose-500/20">
              Host Override Active
            </span>
            <span className="text-xs font-mono text-gray-500">vk.dubey2607@gmail.com</span>
          </div>
          <h1 className="font-display font-black text-2xl tracking-tight bg-gradient-to-r from-rose-400 via-amber-200 to-white bg-clip-text text-transparent">
            HOST COMMAND CENTER
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Exclusive super-user terminal to inspect client states, inject debugging events, alter session rewards, and review real-time API logs.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-rose-500/5 border border-rose-500/20 p-3 rounded-xl">
          <ShieldAlert className="text-rose-400 animate-pulse" size={20} />
          <div className="text-right">
            <div className="text-[10px] font-mono text-rose-400 font-bold uppercase">Root Access Granted</div>
            <div className="text-xs text-gray-300 font-semibold font-mono">PILOT COMPANION HOST v1.2</div>
          </div>
        </div>
      </div>

      {/* Admin Tab Selectors */}
      <div className="flex border-b border-white/5 gap-1 pb-px">
        {[
          { id: 'overview', label: 'Host Overview', icon: <Cpu size={14} /> },
          { id: 'state', label: 'State Modifier', icon: <Database size={14} /> },
          { id: 'users', label: 'Virtual Pilots', icon: <Users size={14} /> },
          { id: 'terminal', label: 'API Live Logs', icon: <Terminal size={14} /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs font-semibold tracking-tight transition-all relative ${
              activeSubTab === tab.id 
                ? 'bg-rose-500/10 text-rose-400 border-b-2 border-rose-500 font-bold' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Notification Toast */}
      {toast && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 right-6 z-50 px-4 py-3 bg-zinc-900 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs font-mono font-semibold flex items-center gap-2 shadow-2xl"
        >
          <CheckCircle2 size={14} />
          {toast}
        </motion.div>
      )}

      {/* Overview Screen */}
      {activeSubTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Quick Metrics */}
          <div className="md:col-span-2 grid grid-cols-2 gap-4">
            <div className="p-4 bg-zinc-900/60 border border-white/5 rounded-2xl space-y-1">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Connected Pilot Users</span>
              <div className="text-2xl font-black font-mono text-white flex items-baseline gap-2">
                1,424 <span className="text-xs text-emerald-400 font-semibold">(+42 today)</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-tight">Total simulated active developer workspace users.</p>
            </div>

            <div className="p-4 bg-zinc-900/60 border border-white/5 rounded-2xl space-y-1">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">API Transaction Rate</span>
              <div className="text-2xl font-black font-mono text-white flex items-baseline gap-2">
                99.8% <span className="text-xs text-emerald-400 font-semibold">Healthy</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-tight">Average success rating on Gemini cognitive API routes.</p>
            </div>

            <div className="p-4 bg-zinc-900/60 border border-white/5 rounded-2xl space-y-1">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Active Host Tasks Ledger</span>
              <div className="text-2xl font-black font-mono text-amber-400">
                {tasks.length} <span className="text-xs text-gray-500 font-normal">Active items</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-tight">Current tasks, milestones, and deadlines in host memory.</p>
            </div>

            <div className="p-4 bg-zinc-900/60 border border-white/5 rounded-2xl space-y-1">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Cognitive Goals Setup</span>
              <div className="text-2xl font-black font-mono text-indigo-400">
                {goals.length} <span className="text-xs text-gray-500 font-normal">Strategic targets</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-tight">Academic or placement-ready goals being traced.</p>
            </div>
          </div>

          {/* Host Profile Info */}
          <div className="p-5 bg-zinc-900/60 border border-white/5 rounded-2xl space-y-4">
            <h3 className="font-mono text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <Settings size={14} className="text-rose-400" /> Host Pilot Profile
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/20 font-bold flex items-center justify-center">
                  VK
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">vk.dubey2607@gmail.com</h4>
                  <span className="text-[10px] font-mono text-rose-400 uppercase">System Creator</span>
                </div>
              </div>

              <div className="border-t border-white/5 pt-3 space-y-2 text-xs">
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-gray-400">Auth Tier:</span>
                  <span className="text-white font-bold">Root Administrator</span>
                </div>
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-gray-400">Pilot level:</span>
                  <span className="text-white">Level {session.level}</span>
                </div>
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-gray-400">Wallet balance:</span>
                  <span className="text-amber-400 font-bold">{session.coins} Coins</span>
                </div>
              </div>
            </div>
          </div>

          {/* Broadcast Alert Input */}
          <div className="md:col-span-3 p-5 bg-zinc-900/40 border border-white/5 rounded-2xl space-y-3">
            <h3 className="font-mono text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <Zap size={14} className="text-amber-400" /> Broadcast System Alert
            </h3>
            <p className="text-xs text-gray-400">
              Transmit an emergency alert or scheduling announcement instantly to all virtual client browsers.
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={customNotificationText}
                onChange={e => setCustomNotificationText(e.target.value)}
                placeholder="e.g., Scheduled database migration tonight at 12:00 PM UTC. Keep Pomodoro intervals synced!"
                className="flex-1 bg-black/60 border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-rose-500/50"
              />
              <button
                onClick={handleBroadcastNotification}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Send size={12} /> Broadcast
              </button>
            </div>
          </div>
        </div>
      )}

      {/* State Modifier Tab */}
      {activeSubTab === 'state' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* state injectors */}
          <div className="p-5 bg-zinc-900/60 border border-white/5 rounded-2xl space-y-4">
            <h3 className="font-mono text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <Award size={14} className="text-amber-400" /> Wallet & XP Override
            </h3>
            <p className="text-xs text-gray-400">
              Adjust your level progression and coin balances instantly to test achievement locks or store items.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-1/2 space-y-1">
                  <label className="text-[10px] font-mono text-gray-500 uppercase block">Coin Injection Amount</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={coinsInput}
                      onChange={e => setCoinsInput(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-1.5 text-xs font-mono text-white"
                    />
                    <button
                      onClick={handleInjectCoins}
                      className="px-3 bg-amber-500 hover:bg-amber-400 text-black rounded-xl font-bold text-xs cursor-pointer flex items-center gap-1 shrink-0"
                    >
                      <Coins size={12} /> Inject
                    </button>
                  </div>
                </div>

                <div className="w-1/2 space-y-1">
                  <label className="text-[10px] font-mono text-gray-500 uppercase block">XP Award Amount</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={xpInput}
                      onChange={e => setXpInput(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-1.5 text-xs font-mono text-white"
                    />
                    <button
                      onClick={handleInjectXP}
                      className="px-3 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl font-bold text-xs cursor-pointer flex items-center gap-1 shrink-0"
                    >
                      <Sparkles size={12} /> Award
                    </button>
                  </div>
                </div>
              </div>

              <button
                onClick={handleForceLevelUp}
                className="w-full py-2 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-black font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-all"
              >
                <Zap size={14} /> Force Instant Level Up (+1000 XP)
              </button>
            </div>
          </div>

          {/* Quick Mock Injections */}
          <div className="p-5 bg-zinc-900/60 border border-white/5 rounded-2xl space-y-4">
            <h3 className="font-mono text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <Plus size={14} className="text-indigo-400" /> Database Seed Injections
            </h3>
            <p className="text-xs text-gray-400">
              Instantly push critical tasks or trigger simulated data loads to check the dynamic performance charts.
            </p>

            <div className="grid grid-cols-1 gap-2.5 pt-2">
              <button
                onClick={handleAddEmergencyTask}
                className="py-2.5 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-400 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <AlertCircle size={14} className="text-rose-400" /> Inject Root Critical Backend Patch Task
              </button>

              <button
                onClick={() => {
                  onInjectMockData();
                  triggerToast('Pre-generated system mock database successfully mounted.');
                }}
                className="py-2.5 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 text-indigo-400 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Database size={14} className="text-indigo-400" /> Preload Host Demo Workflows (Full Sync)
              </button>

              <button
                onClick={() => {
                  onClearAllData();
                  triggerToast('Local user environment completely wiped.');
                }}
                className="py-2.5 bg-zinc-800/60 hover:bg-rose-950/40 border border-red-500/20 text-red-400 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Trash2 size={14} className="text-red-400" /> Factory Reset User Environment (Wipe All State)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Users Screen */}
      {activeSubTab === 'users' && (
        <div className="p-5 bg-zinc-900/60 border border-white/5 rounded-2xl space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-mono text-xs font-bold text-gray-400 uppercase tracking-widest">
                Active Client Sessions
              </h3>
              <p className="text-[11px] text-gray-400 mt-1">
                Monitored telemetry indices of other simulated active student pilots using the platform.
              </p>
            </div>
            <button
              onClick={() => {
                setMockUserActivity(prev => prev.map(u => ({
                  ...u,
                  focusTime: u.focusTime + Math.floor(Math.random() * 3)
                })));
                triggerToast('Refreshed workspace user telemetry.');
              }}
              className="p-1.5 rounded-lg bg-white/5 text-gray-400 hover:text-white"
            >
              <RefreshCw size={14} />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/5 text-gray-400 font-mono text-[10px]">
                  <th className="py-2.5 font-semibold uppercase">Email Handle</th>
                  <th className="py-2.5 font-semibold uppercase">Auth level</th>
                  <th className="py-2.5 font-semibold uppercase text-center">XP Rating</th>
                  <th className="py-2.5 font-semibold uppercase text-center">Focus Time</th>
                  <th className="py-2.5 font-semibold uppercase">State Activity</th>
                  <th className="py-2.5 font-semibold uppercase text-right">Action Override</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {/* Host User itself */}
                <tr className="text-white font-sans bg-rose-500/5">
                  <td className="py-3 font-semibold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
                    vk.dubey2607@gmail.com <span className="text-[9px] font-mono uppercase bg-rose-600 px-1 rounded text-black font-black">HOST</span>
                  </td>
                  <td className="py-3 font-mono text-[10px] text-rose-300">Super Administrator</td>
                  <td className="py-3 text-center font-mono text-amber-300 font-bold">{session.xp} XP</td>
                  <td className="py-3 text-center font-mono">{session.coins} Coins</td>
                  <td className="py-3 text-emerald-400 font-mono text-[10px] uppercase font-bold">Managing Command Center</td>
                  <td className="py-3 text-right">
                    <span className="text-[10px] font-mono text-rose-400 uppercase font-bold pr-2">Immune</span>
                  </td>
                </tr>
                {/* Mock Users */}
                {mockUserActivity.map((user, idx) => (
                  <tr key={idx} className="text-gray-300 hover:bg-white/5">
                    <td className="py-3 font-medium">{user.email}</td>
                    <td className="py-3 font-mono text-[10px]">Student Cadet</td>
                    <td className="py-3 text-center font-mono">{user.xp} XP (Lvl {user.level})</td>
                    <td className="py-3 text-center font-mono">{user.focusTime} hours</td>
                    <td className="py-3 text-gray-400 font-mono text-[10px]">{user.status}</td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => {
                          triggerToast(`Sent custom AI Encouragement notification to ${user.email}.`);
                          setLogs(prev => [{
                            id: Math.random().toString(),
                            time: new Date().toLocaleTimeString(),
                            level: 'success',
                            msg: `TELEMETRY: Transmitted custom encouragement prompt to client ${user.email}.`
                          }, ...prev]);
                        }}
                        className="px-2 py-1 bg-white/5 hover:bg-rose-500/20 hover:text-rose-400 rounded border border-white/5 hover:border-rose-500/20 text-[10px] font-semibold transition-all cursor-pointer"
                      >
                        Nudge Pilot
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* API Live Logs Terminal Screen */}
      {activeSubTab === 'terminal' && (
        <div className="p-4 bg-zinc-950 border border-white/10 rounded-2xl space-y-3 font-mono">
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase">
              <Terminal size={14} /> LIVE API TRAFFIC GATEWAY MONITOR
            </div>
            <div className="text-[10px] text-emerald-400 animate-pulse flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> SECURE TUNNEL ACTIVE
            </div>
          </div>

          <div className="h-[280px] overflow-y-auto space-y-1.5 text-xs text-gray-300 p-2 scrollbar-thin scrollbar-thumb-white/5">
            {logs.map((log) => (
              <div key={log.id} className="flex gap-2.5 items-start leading-relaxed hover:bg-white/5 rounded px-1">
                <span className="text-gray-500 text-[11px] shrink-0">{log.time}</span>
                <span className={`font-semibold shrink-0 text-[10px] uppercase ${
                  log.level === 'success' ? 'text-emerald-400' :
                  log.level === 'warn' ? 'text-amber-400' :
                  'text-sky-400'
                }`}>
                  [{log.level}]
                </span>
                <span className="text-zinc-300 break-all">{log.msg}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center text-[10px] text-gray-500 border-t border-white/5 pt-2">
            <span>Showing last 40 HTTP pipeline transactions</span>
            <button
              onClick={() => {
                setLogs([{
                  id: Math.random().toString(),
                  time: new Date().toLocaleTimeString(),
                  level: 'info',
                  msg: 'API live stream flushed by root override instruction.'
                }]);
                triggerToast('Log buffer flushed.');
              }}
              className="text-[10px] text-rose-400 hover:underline"
            >
              Clear Buffer Logs
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
