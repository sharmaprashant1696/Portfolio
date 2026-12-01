'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { Button } from '@/components/ui/Button';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(siteConfig.sections.map(s => s.id));

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-dark/80 backdrop-blur-lg border-b border-white/10 py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="container-wide flex items-center justify-between px-6">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:border-primary transition-colors">
            <span className="font-heading font-bold text-primary text-xl">P</span>
          </div>
          <span className="font-heading font-bold text-white hidden sm:block">SHARMA</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {siteConfig.sections.map((section) => (
            <a
              key={section.id}
              href={section.href}
              className={`text-sm font-mono tracking-wider transition-colors hover:text-primary ${
                activeSection === section.id ? 'text-primary' : 'text-white/60'
              }`}
            >
              {section.label.toUpperCase()}
            </a>
          ))}
          <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="resume" size="sm" className="gap-2">
              <Download size={14} />
              RESUME
            </Button>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white hover:text-primary transition-colors"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-dark lg:hidden flex flex-col pt-24 px-8"
          >
            <div className="flex flex-col gap-6">
              {siteConfig.sections.map((section) => (
                <a
                  key={section.id}
                  href={section.href}
                  className={`text-2xl font-heading font-bold tracking-tight transition-colors ${
                    activeSection === section.id ? 'text-primary' : 'text-white'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {section.label}
                </a>
              ))}
              <hr className="border-white/10" />
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
              >
                <Button variant="primary" className="w-full gap-2">
                  <Download size={18} />
                  Download Resume
                </Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}