'use client';

import { useMemo } from 'react';

/**
 * Client-side helper to prefix paths with the base path
 * Used for assets, images, and internal links
 */
export function useBasePath() {
  const basePath = useMemo(() => {
    if (typeof window === 'undefined') return '';
    // Get base path from a meta tag or data attribute
    const meta = document.querySelector('meta[name="next-base-path"]');
    return meta?.getAttribute('content') || '';
  }, []);

  return (path: string): string => {
    if (!basePath) return path;
    if (path.startsWith('http') || path.startsWith('//')) return path;
    return `${basePath}${path}`;
  };
}

/**
 * Server-side version for use in components that don't have access to window
 * Reads from process.env.NEXT_PUBLIC_BASE_PATH at build time
 */
export function getBasePath(): string {
  return process.env.NEXT_PUBLIC_BASE_PATH || '';
}

export function withBasePath(path: string): string {
  const basePath = getBasePath();
  if (!basePath) return path;
  if (path.startsWith('http') || path.startsWith('//')) return path;
  return `${basePath}${path}`;
}