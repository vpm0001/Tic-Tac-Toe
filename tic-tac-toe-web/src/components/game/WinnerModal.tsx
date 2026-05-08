import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

interface WinnerModalProps {
  winner: string | null;
  onRestart: () => void;
}

export function WinnerModal({ winner, onRestart }: WinnerModalProps) {
  return (
    <AnimatePresence>
      {winner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-sm"
          >
            <Card className="text-center p-10 border-indigo-500/50" glow>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="mb-6 inline-block"
              >
                {winner === 'Draw' ? (
                  <div className="text-6xl mb-2">🤝</div>
                ) : (
                  <div className="text-6xl mb-2">🏆</div>
                )}
              </motion.div>
              
              <h2 className="text-3xl font-black text-white mb-2 tracking-tight">
                {winner === 'Draw' ? "It's a Tie!" : `${winner} Wins!`}
              </h2>
              <p className="text-white/60 mb-8 font-medium">
                {winner === 'Draw' ? "Great match! No one gave up." : "Outstanding performance!"}
              </p>
              
              <Button 
                variant="neon" 
                className="w-full" 
                size="lg"
                onClick={onRestart}
              >
                Play Again
              </Button>
            </Card>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
