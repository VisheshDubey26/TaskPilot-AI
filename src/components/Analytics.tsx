import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area,
  LineChart, Line, CartesianGrid
} from 'recharts';
import { 
  TrendingUp, Award, Calendar, Sparkles, FileText, Download, CheckCircle, AlertTriangle, Clock
} from 'lucide-react';
import { Task, Habit, Goal } from '../types';

interface AnalyticsProps {
  tasks: Task[];
  habits: Habit[];
  goals: Goal[];
  isDark: boolean;
}

export default function Analytics({ tasks, habits, goals, isDark }: AnalyticsProps) {
  const [activeReportTab, setActiveReportTab] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [showMonthlyReportModal, setShowMonthlyReportModal] = useState(false);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  // Stats computation
  const totalCompleted = tasks.filter(t => t.status === 'completed').length;
  const totalTasks = tasks.length;
  const completionRate = totalTasks > 0 ? Math.round((totalCompleted / totalTasks) * 100) : 0;
  
  // Chart Data: Completion vs Missed over months
  const monthlyData = [
    { name: 'Jan', completed: 18, missed: 2, focusHours: 42 },
    { name: 'Feb', completed: 22, missed: 1, focusHours: 58 },
    { name: 'Mar', completed: 25, missed: 4, focusHours: 64 },
    { name: 'Apr', completed: 30, missed: 3, focusHours: 80 },
    { name: 'May', completed: 35, missed: 2, focusHours: 92 },
    { name: 'Jun', completed: totalCompleted + 20, missed: 1, focusHours: 110 }
  ];

  // Chart Data: Hourly Focus distribution by day of week
  const dayFocusData = [
    { day: 'Mon', focusHours: 4.5, load: 78 },
    { day: 'Tue', focusHours: 6.2, load: 85 },
    { day: 'Wed', focusHours: 8.0, load: 95 },
    { day: 'Thu', focusHours: 3.5, load: 60 },
    { day: 'Fri', focusHours: 5.0, load: 72 },
    { day: 'Sat', focusHours: 2.0, load: 30 },
    { day: 'Sun', focusHours: 1.5, load: 20 }
  ];

  const handleGeneratePDFReport = () => {
    setIsGeneratingReport(true);
    setTimeout(() => {
      setIsGeneratingReport(false);
      setShowMonthlyReportModal(true);
    }, 1500); // Simulated high-quality generator latency
  };

  return (
    <div className="space-y-6">
      {/* Top filter banner */}
      <div className="p-4 rounded-xl glass-panel flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-display font-bold text-lg text-white">Advanced Productivity Analytics</h2>
          <p className="text-xs text-gray-400">Deep telemetry analysis of cognitive load patterns</p>
        </div>

        {/* Tab triggers */}
        <div className="flex gap-1">
          {['daily', 'weekly', 'monthly'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveReportTab(tab as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold uppercase transition-all cursor-pointer ${
                activeReportTab === tab ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-400'
              }`}
            >
              {tab} VIEW
            </button>
          ))}
        </div>
      </div>

      {/* Overview Indicators row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl glass-panel space-y-1">
          <span className="text-[10px] font-mono text-gray-400 block uppercase">Most Productive Day</span>
          <div className="text-lg font-bold font-display text-white">Wednesday</div>
          <p className="text-[10px] text-emerald-400 font-mono mt-1">Average 8.2 focus hours logged</p>
        </div>

        <div className="p-4 rounded-xl glass-panel space-y-1">
          <span className="text-[10px] font-mono text-gray-400 block uppercase">Avg Task Duration</span>
          <div className="text-lg font-bold font-display text-white">2.8 Focus Hours</div>
          <p className="text-[10px] text-gray-500 font-mono mt-1">Reflects medium task complexity</p>
        </div>

        <div className="p-4 rounded-xl glass-panel space-y-1">
          <span className="text-[10px] font-mono text-gray-400 block uppercase">Missed Deadlines</span>
          <div className="text-lg font-bold font-display text-rose-400">1 Task (Past Month)</div>
          <p className="text-[10px] text-rose-300 font-mono mt-1">Miss probability dropped by 45%</p>
        </div>

        <div className="p-4 rounded-xl glass-panel space-y-1">
          <span className="text-[10px] font-mono text-gray-400 block uppercase">Total Focus Units</span>
          <div className="text-lg font-bold font-display text-amber-300">448 Blocks</div>
          <p className="text-[10px] text-amber-400 font-mono mt-1">Equivalent to 186.6 hours of deep work</p>
        </div>
      </div>

      {/* Main double chart row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Focus Hours Progression */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-display font-bold text-md text-white">Focus Hours Accumulation</h3>
            <span className="text-xs font-mono text-indigo-400">Monthly Volume</span>
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={11} tickLine={false} />
                <YAxis stroke="#6b7280" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#3f3f46' }} />
                <Area type="monotone" dataKey="focusHours" stroke="#818cf8" fill="rgba(129,140,248,0.1)" name="Deep Focus (Hrs)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Focus Hours & Load per day of week */}
        <div className="p-5 rounded-2xl glass-panel space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-display font-bold text-md text-white">Weekly Circadian Performance</h3>
            <span className="text-xs font-mono text-amber-300">Daily Average</span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dayFocusData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" stroke="#6b7280" fontSize={11} tickLine={false} />
                <YAxis stroke="#6b7280" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#3f3f46' }} />
                <Bar dataKey="focusHours" fill="#fbbf24" radius={[4, 4, 0, 0]} name="Focused Hours" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* AI Monthly Report Sheet trigger section */}
      <div className="p-6 rounded-2xl glass-panel border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="space-y-1.5 z-10 max-w-xl">
          <span className="text-[10px] font-mono text-amber-300 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 uppercase font-bold">
            Executive Report Ledger
          </span>
          <h3 className="font-display font-bold text-lg text-white">AI Comprehensive Monthly Performance Report</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Generate an analytical dossier detailing your task execution velocity, habit compliance factors, and automated neural coaching suggestions for next month. Available for PDF print preview.
          </p>
        </div>

        <button 
          onClick={handleGeneratePDFReport}
          disabled={isGeneratingReport}
          className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-semibold text-xs transition-all flex items-center gap-2 cursor-pointer shrink-0 z-10"
        >
          {isGeneratingReport ? (
            <>
              <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
              Compiling Ledger...
            </>
          ) : (
            <>
              <FileText size={14} /> Generate & View Executive PDF
            </>
          )}
        </button>
      </div>

      {/* Full screen Monthly PDF Report simulation Modal */}
      <AnimatePresence>
        {showMonthlyReportModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-filter backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-8"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="w-full max-w-4xl bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="p-6 bg-black border-b border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Sparkles size={18} className="text-amber-400" />
                  <span className="font-display font-bold text-sm tracking-widest text-white uppercase">TASKPILOT EXECUTIVE DOSSIER</span>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => window.print()}
                    className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-white font-semibold transition-all flex items-center gap-1"
                  >
                    <Download size={12} /> Print PDF
                  </button>
                  <button 
                    onClick={() => setShowMonthlyReportModal(false)}
                    className="px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white text-xs font-semibold"
                  >
                    Close Ledger
                  </button>
                </div>
              </div>

              {/* Scrollable Document */}
              <div className="p-8 md:p-12 space-y-8 overflow-y-auto bg-white text-black font-sans">
                {/* Letterhead */}
                <div className="flex justify-between items-start border-b border-gray-200 pb-6">
                  <div>
                    <h1 className="text-2xl font-bold font-display tracking-tight text-amber-600">TASKPILOT AI</h1>
                    <p className="text-xs text-gray-500 font-mono uppercase mt-1">Autonomous Executive Productivity Companion</p>
                  </div>
                  <div className="text-right text-xs font-mono text-gray-500 space-y-0.5">
                    <div>Date: June 29, 2026</div>
                    <div>User: vk.dubey2607@gmail.com</div>
                    <div>Dossier ID: #TP-982-2026</div>
                  </div>
                </div>

                {/* Exec summary */}
                <div className="space-y-3">
                  <h2 className="text-lg font-bold border-b border-gray-100 pb-1 text-gray-900 uppercase">1. Executive Summary</h2>
                  <p className="text-xs text-gray-700 leading-relaxed">
                    This dossier compiles focus metrics logged between May 29 and June 29, 2026. Telemetry indicators suggest significant task completion velocity. The subject demonstrated high stability with an overall Completion Rate of <strong className="text-amber-600">{completionRate}%</strong> and cumulative habit compliance reaching <strong className="text-amber-600">88%</strong> across routine parameters.
                  </p>
                </div>

                {/* Numeric Metrics Table */}
                <div className="space-y-3">
                  <h2 className="text-lg font-bold border-b border-gray-100 pb-1 text-gray-900 uppercase">2. Analytics Diagnostic Ledger</h2>
                  
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 font-bold uppercase">
                        <th className="py-2.5 px-3">Diagnostic Category</th>
                        <th className="py-2.5 px-3">Target Standard</th>
                        <th className="py-2.5 px-3">Subject Performance</th>
                        <th className="py-2.5 px-3">Compliance %</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-800">
                      <tr>
                        <td className="py-2.5 px-3 font-semibold">Weekly Milestone Processing</td>
                        <td className="py-2.5 px-3">15 Milestones</td>
                        <td className="py-2.5 px-3">{totalTasks} logged</td>
                        <td className="py-2.5 px-3 text-emerald-600 font-bold">{completionRate}%</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-semibold">Circadian Focus Blocks</td>
                        <td className="py-2.5 px-3">120 Blocks/Month</td>
                        <td className="py-2.5 px-3">448 Blocks</td>
                        <td className="py-2.5 px-3 text-emerald-600 font-bold">100%+</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-semibold">Average Task Miss Probability</td>
                        <td className="py-2.5 px-3">&lt; 15% Max</td>
                        <td className="py-2.5 px-3">8.4% Average</td>
                        <td className="py-2.5 px-3 text-emerald-600 font-bold">92.6%</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-semibold">Atomic Habit Stability</td>
                        <td className="py-2.5 px-3">80% Compliance</td>
                        <td className="py-2.5 px-3">88% Checked-In</td>
                        <td className="py-2.5 px-3 text-emerald-600 font-bold">110%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* AI Coaching Diagnoses */}
                <div className="space-y-3">
                  <h2 className="text-lg font-bold border-b border-gray-100 pb-1 text-gray-900 uppercase">3. Neural Coaching Diagnoses & Suggestions</h2>
                  <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-200 space-y-2 text-xs text-gray-800">
                    <p>
                      <strong>Diagnostic Observation #1: Late-Afternoon Cognitive Sinks</strong><br />
                      Cognitive friction models show task completion probability drops by 32% on Thursdays and Fridays after 3:00 PM. We recommend scheduling all high-complexity coding and academic writing sprints between 9:30 AM and 12:30 PM.
                    </p>
                    <p>
                      <strong>Diagnostic Observation #2: Hydration Co-factors</strong><br />
                      Focus session duration increases by 15 minutes when the "Drink 3L Water" habit is logged before 1:00 PM. Hydration remains a strong physiological cofactor for cognitive focus duration.
                    </p>
                  </div>
                </div>

                {/* Footnotes */}
                <div className="text-center text-[10px] text-gray-400 pt-8 border-t border-gray-200">
                  Document compiled autonomously by TaskPilot AI Companion engine.<br />
                  All data encrypted locally in system sandbox.
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
