export type Priority = 'low' | 'medium' | 'high' | 'critical';
export type TaskStatus = 'todo' | 'in_progress' | 'completed' | 'at_risk';

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  type: 'pdf' | 'image' | 'doc' | 'link' | 'code';
  url: string;
  size?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string;
  priority: Priority;
  status: TaskStatus;
  
  // AI Extracted Details
  subtasks: SubTask[];
  estimatedDuration: number; // in hours
  difficulty: 'easy' | 'medium' | 'hard';
  urgencyScore: number;       // 0-100 AI calculated
  importanceScore: number;    // 0-100 AI calculated
  riskScore: number;          // 0-100 miss probability AI calculated
  priorityScore: number;      // 0-100 dynamic priority rank AI calculated
  energyRequirement: 'low' | 'medium' | 'high';
  bestTimeToWork: string;     // e.g. "9:00 AM - 11:00 AM"
  recommendedSchedule: string; // e.g. "Tomorrow morning after breakfast"
  requiredSkills: string[];
  riskReason?: string;
  recoveryPlan?: string;
  
  // Attachments & Collaboration
  attachments: Attachment[];
  teamMembers: string[];
  comments: Comment[];
  category?: string;          // e.g. "Academic", "Work", "Personal"
}

export interface Goal {
  id: string;
  title: string;
  category: 'weekly' | 'monthly' | 'semester' | 'year' | 'career' | 'learning';
  progress: number; // 0-100
  target: number;   // e.g. 5
  current: number;  // e.g. 2
  unit: string;     // e.g. "hours", "tasks", "chapters"
  deadline: string;
}

export interface Habit {
  id: string;
  name: string;
  frequency: 'daily' | 'weekly';
  streak: number;
  completedDates: string[]; // YYYY-MM-DD
  category: 'routine' | 'fitness' | 'mind' | 'skills';
  icon: string;
}

export interface Note {
  id: string;
  title: string;
  content: string; // supports markdown
  tags: string[];
  updatedAt: string;
  attachments: Attachment[];
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  timestamp: string;
}

export interface CareerItem {
  id: string;
  type: 'project' | 'internship' | 'skill' | 'interview_prep' | 'leetcode';
  title: string;
  subtitle: string;
  status: 'not_started' | 'in_progress' | 'completed';
  metric?: string; // e.g. "120/150 Solved", "Java, React"
  roadmapSteps?: string[];
}

export interface CoachMessage {
  id: string;
  sender: 'coach' | 'user';
  text: string;
  timestamp: string;
  voiceUrl?: string; // simulator for speech audio
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  unlocked: boolean;
  icon: string;
}

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  completed: boolean;
}

export interface AIReview {
  weekStarting: string;
  achievements: string[];
  failures: string[];
  productivityScore: number;
  suggestions: string[];
  nextWeekFocus: string[];
}

export interface UserSession {
  name: string;
  email: string;
  role: 'student' | 'entrepreneur' | 'professional';
  xp: number;
  level: number;
  coins: number;
  theme: 'light' | 'dark' | 'glass';
}
