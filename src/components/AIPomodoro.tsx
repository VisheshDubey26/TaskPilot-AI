import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, Pause, RotateCcw, Volume2, ShieldCheck, Maximize2, Minimize2, 
  Sparkles, HelpCircle, AlertOctagon, Heart, UserX, Shield, Moon
} from 'lucide-react';

interface AIPomodoroProps {
  isDark: boolean;
  onAwardXP: (xp: number) => void;
}

export default function AIPomodoro({ isDark, onAwardXP }: AIPomodoroProps) {
  // Timer State
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [timerType, setTimerType] = useState<'focus' | 'break'>('focus');
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Ambient Music State
  const [ambientSound, setAmbientSound] = useState<'none' | 'lofi' | 'rain' | 'synth'>('none');
  const [isMuted, setIsMuted] = useState(false);
  
  // Distraction & Website blocker states
  const [distractionsCount, setDistractionsCount] = useState(0);
  const [blockedSite, setBlockedSite] = useState('');
  const [blockedSites, setBlockedSites] = useState<string[]>(['facebook.com', 'instagram.com', 'youtube.com']);
  const [showBreathingCoach, setShowBreathingCoach] = useState(false);
  const [breathingText, setBreathingText] = useState('Inhale');

  // Breathing timer helper
  useEffect(() => {
    if (!showBreathingCoach) return;
    let breathCount = 0;
    const interval = setInterval(() => {
      const phases = ['Inhale 4s', 'Hold 4s', 'Exhale 4s', 'Hold 4s'];
      setBreathingText(phases[breathCount % 4]);
      breathCount++;
    }, 4000);
    return () => clearInterval(interval);
  }, [showBreathingCoach]);

  // Main countdown timer interval
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            // Cycle ended
            setIsActive(false);
            if (timerType === 'focus') {
              onAwardXP(50); // Award 50 XP for focusing!
              setTimerType('break');
              setMinutes(5);
              alert("Focus Session Complete! Awarded 50 XP. Take a 5-minute break.");
            } else {
              setTimerType('focus');
              setMinutes(25);
              alert("Break session ended. Ready to focus again?");
            }
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    } else {
      if (interval) clearInterval(interval);
    }
    return () => { if (interval) clearInterval(interval); };
  }, [isActive, minutes, seconds, timerType]);

  const handleReset = () => {
    setIsActive(false);
    setTimerType('focus');
    setMinutes(25);
    setSeconds(0);
  };

  const logDistraction = () => {
    setDistractionsCount(prev => {
      const next = prev + 1;
      if (next >= 3) {
        setShowBreathingCoach(true); // Auto launch AI coach box breathing reset
      }
      return next;
    });
  };

  const handleAddBlockedSite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blockedSite.trim()) return;
    setBlockedSites([...blockedSites, blockedSite.toLowerCase()]);
    setBlockedSite('');
  };

  const removeBlockedSite = (site: string) => {
    setBlockedSites(blockedSites.filter(s => s !== site));
  };

  return (
    <div className={`space-y-6 ${isFullscreen ? 'fixed inset-0 z-50 bg-black p-8 flex flex-col justify-center overflow-y-auto' : ''}`} id="pomodoro_focus_panel">
      {/* View Title Header */}
      {!isFullscreen && (
        <div className="p-4 rounded-xl glass-panel flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-amber-400" size={20} />
            <div>
              <h2 className="font-display font-bold text-lg text-white">Pomodoro Focus Shield</h2>
              <p className="text-xs text-gray-400">Deep concentration chamber with ambient white-noise filters</p>
            </div>
          </div>
          <button 
            onClick={() => setIsFullscreen(true)}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
            title="Fullscreen Focus Room"
          >
            <Maximize2 size={16} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Core Timer display block */}
        <div className={`lg:col-span-2 p-6 rounded-2xl glass-panel border border-white/10 relative overflow-hidden flex flex-col items-center justify-center min-h-[420px] ${
          timerType === 'break' ? 'border-emerald-500/30' : ''
        }`}>
          {isFullscreen && (
            <button 
              onClick={() => setIsFullscreen(false)}
              className="absolute top-6 right-6 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              <Minimize2 size={20} />
            </button>
          )}

          {/* Sparkly cosmic background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.06),transparent_50%)] pointer-events-none" />

          <span className="text-[10px] font-mono font-bold tracking-widest text-amber-400 uppercase mb-2">
            {timerType === 'focus' ? 'Active Focus Sprint' : 'Mental Decompression Cycle'}
          </span>

          {/* Time text clock face */}
          <div className="text-8xl md:text-9xl font-display font-bold text-white tracking-tighter my-4">
            {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
          </div>

          {/* Interactive Timer Controls */}
          <div className="flex items-center gap-3 z-10 mb-6">
            <button 
              onClick={() => setIsActive(!isActive)}
              className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all flex items-center gap-1.5 cursor-pointer ${
                isActive ? 'bg-amber-400 text-black' : 'bg-white/10 text-white hover:bg-white/15'
              }`}
            >
              {isActive ? <Pause size={16} /> : <Play size={16} />}
              {isActive ? 'Freeze Timer' : 'Initiate Session'}
            </button>
            <button 
              onClick={handleReset}
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all cursor-pointer"
              title="Reset timer"
            >
              <RotateCcw size={16} />
            </button>
          </div>

          {/* Wave visualizer for playing sound */}
          {ambientSound !== 'none' && (
            <div className="flex items-center gap-1 h-8 mb-4">
              <span className="text-[10px] font-mono text-gray-500 mr-2 uppercase">Ambient {ambientSound}:</span>
              {[...Array(6)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-1.5 bg-amber-400 rounded-full animate-pulse" 
                  style={{ 
                    height: `${Math.floor(Math.random() * 24) + 8}px`,
                    animationDelay: `${i * 0.15}s`
                  }} 
                />
              ))}
            </div>
          )}

          {/* Ambient Music controls block */}
          <div className="w-full max-w-sm p-4 rounded-xl bg-white/5 border border-white/5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] font-mono text-gray-400">White Noise Generator</span>
            <div className="flex gap-1.5">
              <button 
                onClick={() => setAmbientSound(ambientSound === 'lofi' ? 'none' : 'lofi')}
                className={`px-2 py-1 rounded text-[10px] font-mono transition-all cursor-pointer ${
                  ambientSound === 'lofi' ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-300'
                }`}
              >
                LoFi Beats
              </button>
              <button 
                onClick={() => setAmbientSound(ambientSound === 'rain' ? 'none' : 'rain')}
                className={`px-2 py-1 rounded text-[10px] font-mono transition-all cursor-pointer ${
                  ambientSound === 'rain' ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-300'
                }`}
              >
                Rainfall
              </button>
              <button 
                onClick={() => setAmbientSound(ambientSound === 'synth' ? 'none' : 'synth')}
                className={`px-2 py-1 rounded text-[10px] font-mono transition-all cursor-pointer ${
                  ambientSound === 'synth' ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-300'
                }`}
              >
                Space Synth
              </button>
            </div>
          </div>

        </div>

        {/* Right sidebar: Distractions, website blocker, box breathing guide */}
        <div className="space-y-6">
          
          {/* Distraction metric counter */}
          <div className="p-5 rounded-2xl glass-panel space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-display font-bold text-md text-white">Distraction Counter</h3>
              <span className="text-xs font-mono text-rose-400">{distractionsCount} logged</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Whenever you look at social media or check your phone, click below to update your focus analytics.
            </p>
            <button 
              onClick={logDistraction}
              className="w-full py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold hover:bg-rose-500/20 transition-all cursor-pointer"
            >
              ⚠️ Log a Distraction Switch
            </button>
          </div>

          {/* AI Focus Assistant box-breathing intervention pop up */}
          <AnimatePresence>
            {showBreathingCoach && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="p-5 rounded-2xl border border-amber-400/30 bg-amber-400/5 space-y-4 relative"
              >
                <div className="flex items-center gap-2 text-amber-300">
                  <Sparkles size={16} />
                  <span className="text-xs font-mono uppercase font-bold">AI Stress Intervention</span>
                </div>
                
                <p className="text-xs text-gray-300 leading-relaxed">
                  Focus Assistant has logged multiple distractions. Your cognitive load is likely overflowing. Let's do a 4-7-8 Box Breathing reset.
                </p>

                {/* Pulsing visual circle for breathing */}
                <div className="flex flex-col items-center py-6 justify-center">
                  <motion.div 
                    animate={{
                      scale: breathingText.includes('Inhale') ? [1, 1.6, 1.6, 1] : [1, 1, 1, 1]
                    }}
                    transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-20 h-20 rounded-full bg-amber-400/20 border-2 border-amber-400 flex items-center justify-center"
                  >
                    <Heart className="text-amber-400" size={24} />
                  </motion.div>
                  <span className="text-xs font-mono font-bold text-amber-300 mt-3">{breathingText}</span>
                </div>

                <button 
                  onClick={() => {
                    setShowBreathingCoach(false);
                    setDistractionsCount(0); // Reset count
                  }}
                  className="w-full py-2 rounded-xl bg-amber-400 text-black text-xs font-bold hover:opacity-90 transition-all cursor-pointer"
                >
                  Close Intervention (Mind Reset)
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Website Blocker simulator */}
          <div className="p-5 rounded-2xl glass-panel space-y-3">
            <h3 className="font-display font-bold text-md text-white">Interactive Site Blocker</h3>
            <p className="text-xs text-gray-400">Prevent active visits to procrastination sinks.</p>
            
            <form onSubmit={handleAddBlockedSite} className="flex gap-2">
              <input 
                type="text" 
                value={blockedSite}
                onChange={(e) => setBlockedSite(e.target.value)}
                placeholder="domain.com"
                className="flex-1 px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-amber-400"
              />
              <button 
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold cursor-pointer"
              >
                Shield
              </button>
            </form>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {blockedSites.map((site) => (
                <span 
                  key={site} 
                  className="text-[10px] font-mono bg-rose-500/10 border border-rose-500/20 text-rose-400 px-2.5 py-0.5 rounded-full flex items-center gap-1"
                >
                  <Shield size={10} /> {site}
                  <button 
                    onClick={() => removeBlockedSite(site)}
                    className="hover:text-white font-bold ml-1 text-[8px]"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
