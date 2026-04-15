/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Gamepad2, Volume2, Play, Pause, SkipForward, SkipBack, RefreshCw } from 'lucide-react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('snake_high_score');
    if (saved) setHighScore(parseInt(saved));
  }, []);

  const handleGameOver = (finalScore: number) => {
    if (finalScore > highScore) {
      setHighScore(finalScore);
      localStorage.setItem('snake_high_score', finalScore.toString());
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden">
      {/* Scanline Effect */}
      <div className="scanline" />
      
      {/* Background Noise/Static Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-0" />

      <header className="z-10 w-full max-w-5xl flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
        <div className="flex flex-col">
          <motion.h1 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="text-4xl md:text-6xl font-black tracking-tighter neon-text-magenta italic transform -skew-x-12"
          >
            NEON_SNAKE.exe
          </motion.h1>
          <p className="text-xs text-cyan-400 opacity-70 tracking-widest uppercase mt-1">
            Retro-Futurist Survival Protocol // v1.0.4
          </p>
        </div>

        <div className="flex items-center gap-12">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-magenta-500 opacity-50">Score</span>
            <span 
              className="text-5xl md:text-6xl font-black neon-text-cyan tabular-nums glitchy-digital"
              data-text={score.toString().padStart(4, '0')}
            >
              {score.toString().padStart(4, '0')}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-cyan-500 opacity-50">High Score</span>
            <span 
              className="text-5xl md:text-6xl font-black text-white/80 tabular-nums glitchy-digital"
              data-text={highScore.toString().padStart(4, '0')}
            >
              {highScore.toString().padStart(4, '0')}
            </span>
          </div>
        </div>
      </header>

      <main className="z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Game Area */}
        <section className="lg:col-span-8 flex flex-col gap-4">
          <div className="relative aspect-square w-full max-w-[600px] mx-auto neon-border bg-black/80 backdrop-blur-sm overflow-hidden group">
            <SnakeGame onScoreChange={setScore} onGameOver={handleGameOver} />
            
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-magenta-500" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-magenta-500" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-magenta-500" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-magenta-500" />
          </div>
          
          <div className="flex items-center justify-between px-2 text-[10px] uppercase tracking-[0.2em] text-cyan-400/50">
            <span>[ SYSTEM_READY ]</span>
            <span>[ GRID_ACTIVE ]</span>
            <span>[ INPUT: WASD/ARROWS ]</span>
          </div>
        </section>

        {/* Sidebar / Music Player */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          <MusicPlayer />
          
          <div className="neon-border p-4 bg-magenta-500/5 backdrop-blur-md">
            <h3 className="text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2 text-magenta-400">
              <Gamepad2 size={14} /> Instructions
            </h3>
            <ul className="text-[11px] space-y-2 text-white/60 leading-relaxed">
              <li>• Use <span className="text-cyan-400">WASD</span> or <span className="text-cyan-400">ARROW KEYS</span> to navigate the grid.</li>
              <li>• Consume <span className="text-magenta-400">DATA NODES</span> to grow and increase score.</li>
              <li>• Avoid <span className="text-red-500">WALLS</span> and your own <span className="text-red-500">TAIL</span>.</li>
              <li>• The music pulses with your progress.</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <div className="h-1 w-full bg-white/5 overflow-hidden">
              <motion.div 
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="h-full w-1/3 bg-cyan-500"
              />
            </div>
            <div className="flex justify-between text-[8px] uppercase tracking-tighter text-white/30">
              <span>Buffer Status: Optimal</span>
              <span>Latency: 14ms</span>
            </div>
          </div>
        </aside>
      </main>

      <footer className="z-10 mt-12 text-[10px] uppercase tracking-[0.4em] text-white/20 hover:text-white/40 transition-colors cursor-default">
        &copy; 202X NEURAL_SYNTH_SYSTEMS // ALL_RIGHTS_RESERVED
      </footer>
    </div>
  );
}
