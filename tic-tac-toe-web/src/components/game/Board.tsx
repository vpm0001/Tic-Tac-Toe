'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cell } from './Cell';
import { Player } from '@/types/game';

interface BoardProps {
  board: Player[];
  onMove: (index: number) => void;
  winningLine: number[] | null;
  disabled?: boolean;
}

export function Board({ board, onMove, winningLine, disabled }: BoardProps) {
  const container = {
    hidden: { opacity: 0, scale: 0.9 },
    show: {
      opacity: 1,
      scale: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="relative grid grid-cols-3 gap-4 w-full max-w-[400px] aspect-square"
    >
      {board.map((cell, i) => (
        <Cell
          key={i}
          value={cell}
          onClick={() => onMove(i)}
          isWinningCell={winningLine?.includes(i)}
          disabled={disabled}
        />
      ))}
      
      {/* Decorative background glow */}
      <div className="absolute inset-0 -z-10 bg-indigo-500/5 blur-[100px] rounded-full" />
    </motion.div>
  );
}
