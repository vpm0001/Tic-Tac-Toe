import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Users, User, Cpu, Hash } from 'lucide-react';
import { Card } from '@/components/ui/Card';

interface ScoreboardProps {
  singlePlayerScores: {
    wins: number;
    losses: number;
    draws: number;
  };
  multiPlayerScores: {
    p1Wins: number;
    p2Wins: number;
    draws: number;
  };
  playerNames: {
    single: string;
    pvp1: string;
    pvp2: string;
  };
  gameMode: 'Single' | 'Multi';
  isLandingPage?: boolean;
}

export function Scoreboard({ singlePlayerScores, multiPlayerScores, playerNames, gameMode, isLandingPage }: ScoreboardProps) {
  const Counter = ({ value, label, color }: { value: number; label: string; color: string }) => (
    <div className="flex flex-col items-center">
      <div className={`text-[10px] uppercase tracking-tighter font-bold mb-1 ${color}/60`}>
        {label}
      </div>
      <motion.div
        key={value}
        initial={{ y: 5, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-xl font-black text-white"
      >
        {value}
      </motion.div>
    </div>
  );

  return (
    <div className="w-full flex flex-col gap-4">
      <div className={isLandingPage ? "flex flex-col gap-4" : "grid grid-cols-2 gap-4"}>
        {/* AI Mode Stats */}
        <Card className={`p-4 border-indigo-500/10 ${gameMode === 'Single' || isLandingPage ? 'border-indigo-500/40 bg-indigo-500/5' : 'opacity-60 grayscale'}`}>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
            <div className="flex items-center gap-2">
              <Cpu size={14} className="text-indigo-400" />
              <span className="text-xs font-black uppercase tracking-widest text-white/80">AI Mastery</span>
            </div>
            {isLandingPage && <span className="text-[10px] font-bold text-indigo-400/50">VS ADVANCED AI</span>}
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Counter value={singlePlayerScores.wins} label="Wins" color="text-cyan-400" />
            <Counter value={singlePlayerScores.losses} label="Losses" color="text-fuchsia-400" />
            <Counter value={singlePlayerScores.draws} label="Draws" color="text-white" />
          </div>
        </Card>

        {/* PvP Mode Stats */}
        <Card className={`p-4 border-fuchsia-500/10 ${gameMode === 'Multi' || isLandingPage ? 'border-fuchsia-500/40 bg-fuchsia-500/5' : 'opacity-60 grayscale'}`}>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
            <div className="flex items-center gap-2">
              <Users size={14} className="text-fuchsia-400" />
              <span className="text-xs font-black uppercase tracking-widest text-white/80">PvP Combat</span>
            </div>
            {isLandingPage && <span className="text-[10px] font-bold text-fuchsia-400/50">LOCAL MULTIPLAYER</span>}
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Counter value={multiPlayerScores.p1Wins} label="P1" color="text-cyan-400" />
            <Counter value={multiPlayerScores.p2Wins} label="P2" color="text-fuchsia-400" />
            <Counter value={multiPlayerScores.draws} label="Draws" color="text-white" />
          </div>
        </Card>
      </div>
    </div>
  );
}
