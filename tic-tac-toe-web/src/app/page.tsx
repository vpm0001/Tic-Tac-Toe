'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '@/hooks/useGame';
import { Board } from '@/components/game/Board';
import { Scoreboard } from '@/components/game/Scoreboard';
import { WinnerModal } from '@/components/game/WinnerModal';
import { PlayerBadge } from '@/components/game/PlayerBadge';
import { LandingScreen } from '@/components/layout/LandingScreen';
import { BackgroundEffects } from '@/components/effects/BackgroundEffects';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, RefreshCw, RotateCcw, Trash2 } from 'lucide-react';

export default function Home() {
  const [gameState, setGameState] = useState<'landing' | 'playing'>('landing');
  const {
    board,
    isXNext,
    winner,
    winningLine,
    gameMode,
    difficulty,
    playerSymbol,
    singlePlayerScores,
    multiPlayerScores,
    playerNames,
    isAiThinking,
    setGameMode,
    setDifficulty,
    setPlayerNames,
    handleMove,
    resetGame,
    resetScores
  } = useGame();

  const startGame = (mode: 'Single' | 'Multi') => {
    setGameMode(mode);
    setGameState('playing');
    resetGame();
  };

  return (
    <main className="relative h-screen w-full overflow-hidden text-white selection:bg-indigo-500/30 flex flex-col items-center">
      <BackgroundEffects />

      <div className="flex-1 w-full max-w-6xl px-4 py-4 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {gameState === 'landing' ? (
            <LandingScreen 
              key="landing" 
              onStart={startGame} 
              singlePlayerScores={singlePlayerScores}
              multiPlayerScores={multiPlayerScores}
              playerNames={playerNames}
            />
          ) : (
            <motion.div
              key="game"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full h-full flex flex-col items-center gap-4 lg:gap-8 justify-between max-h-[900px] max-w-4xl mx-auto"
            >
              {/* Header Controls */}
              <div className="w-full flex items-center justify-between">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setGameState('landing')}
                  className="text-white/40 hover:text-white"
                >
                  <ArrowLeft size={16} className="mr-2" /> Back
                </Button>
                
                {gameMode === 'Single' && (
                  <div className="flex gap-1 p-1 bg-white/5 rounded-lg border border-white/10">
                    {(['Easy', 'Medium', 'Hard'] as const).map((d) => (
                      <button
                        key={d}
                        onClick={() => setDifficulty(d)}
                        className={`px-3 py-1 rounded-md text-[10px] font-black tracking-tighter transition-all ${
                          difficulty === d 
                            ? 'bg-indigo-600 text-white shadow-[0_0_10px_rgba(79,70,229,0.4)]' 
                            : 'text-white/30 hover:text-white'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                )}

                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={resetScores} 
                  className="text-white/20 hover:text-red-400"
                >
                  <Trash2 size={14} className="mr-2" /> Reset
                </Button>
              </div>

              {/* Player Turn Info */}
              <div className="flex items-center gap-4 w-full justify-center">
                <PlayerBadge 
                  name={gameMode === 'Single' ? playerNames.single : playerNames.pvp1}
                  symbol="X"
                  isTurn={isXNext}
                  onNameChange={(newName) => setPlayerNames(prev => ({ 
                    ...prev, 
                    [gameMode === 'Single' ? 'single' : 'pvp1']: newName 
                  }))}
                />
                
                <div className="flex flex-col items-center">
                   <div className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">VS</div>
                   {isAiThinking && (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="mt-1"
                    >
                      <RefreshCw size={14} className="text-indigo-400" />
                    </motion.div>
                  )}
                </div>

                <PlayerBadge 
                  name={gameMode === 'Single' ? 'Advanced AI' : playerNames.pvp2}
                  isAi={gameMode === 'Single'}
                  symbol="O"
                  isTurn={!isXNext}
                  onNameChange={(newName) => setPlayerNames(prev => ({ ...prev, pvp2: newName }))}
                />
              </div>

              {/* Board Section */}
              <div className="relative flex-1 flex items-center justify-center w-full max-h-[400px] lg:max-h-[500px]">
                <Board 
                  board={board} 
                  onMove={handleMove} 
                  winningLine={winningLine}
                  disabled={isAiThinking || !!winner}
                />
              </div>

              {/* Footer Controls */}
              <div className="flex items-center gap-4 pb-4">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={resetGame}
                  className="flex items-center gap-2 border-white/10 text-white/60"
                >
                  <RotateCcw size={16} /> Quick Reset
                </Button>
              </div>

              <WinnerModal winner={winner} onRestart={resetGame} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className="w-full py-3 text-center pointer-events-none opacity-20">
        <p className="text-[8px] text-white uppercase tracking-[0.5em] font-black">
          Premium Gaming Interface &bull; V2.0
        </p>
      </footer>
    </main>
  );
}
