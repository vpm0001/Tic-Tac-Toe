import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit2, Check, User, Cpu } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PlayerBadgeProps {
  name: string;
  isAi?: boolean;
  isTurn?: boolean;
  symbol: 'X' | 'O';
  onNameChange?: (newName: string) => void;
  className?: string;
}

export function PlayerBadge({ name, isAi, isTurn, symbol, onNameChange, className }: PlayerBadgeProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(name);

  const handleSubmit = () => {
    if (tempName.trim()) {
      onNameChange?.(tempName.trim());
    }
    setIsEditing(false);
  };

  return (
    <div className={cn(
      "relative flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-500",
      "bg-white/5 border border-white/10 backdrop-blur-md",
      isTurn && (symbol === 'X' ? "border-cyan-500/50 bg-cyan-500/5 shadow-[0_0_20px_rgba(34,211,238,0.1)]" : "border-fuchsia-500/50 bg-fuchsia-500/5 shadow-[0_0_20px_rgba(232,121,249,0.1)]"),
      className
    )}>
      <div className={cn(
        "w-10 h-10 rounded-lg flex items-center justify-center font-black text-xl",
        symbol === 'X' ? "text-cyan-400 bg-cyan-400/10" : "text-fuchsia-400 bg-fuchsia-400/10"
      )}>
        {symbol}
      </div>

      <div className="flex flex-col min-w-[100px]">
        <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-0.5 flex items-center gap-1">
          {isAi ? <Cpu size={10} /> : <User size={10} />}
          {isAi ? "AI Agent" : "Player"}
        </div>
        
        {isEditing && !isAi ? (
          <div className="flex items-center gap-2">
            <input
              autoFocus
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              onBlur={handleSubmit}
              className="bg-white/10 border-none outline-none text-sm font-bold text-white w-24 rounded px-1"
            />
            <button onClick={handleSubmit} className="text-cyan-400 hover:text-white transition-colors">
              <Check size={14} />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 group">
            <span className="text-sm font-bold text-white truncate max-w-[120px]">
              {isAi ? "Advanced AI" : name}
            </span>
            {!isAi && (
              <button 
                onClick={() => { setIsEditing(true); setTempName(name); }}
                className="opacity-0 group-hover:opacity-100 text-white/20 hover:text-white transition-all"
              >
                <Edit2 size={12} />
              </button>
            )}
          </div>
        )}
      </div>

      {isTurn && (
        <motion.div
          layoutId="turn-glow"
          className="absolute -inset-[1px] rounded-xl border border-inherit pointer-events-none"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
    </div>
  );
}
