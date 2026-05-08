import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}

export function Card({ children, className, glow = false }: CardProps) {
  return (
    <div
      className={cn(
        'relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 overflow-hidden',
        glow && 'shadow-[0_0_30px_rgba(79,70,229,0.15)] border-indigo-500/30',
        className
      )}
    >
      {/* Decorative gradient blur */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-600/10 blur-[80px] pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-cyan-600/10 blur-[80px] pointer-events-none" />
      
      <div className="relative z-10">{children}</div>
    </div>
  );
}
