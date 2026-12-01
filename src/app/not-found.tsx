import { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: `404 — ${siteConfig.seo.title}`,
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark px-6">
      <div className="text-center max-w-md">
        <h1 className="font-heading font-bold text-6xl md:text-8xl text-primary mb-4">404</h1>
        <p className="text-white/60 font-body text-lg mb-8">The page you're looking for doesn't exist.</p>
        <Link
          href="#home"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-dark font-mono font-medium rounded-lg transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}