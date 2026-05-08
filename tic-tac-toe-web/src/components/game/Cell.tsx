'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Player } from '@/types/game';

interface CellProps {
  value: Player;
  onClick: () => void;
  isWinningCell?: boolean;
  disabled?: boolean;
}

export function Cell({ value, onClick, isWinningCell, disabled }: CellProps) {
  return (
    <motion.button
      whileHover={!disabled && !value ? { scale: 0.95, backgroundColor: 'rgba(255, 255, 255, 0.05)' } : {}}
      whileTap={!disabled && !value ? { scale: 0.9 } : {}}
      onClick={onClick}
      disabled={disabled || !!value}
      className={cn(
        'relative aspect-square rounded-xl flex items-center justify-center transition-all duration-300',
        'bg-white/5 backdrop-blur-sm border border-white/10',
        'hover:border-white/20',
        isWinningCell && 'bg-indigo-500/20 border-indigo-500/50 shadow-[0_0_20px_rgba(79,70,229,0.3)]'
      )}
    >
      <AnimatePresence mode="wait">
        {value === 'X' && (
          <motion.svg
            key="X"
            viewBox="0 0 100 100"
            className="w-1/2 h-1/2 stroke-cyan-400 stroke-[12] fill-none drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
            initial={{ pathLength: 0, opacity: 0, scale: 0.5, rotate: -45 }}
            animate={{ pathLength: 1, opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <motion.path d="M 20 20 L 80 80" />
            <motion.path d="M 80 20 L 20 80" />
          </motion.svg>
        )}
        {value === 'O' && (
          <motion.svg
            key="O"
            viewBox="0 0 100 100"
            className="w-1/2 h-1/2 stroke-fuchsia-400 stroke-[12] fill-none drop-shadow-[0_0_8px_rgba(232,121,249,0.8)]"
            initial={{ pathLength: 0, opacity: 0, scale: 0.5 }}
            animate={{ pathLength: 1, opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <motion.circle cx="50" cy="50" r="35" />
          </motion.svg>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
