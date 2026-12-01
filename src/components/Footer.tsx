'use client';

import { motion } from 'framer-motion';
import { siteConfig } from '@/data/site';
import { Github, Linkedin, Mail, FileText } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-dark-secondary/50">
      <div className="container-wide py-12 px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
                <span className="font-heading font-bold text-primary text-xl">P</span>
              </div>
              <span className="font-heading font-bold text-white text-xl">SHARMA</span>
            </div>
            <p className="text-white/50 font-body text-sm max-w-xs">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center md:justify-start gap-6">
            {siteConfig.sections.map((section) => (
              <a
                key={section.id}
                href={section.href}
                className="text-sm font-mono text-white/60 hover:text-primary transition-colors"
              >
                {section.label}
              </a>
            ))}
          </nav>

          {/* Social & Resume */}
          <div className="flex flex-col gap-4 items-center md:items-end">
            <div className="flex gap-4">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-dark-card border border-white/10 flex items-center justify-center text-white/60 hover:text-primary hover:border-primary/30 transition-colors"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-dark-card border border-white/10 flex items-center justify-center text-white/60 hover:text-primary hover:border-primary/30 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="w-10 h-10 rounded-lg bg-dark-card border border-white/10 flex items-center justify-center text-white/60 hover:text-primary hover:border-primary/30 transition-colors"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>

            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 text-primary text-sm font-mono rounded-lg hover:bg-primary/20 transition-colors"
            >
              <FileText size={14} />
              Resume
            </a>

            <p className="text-[11px] font-mono text-white/30 uppercase tracking-wider">
              © {currentYear} {siteConfig.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}