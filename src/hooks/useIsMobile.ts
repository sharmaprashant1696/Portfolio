'use client';

import { useEffect, useState } from 'react';

/**
 * Hook to detect mobile viewport
 * Returns true if viewport width is less than 768px
 */
export function useIsMobile(breakpoint = 768): boolean {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window === 'undefined') return;

    const checkMobile = () => {
      setIsMobile(window.innerWidth < breakpoint);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [breakpoint]);

  // Return false during SSR to avoid hydration mismatch
  if (!mounted) return false;
  return isMobile;
}