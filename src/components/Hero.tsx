'use client';

import { motion } from 'framer-motion';
import { Download, ChevronDown } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { Button } from '@/components/ui/Button';
import { withBasePath } from '@/lib/withBasePath';

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  const taglineWords = siteConfig.tagline.split(' ');

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6">
      <div className="container-wide grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-6"
        >
          <motion.div variants={item} className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-bold tracking-widest uppercase">
              {siteConfig.role} · {siteConfig.location.toUpperCase()}
            </span>
          </motion.div>

          <motion.h1 variants={item} className="text-5xl md:text-7xl font-heading font-black leading-[1.1]">
            <span className="text-white block">{siteConfig.name.split(' ').slice(0, 2).join(' ')}</span>
            <span className="text-primary block">{siteConfig.name.split(' ').slice(2).join(' ')}</span>
          </motion.h1>

          <motion.div variants={item} className="flex flex-wrap gap-x-3 gap-y-1">
            {taglineWords.map((word, i) => (
              <span key={i} className="text-2xl md:text-3xl font-heading font-bold text-white/60">
                {word}
              </span>
            ))}
          </motion.div>

          <motion.p variants={item} className="text-lg md:text-xl text-white/40 max-w-xl font-body leading-relaxed">
            Entry-level Data Scientist skilled in Python, SQL, predictive modelling and Excel VBA automation.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-4 pt-4">
            <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="primary" size="lg" className="gap-2">
                <Download size={18} />
                Download Resume
              </Button>
            </a>
            <a href="#projects">
              <Button variant="secondary" size="lg">
                View Projects
              </Button>
            </a>
            <a href="#contact">
              <Button variant="ghost" size="lg">
                Contact Me
              </Button>
            </a>
          </motion.div>
        </motion.div>

        {/* Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto lg:ml-auto group"
        >
          <div className="relative w-64 md:w-80 aspect-[3/4] rounded-2xl overflow-hidden glow-ring z-10 transition-transform duration-500 group-hover:scale-[1.02]">
            <img
              src={withBasePath('/images/hero-portrait.jpg')}
              alt={`Portrait of ${siteConfig.name}`}
              className="w-full h-full object-cover object-[center_25%]"
              loading="eager"
            />
            {/* HUD Corner Accents */}
            <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-primary/60 rounded-tl-md" />
            <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-primary/60 rounded-tr-md" />
            <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-primary/60 rounded-bl-md" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-primary/60 rounded-br-md" />
          </div>

          {/* Decorative Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-primary/20 rounded-2xl scale-110 -z-10 group-hover:scale-125 transition-transform duration-1000 animate-glow-pulse" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-accent-purple/20 rounded-2xl scale-125 -z-10 group-hover:scale-150 transition-transform duration-1000 delay-200" />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">Scroll to explore</span>
        <ChevronDown size={20} />
      </motion.div>
    </div>
  );
}