'use client';

import { useRef, useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';
import { useIsMobile } from './useIsMobile';

interface TiltOptions {
  maxAngle?: number;
  perspective?: number;
  scale?: number;
  enabled?: boolean;
}

interface TiltState {
  rotateX: number;
  rotateY: number;
  style: Record<string, string | number>;
  ref: React.RefObject<HTMLDivElement>;
}

/**
 * Hook for 3D tilt effect on hover
 * Returns style object to apply to the element
 */
export function useTilt(options: TiltOptions = {}): TiltState {
  const {
    maxAngle = 8,
    perspective = 1000,
    scale = 1.02,
    enabled = true,
  } = options;

  const [state, setState] = useState<TiltState>({
    rotateX: 0,
    rotateY: 0,
    style: {},
    ref: { current: null },
  });
  const elementRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  useEffect(() => {
    const element = elementRef.current;
    if (!element || !enabled || reducedMotion || isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) / (rect.width / 2);
      const deltaY = (e.clientY - centerY) / (rect.height / 2);

      const rotateY = deltaX * maxAngle;
      const rotateX = -deltaY * maxAngle;

      setState({
        rotateX,
        rotateY,
        style: {
          transform: `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        },
        ref: elementRef,
      });
    };

    const handleMouseLeave = () => {
      setState({
        rotateX: 0,
        rotateY: 0,
        style: {
          transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
          transformStyle: 'preserve-3d',
          transition: 'transform 0.3s ease-out',
        },
        ref: elementRef,
      });
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled, maxAngle, perspective, scale, reducedMotion, isMobile]);

  return { ...state, ref: elementRef };
}