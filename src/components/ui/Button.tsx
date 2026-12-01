'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { motion } from 'framer-motion';

type ButtonOwnProps = {
  variant?: 'primary' | 'secondary' | 'ghost' | 'resume';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  children: React.ReactNode;
};

type ButtonProps = ButtonOwnProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'style'>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      children,
      className = '',
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles = `
      inline-flex items-center justify-center gap-2 font-mono text-sm font-medium
      rounded-lg transition-all duration-300
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary
      focus-visible:ring-offset-2 focus-visible:ring-offset-dark
      disabled:opacity-50 disabled:cursor-not-allowed
    `;

    const variants = {
      primary: `
        bg-primary text-dark border border-primary/30
        hover:bg-primary/90 hover:border-primary hover:shadow-[0_0_30px_rgba(0,212,255,0.4)]
        active:scale-[0.98]
        shadow-[0_0_20px_rgba(0,212,255,0.2)]
      `,
      secondary: `
        bg-dark-tertiary text-white border border-dark-border
        hover:bg-dark-card hover:border-primary/50
        active:scale-[0.98]
      `,
      ghost: `
        bg-transparent text-white/80 border border-transparent
        hover:text-white hover:bg-white/5
        active:scale-[0.98]
      `,
      resume: `
        bg-dark-card text-white border border-dark-border
        hover:bg-dark-tertiary hover:border-primary/50
        active:scale-[0.98]
      `,
    };

    const sizes = {
      sm: 'px-4 py-2 text-xs',
      md: 'px-6 py-3 text-sm',
      lg: 'px-8 py-4 text-base',
    };

    const loadingVariants = {
      initial: { opacity: 1 },
      animate: { opacity: [1, 0.5, 1] },
      transition: { duration: 1, repeat: Infinity, ease: 'easeInOut' },
    };

    return (
      <motion.button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        disabled={disabled || isLoading}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {isLoading && (
          <motion.span
            className="flex items-center gap-1"
            animate="animate"
            initial="initial"
            variants={loadingVariants}
          >
            <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Sending...</span>
          </motion.span>
        )}
        {!isLoading && <span>{children}</span>}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';