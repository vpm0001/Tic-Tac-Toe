import * as React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'neon';
  size?: 'sm' | 'md' | 'lg';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-[0_0_15px_rgba(79,70,229,0.4)]',
      secondary: 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-md border border-white/20',
      outline: 'bg-transparent border-2 border-indigo-500 text-indigo-400 hover:bg-indigo-500/10',
      ghost: 'bg-transparent hover:bg-white/5 text-white/70 hover:text-white',
      neon: 'bg-transparent border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/20 shadow-[0_0_10px_rgba(6,182,212,0.2)] hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-shadow duration-300',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-6 py-3 text-base font-semibold',
      lg: 'px-8 py-4 text-lg font-bold uppercase tracking-wider',
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          'relative inline-flex items-center justify-center rounded-xl transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none overflow-hidden group',
          variants[variant],
          sizes[size],
          className
        )}
        {...(props as any)}
      >
        <span className="relative z-10">{props.children}</span>
        {variant === 'neon' && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
        )}
      </motion.button>
    );
  }
);
Button.displayName = 'Button';

export { Button };
