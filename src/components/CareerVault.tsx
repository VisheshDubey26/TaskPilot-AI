import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, FolderGit2, FileText, Share2, Award, Plus, Trash2, 
  BookOpen, Code, Github, Eye, Copy, ClipboardCheck, Trophy, Sparkles, MessageSquare, Flame
} from 'lucide-react';
import { CareerItem, Note, Attachment, Comment, Achievement, DailyChallenge } from '../types';

interface CareerVaultProps {
  careerItems: CareerItem[];
  notes: Note[];
  onAddNote: (note: Note) => void;
  onDeleteNote: (id: string) => void;
  onAddCareerItem: (item: CareerItem) => void;
  xp: number;
  level: number;
  coins: number;
  dailyChallenge: DailyChallenge;
  onCompleteChallenge: () => void;
}

export default function CareerVault({
  careerItems,
  notes,
  onAddNote,
  onDeleteNote,
  onAddCareerItem,
  xp,
  level,
  coins,
  dailyChallenge,
  onCompleteChallenge
}: CareerVaultProps) {
  const [activeVaultTab, setActiveVaultTab] = useState<'career' | 'notes' | 'files' | 'collaboration' | 'gamify'>('career');
  
  // Note Creation State
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  // File Upload Simulator State
  const [vaultFiles, setVaultFiles] = useState<Attachment[]>([
    { id: '1', name: 'biology_midterm_syllabus.pdf', type: 'pdf', url: '#', size: '1.2 MB' },
    { id: '2', name: 'pitch_deck_presentation.ppt', type: 'doc', url: '#', size: '4.5 MB' },
    { id: '3', name: 'leetcode_cheatsheet.md', type: 'code', url: '#', size: '150 KB' },
    { id: '4', name: 'github_react_project_reference', type: 'link', url: 'https://github.com', size: '—' }
  ]);
  const [fileName, setFileName] = useState('');
  const [fileType, setFileType] = useState<'pdf' | 'image' | 'doc' | 'link' | 'code'>('pdf');

  // Collaboration State
  const [comments, setComments] = useState<Comment[]>([
    { id: '1', author: 'vk.dubey2607@gmail.com', text: 'Completed the initial database migrations.', timestamp: 'Yesterday, 4:12 PM' },
    { id: '2', author: 'team_bot', text: 'Gemini priority algorithm recalculation logged.', timestamp: 'Today, 9:30 AM' }
  ]);
  const [commentInput, setCommentInput] = useState('');

  // Career add item
  const [careerTitle, setCareerTitle] = useState('');
  const [careerSubtitle, setCareerSubtitle] = useState('');
  const [careerType, setCareerType] = useState<'project' | 'internship' | 'skill' | 'interview_prep' | 'leetcode'>('project');
  const [careerMetric, setCareerMetric] = useState('');

  // Activity logs simulator
  const activityLogs = [
    { text: 'Completed "Refactor controllers" milestone', xp: '+40 XP', time: '10:15 AM' },
    { text: 'Checked off "Meditation 15m" routine habit', xp: '+15 XP', time: '09:05 AM' },
    { text: 'Vite backend server completed structured API logs', xp: 'System', time: '09:00 AM' },
    { text: 'Unlocked "Deep Focus Master" badge', xp: '+200 XP', time: 'Yesterday' }
  ];

  // Leaderboard data
  const leaderboard = [
    { rank: 1, email: 'vk.dubey2607@gmail.com (You)', level: level, xp: xp, active: true },
    { rank: 2, email: 'alex.hackathon@mit.edu', level: 6, xp: 2800, active: false },
    { rank: 3, email: 'sarah.engineer@gmail.com', level: 5, xp: 2200, active: false },
    { rank: 4, email: 'johndoe_entrepreneur@co.uk', level: 4, xp: 1850, active: false }
  ];

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim()) return;

    const newNote: Note = {
      id: Math.random().toString(36).substr(2, 9),
      title: noteTitle,
      content: noteContent,
      tags: ['Syllabus', 'Leetcode'],
      updatedAt: new Date().toLocaleDateString(),
      attachments: []
    };

    onAddNote(newNote);
    setNoteTitle('');
    setNoteContent('');
  };

  const handleUploadSim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileName.trim()) return;

    const newFile: Attachment = {
      id: Math.random().toString(),
      name: fileName,
      type: fileType,
      url: '#',
      size: `${(Math.random() * 5 + 0.1).toFixed(1)} MB`
    };

    setVaultFiles([...vaultFiles, newFile]);
    setFileName('');
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;

    const newComment: Comment = {
      id: Math.random().toString(),
      author: 'vk.dubey2607@gmail.com',
      text: commentInput,
      timestamp: 'Just now'
    };

    setComments([...comments, newComment]);
    setCommentInput('');
  };

  const handleCreateCareer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!careerTitle.trim()) return;

    const newItem: CareerItem = {
      id: Math.random().toString(),
      type: careerType,
      title: careerTitle,
      subtitle: careerSubtitle,
      status: 'in_progress',
      metric: careerMetric
    };

    onAddCareerItem(newItem);
    setCareerTitle('');
    setCareerSubtitle('');
    setCareerMetric('');
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation header */}
      <div className="p-4 rounded-xl glass-panel flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-display font-bold text-lg text-white">Career Vault & Markdown Ledger</h2>
          <p className="text-xs text-gray-400">Deploy technical notes, files, and track placement credentials</p>
        </div>

        <div className="flex flex-wrap gap-1">
          <button 
            onClick={() => setActiveVaultTab('career')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono uppercase transition-all cursor-pointer ${
              activeVaultTab === 'career' ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            CAREER & RESUME
          </button>
          <button 
            onClick={() => setActiveVaultTab('notes')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono uppercase transition-all cursor-pointer ${
              activeVaultTab === 'notes' ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            NOTES
          </button>
          <button 
            onClick={() => setActiveVaultTab('files')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono uppercase transition-all cursor-pointer ${
              activeVaultTab === 'files' ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            FILE VAULT
          </button>
          <button 
            onClick={() => setActiveVaultTab('collaboration')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono uppercase transition-all cursor-pointer ${
              activeVaultTab === 'collaboration' ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            COLLABORATION
          </button>
          <button 
            onClick={() => setActiveVaultTab('gamify')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono uppercase transition-all cursor-pointer ${
              activeVaultTab === 'gamify' ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-400'
            }`}
          >
            LEADERBOARD
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        
        {/* VIEW 1: CAREER & RESUME */}
        {activeVaultTab === 'career' && (
          <motion.div 
            key="career"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Form list and creation */}
            <div className="p-5 rounded-2xl glass-panel space-y-4">
              <span className="text-[10px] font-mono font-bold tracking-widest text-amber-400 uppercase block">Log Placement Milestone</span>
              
              <form onSubmit={handleCreateCareer} className="space-y-3 text-xs">
                <div>
                  <label className="text-[10px] text-gray-400 font-mono block mb-1">Milestone Category</label>
                  <select 
                    value={careerType}
                    onChange={(e) => setCareerType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white"
                  >
                    <option value="project">Development Project</option>
                    <option value="internship">Internship / Job Tracker</option>
                    <option value="skill">Technical Skill Acquisition</option>
                    <option value="interview_prep">Interview Preparation Nodes</option>
                    <option value="leetcode">Leetcode Challenge Track</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] text-gray-400 font-mono block mb-1">Title</label>
                  <input 
                    type="text" 
                    value={careerTitle}
                    onChange={(e) => setCareerTitle(e.target.value)}
                    placeholder="e.g. TaskPilot AI Redesign"
                    required
                    className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-gray-400 font-mono block mb-1">Subtitle / Company / Language</label>
                  <input 
                    type="text" 
                    value={careerSubtitle}
                    onChange={(e) => setCareerSubtitle(e.target.value)}
                    placeholder="e.g. React, Express, Node"
                    className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-gray-400 font-mono block mb-1">Metric Status</label>
                  <input 
                    type="text" 
                    value={careerMetric}
                    onChange={(e) => setCareerMetric(e.target.value)}
                    placeholder="e.g. 140/150 Solved, Completed Demo"
                    className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-amber-400 text-black font-bold text-xs"
                >
                  Log Career Node
                </button>
              </form>
            </div>

            {/* Career list and AI learning roadmaps */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Placement milestones */}
              <div className="p-5 rounded-2xl glass-panel space-y-4">
                <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 uppercase block">Active Professional Roadmap nodes</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {careerItems.map((item) => (
                    <div key={item.id} className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-start gap-3">
                      <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400 shrink-0">
                        {item.type === 'leetcode' || item.type === 'skill' ? <Code size={16} /> : <Briefcase size={16} />}
                      </div>
                      <div className="space-y-1">
                        <span className="text-[8px] font-mono text-indigo-300 uppercase">{item.type}</span>
                        <h4 className="text-xs font-bold text-white">{item.title}</h4>
                        <p className="text-[10px] text-gray-400">{item.subtitle}</p>
                        {item.metric && (
                          <div className="text-[10px] font-mono text-amber-400 mt-2">
                            Progress: {item.metric}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI learning roadmap visual */}
              <div className="p-5 rounded-2xl glass-panel space-y-4">
                <div className="flex items-center gap-2 text-amber-300">
                  <Sparkles size={16} />
                  <span className="text-xs font-mono font-bold uppercase">AI Learning Roadmap Masterplan</span>
                </div>

                <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
                  <div className="relative">
                    <div className="absolute -left-[20px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <h5 className="text-xs font-bold text-emerald-400">Node 1: Master Full-Stack Design patterns (COMPLETED)</h5>
                    <p className="text-[10px] text-gray-400 mt-0.5">Focus: glassmorphism layout, modular state, express-Vite routing.</p>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[20px] top-1 w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <h5 className="text-xs font-bold text-amber-300">Node 2: System Architectures & Google GenAI SDK (IN PROGRESS)</h5>
                    <p className="text-[10px] text-gray-400 mt-0.5">Focus: calling models with responseSchema, custom fallbacks, token budget.</p>
                  </div>
                  <div className="relative text-gray-500">
                    <div className="absolute -left-[20px] top-1 w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    <h5 className="text-xs font-bold">Node 3: Large-Scale Distributed Databases & Vector Embeddings</h5>
                    <p className="text-[10px] mt-0.5">Focus: indexing schemas, cosine vector matching, retrieval feedback loops.</p>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        )}

        {/* VIEW 2: MARKDOWN NOTES */}
        {activeVaultTab === 'notes' && (
          <motion.div 
            key="notes"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Note Creation Form */}
            <div className="p-5 rounded-2xl glass-panel space-y-4">
              <span className="text-[10px] font-mono font-bold tracking-widest text-amber-400 uppercase block">Log New Note</span>
              
              <form onSubmit={handleCreateNote} className="space-y-3">
                <input 
                  type="text" 
                  placeholder="Note Title"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-amber-400"
                />
                <textarea 
                  placeholder="Write content (Supports markdown layouts...)"
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  required
                  className="w-full h-36 px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-amber-400"
                />
                <button 
                  type="submit"
                  className="w-full py-2 rounded-xl bg-amber-400 text-black font-bold text-xs cursor-pointer"
                >
                  Save Note
                </button>
              </form>
            </div>

            {/* Notes Display */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
              {notes.map((note) => (
                <div key={note.id} className="p-4 rounded-xl glass-panel border border-white/5 hover:border-white/10 transition-colors flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-mono text-gray-500">Updated: {note.updatedAt}</span>
                      <button onClick={() => onDeleteNote(note.id)} className="text-gray-500 hover:text-red-400">
                        <Trash2 size={12} />
                      </button>
                    </div>
                    <h4 className="text-xs font-bold text-white tracking-tight">{note.title}</h4>
                    <p className="text-[11px] text-gray-400 line-clamp-3 whitespace-pre-wrap leading-relaxed">{note.content}</p>
                  </div>

                  <button 
                    onClick={() => setSelectedNote(selectedNote?.id === note.id ? null : note)}
                    className="text-[10px] font-semibold text-amber-400 hover:underline mt-3 flex items-center gap-1 cursor-pointer self-start"
                  >
                    <BookOpen size={10} /> {selectedNote?.id === note.id ? "Minimize Read" : "Read Full Content"}
                  </button>
                </div>
              ))}
            </div>

            {/* Note Reader Modal */}
            <AnimatePresence>
              {selectedNote && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="lg:col-span-3 p-5 rounded-2xl border border-white/15 bg-black/50 space-y-3"
                >
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <h3 className="font-display font-bold text-md text-white">{selectedNote.title}</h3>
                    <button onClick={() => setSelectedNote(null)} className="text-xs text-gray-500 hover:text-white">× Close Reader</button>
                  </div>
                  <div className="p-4 rounded-xl bg-black/30 border border-white/5 text-xs text-gray-300 whitespace-pre-wrap leading-relaxed">
                    {selectedNote.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* VIEW 3: FILE VAULT MANAGER */}
        {activeVaultTab === 'files' && (
          <motion.div 
            key="files"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* simulated drag-drop file entry */}
            <div className="p-5 rounded-2xl glass-panel space-y-4">
              <span className="text-[10px] font-mono font-bold tracking-widest text-amber-400 uppercase block">Smart File Uplink</span>
              
              <form onSubmit={handleUploadSim} className="space-y-4 text-xs">
                <div className="p-6 rounded-xl border-2 border-dashed border-white/15 hover:border-amber-400/40 text-center cursor-pointer transition-colors space-y-2">
                  <FileText className="mx-auto text-gray-500" size={24} />
                  <p className="text-[11px] text-gray-400">Drag files here or click to select</p>
                </div>

                <div className="space-y-2">
                  <input 
                    type="text" 
                    placeholder="File or Link Name (e.g. syllabus.pdf)"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white"
                  />
                  
                  <select 
                    value={fileType}
                    onChange={(e) => setFileType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:outline-none"
                  >
                    <option value="pdf">PDF Document</option>
                    <option value="image">JPEG/PNG Image</option>
                    <option value="doc">Word / PowerPoint</option>
                    <option value="link">Web link / URL</option>
                    <option value="code">Markdown Note</option>
                  </select>
                </div>

                <button 
                  type="submit"
                  className="w-full py-2 rounded-xl bg-amber-400 text-black font-bold text-xs"
                >
                  Encrypt & Upload to Vault
                </button>
              </form>
            </div>

            {/* List files */}
            <div className="lg:col-span-2 p-5 rounded-2xl glass-panel space-y-3">
              <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 uppercase block">Active Encrypted Vault</span>
              
              <div className="space-y-2.5">
                {vaultFiles.map((f) => (
                  <div key={f.id} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                        <FileText size={16} />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-gray-200">{f.name}</h4>
                        <span className="text-[10px] font-mono text-gray-500 uppercase">{f.type} • {f.size}</span>
                      </div>
                    </div>
                    <button className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-gray-300 text-[10px]">
                      View Vault
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 4: TEAM COLLABORATION */}
        {activeVaultTab === 'collaboration' && (
          <motion.div 
            key="collaboration"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Comments column */}
            <div className="lg:col-span-2 p-5 rounded-2xl glass-panel flex flex-col justify-between min-h-[440px]">
              <div className="space-y-4">
                <span className="text-[10px] font-mono font-bold tracking-widest text-amber-400 uppercase block">Shared Collaboration Comments</span>
                
                <div className="space-y-3 max-h-72 overflow-y-auto">
                  {comments.map((c) => (
                    <div key={c.id} className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                      <div className="flex justify-between items-center">
                        <strong className="text-xs text-gray-300 font-mono">{c.author}</strong>
                        <span className="text-[9px] font-mono text-gray-500">{c.timestamp}</span>
                      </div>
                      <p className="text-xs text-gray-300 leading-relaxed font-sans">{c.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/5 pt-4">
                <form onSubmit={handleAddComment} className="flex gap-2">
                  <input 
                    type="text" 
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="Post a comment to active team feed..."
                    className="flex-1 px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none"
                  />
                  <button 
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-amber-400 text-black text-xs font-bold"
                  >
                    Post
                  </button>
                </form>
              </div>
            </div>

            {/* active team log */}
            <div className="p-5 rounded-2xl glass-panel space-y-4">
              <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 uppercase block">Active workspace log</span>
              
              <div className="space-y-3">
                {activityLogs.map((log, idx) => (
                  <div key={idx} className="flex items-start justify-between gap-2 border-b border-white/5 pb-2">
                    <div>
                      <p className="text-xs text-gray-300 leading-snug">{log.text}</p>
                      <span className="text-[9px] font-mono text-gray-500">{log.time}</span>
                    </div>
                    <span className="text-[9px] font-mono text-amber-400 shrink-0 font-bold">{log.xp}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 5: GAMIFICATION HUB */}
        {activeVaultTab === 'gamify' && (
          <motion.div 
            key="gamify"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Levels progress card */}
            <div className="p-5 rounded-2xl bg-amber-400/5 border border-amber-400/20 flex flex-col justify-between">
              <div className="space-y-1">
                <Trophy size={28} className="text-amber-400 animate-bounce" />
                <h3 className="font-display font-bold text-lg text-white">Your Pilot Level progress</h3>
                <p className="text-xs text-gray-400">Complete tasks and routines to harvest coins and unlock achievements.</p>
              </div>

              <div className="space-y-2 mt-6">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-400">Level {level} Progress</span>
                  <span className="text-white font-bold">{xp % 1000} / 1000 XP</span>
                </div>
                <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="bg-amber-400 h-full" style={{ width: `${(xp % 1000) / 10}%` }} />
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-white/5 mt-4">
                <div>
                  <span className="text-[9px] font-mono text-gray-500 block uppercase">Coins logged</span>
                  <span className="text-md font-bold text-amber-300">{coins} PILOT COINS</span>
                </div>
                <button className="px-3 py-1.5 rounded-lg bg-amber-400 text-black text-[10px] font-bold">
                  Enter Shop
                </button>
              </div>
            </div>

            {/* Daily Challenges */}
            <div className="p-5 rounded-2xl glass-panel space-y-4">
              <span className="text-[10px] font-mono font-bold tracking-widest text-emerald-400 uppercase block">Daily Pilot Directives</span>
              
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-between min-h-[140px]">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1">
                    <Sparkles size={10} /> Active Challenge
                  </span>
                  <h4 className="text-xs font-bold text-white">{dailyChallenge.title}</h4>
                  <p className="text-[10px] text-gray-400">{dailyChallenge.description}</p>
                </div>

                <div className="flex justify-between items-center mt-4">
                  <span className="text-[10px] font-mono text-amber-300 font-bold">Reward: +{dailyChallenge.xpReward} XP</span>
                  <button 
                    onClick={onCompleteChallenge}
                    disabled={dailyChallenge.completed}
                    className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                      dailyChallenge.completed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-400 text-black'
                    }`}
                  >
                    {dailyChallenge.completed ? "Challenge Logged" : "Mark Finished"}
                  </button>
                </div>
              </div>
            </div>

            {/* Leaderboard panel */}
            <div className="p-5 rounded-2xl glass-panel space-y-3">
              <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 uppercase block">Global Hackathon Standings</span>
              
              <div className="space-y-2">
                {leaderboard.map((u) => (
                  <div key={u.rank} className={`p-3 rounded-xl flex items-center justify-between gap-3 ${
                    u.active ? 'bg-amber-400/5 border border-amber-400/25' : 'bg-white/5 border-transparent'
                  }`}>
                    <div className="flex items-center gap-3">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-xs font-bold ${
                        u.rank === 1 ? 'bg-amber-400 text-black' : 'bg-zinc-800 text-gray-400'
                      }`}>{u.rank}</span>
                      <div>
                        <h4 className="text-xs font-bold text-gray-200">{u.email}</h4>
                        <span className="text-[9px] font-mono text-gray-500">Pilot Level {u.level}</span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-amber-400">{u.xp} XP</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
