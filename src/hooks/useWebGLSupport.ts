'use client';

import { useEffect, useState } from 'react';

/**
 * Hook to detect WebGL support
 * Returns true if WebGL is available
 */
export function useWebGLSupport(): boolean {
  const [webglSupport, setWebglSupport] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window === 'undefined') return;

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      setWebglSupport(!!gl);
    } catch {
      setWebglSupport(false);
    }
  }, []);

  // Return true during SSR to avoid hydration mismatch (assume WebGL is available)
  if (!mounted) return true;
  return webglSupport;
}