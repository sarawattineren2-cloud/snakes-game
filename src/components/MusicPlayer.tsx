import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "NEON_DREAMS_v2",
    artist: "SYNTH_BOT_9000",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#00ffff"
  },
  {
    id: 2,
    title: "GLITCH_IN_THE_MATRIX",
    artist: "NULL_POINTER",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#ff00ff"
  },
  {
    id: 3,
    title: "CYBER_PULSE_2077",
    artist: "DATA_DRIVE",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#00ff00"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  const handleTrackEnd = () => {
    skipTrack(1);
  };

  const skipTrack = (direction: number) => {
    setCurrentTrackIndex((prev) => (prev + direction + TRACKS.length) % TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="neon-border p-6 bg-cyan-500/5 backdrop-blur-md relative overflow-hidden">
      {/* Visualizer Simulation */}
      <div className="absolute bottom-0 left-0 w-full h-12 flex items-end justify-around px-4 opacity-20 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              height: isPlaying ? [10, 40, 15, 35, 10] : 5,
              backgroundColor: isPlaying ? [currentTrack.color, '#fff', currentTrack.color] : '#333'
            }}
            transition={{ 
              duration: 0.5 + Math.random() * 0.5, 
              repeat: Infinity,
              delay: i * 0.05
            }}
            className="w-1 rounded-t-sm"
          />
        ))}
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />

      <div className="flex items-start justify-between mb-6">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-cyan-400 opacity-50 mb-1">Now Playing</span>
          <AnimatePresence mode="wait">
            <motion.h2
              key={currentTrack.id}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              className="text-xl font-black tracking-tighter italic transform -skew-x-12"
              style={{ color: currentTrack.color }}
            >
              {currentTrack.title}
            </motion.h2>
          </AnimatePresence>
          <span className="text-[10px] text-white/40 uppercase tracking-widest mt-1">{currentTrack.artist}</span>
        </div>
        <div className={`p-2 rounded-full border border-white/10 ${isPlaying ? 'animate-pulse' : ''}`}>
          <Music size={16} className="text-white/20" />
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative h-1 w-full bg-white/10 mb-8 cursor-pointer group">
        <div 
          className="absolute top-0 left-0 h-full bg-white transition-all duration-100"
          style={{ width: `${progress}%`, boxShadow: `0 0 10px ${currentTrack.color}` }}
        />
        <div className="absolute -top-1 right-0 text-[8px] text-white/30 uppercase tracking-tighter">
          {Math.floor(progress)}%
        </div>
      </div>

      <div className="flex items-center justify-center gap-8">
        <button 
          onClick={() => skipTrack(-1)}
          className="text-white/40 hover:text-white transition-colors"
        >
          <SkipBack size={20} />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all hover:scale-110 active:scale-95"
          style={{ borderColor: currentTrack.color, color: currentTrack.color, boxShadow: `0 0 15px ${currentTrack.color}44` }}
        >
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
        </button>

        <button 
          onClick={() => skipTrack(1)}
          className="text-white/40 hover:text-white transition-colors"
        >
          <SkipForward size={20} />
        </button>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Volume2 size={12} className="text-white/30" />
          <div className="w-16 h-0.5 bg-white/10 rounded-full overflow-hidden">
            <div className="w-2/3 h-full bg-white/30" />
          </div>
        </div>
        <div className="text-[8px] uppercase tracking-widest text-white/20">
          Source: Neural_Link_01
        </div>
      </div>
    </div>
  );
}
