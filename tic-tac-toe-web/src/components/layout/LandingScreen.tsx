'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Users, Cpu, Trophy, User, Hash } from 'lucide-react';
import { Scoreboard } from '@/components/game/Scoreboard';

interface LandingScreenProps {
  onStart: (mode: 'Single' | 'Multi') => void;
  singlePlayerScores: { wins: number; losses: number; draws: number };
  multiPlayerScores: { p1Wins: number; p2Wins: number; draws: number };
  playerNames: { single: string; pvp1: string; pvp2: string };
}

export function LandingScreen({ onStart, singlePlayerScores, multiPlayerScores, playerNames }: LandingScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 w-full h-full max-w-6xl mx-auto px-6 py-4"
    >
      {/* Left Section: Main Menu */}
      <div className="flex flex-col items-center lg:items-start text-center lg:text-left flex-1 max-w-md">
        <motion.div
          animate={{ 
            filter: ["drop-shadow(0 0 10px rgba(79,70,229,0.3))", "drop-shadow(0 0 30px rgba(79,70,229,0.6))", "drop-shadow(0 0 10px rgba(79,70,229,0.3))"]
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mb-8"
        >
          <h1 className="text-7xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 tracking-tighter leading-none">
            TIC<br />TAC<br />TOE
          </h1>
          <div className="h-2 w-24 bg-indigo-500 mt-4 rounded-full shadow-[0_0_15px_rgba(79,70,229,0.8)] lg:ml-1" />
        </motion.div>

        <p className="text-white/40 font-medium mb-10 tracking-widest uppercase text-[10px] lg:ml-1">
          Premium Gaming Interface &bull; Lobby
        </p>

        <div className="flex flex-col gap-4 w-full max-w-[320px]">
          <Button 
            variant="primary" 
            size="lg" 
            className="group w-full"
            onClick={() => onStart('Single')}
          >
            <Cpu className="mr-3 group-hover:rotate-12 transition-transform" size={20} />
            Single Player
          </Button>
          <Button 
            variant="secondary" 
            size="lg" 
            className="group w-full"
            onClick={() => onStart('Multi')}
          >
            <Users className="mr-3 group-hover:scale-110 transition-transform" size={20} />
            Local PvP
          </Button>
        </div>
      </div>

      {/* Right Section: Scoreboard Panel */}
      <div className="flex-1 w-full max-w-md">
        <div className="mb-6 flex items-center justify-between px-2">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-white/30">Global Statistics</h3>
            <Trophy size={14} className="text-indigo-500/50" />
        </div>
        
        <div className="flex flex-col gap-6">
            <Scoreboard 
                singlePlayerScores={singlePlayerScores}
                multiPlayerScores={multiPlayerScores}
                playerNames={playerNames}
                gameMode="Single" // Both visible on landing, style handles prominence
                isLandingPage
            />
        </div>
      </div>
    </motion.div>
  );
}
