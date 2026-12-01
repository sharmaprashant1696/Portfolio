'use client';

import { forwardRef, HTMLAttributes } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface CardOwnProps {
  variant?: 'default' | 'glass' | 'holographic';
  hover?: boolean;
}

type CardProps = CardOwnProps & Omit<HTMLAttributes<HTMLDivElement>, 'style' | 'children'> & {
  children: React.ReactNode;
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'default',
      hover = false,
      children,
      className = '',
      ...props
    },
    ref
  ) => {
    const variants = {
      default: 'bg-dark-card border border-dark-border',
      glass: 'bg-dark-card/50 backdrop-blur-md border border-white/10',
      holographic: 'relative bg-dark-card/50 backdrop-blur-md border border-primary/20 before:absolute before:inset-0 before:bg-gradient-to-br before:from-primary/10 before:to-transparent before:rounded-lg before:z-[-1]',
    };

    return (
      <motion.div
        ref={ref}
        className={`${variants[variant]} rounded-xl overflow-hidden ${className}`}
        whileHover={hover ? { y: -4, boxShadow: '0 20px 40px rgba(0, 212, 255, 0.15)' } : undefined}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = 'Card';