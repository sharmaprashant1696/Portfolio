'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig, isValidHttpsUrl, SkillItem } from '@/data/site';
import { withBasePath } from '@/lib/withBasePath';
import { Card } from '@/components/ui/Card';

// Simple icon map for concepts and logos without simple-icons
const iconMap: Record<string, React.ReactNode> = {
  'Data Cleaning': <path d="M3 12h18M3 6h18M3 18h18M12 6v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  'Feature Engineering': <path d="M12 3v18M3 12h18M7 8l5 5-5 5M17 8l-5 5 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  'Exploratory Data Analysis (EDA)': <path d="M18 20V10M12 20V4M6 20v-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  'Predictive Modelling': <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  'Regression': <path d="M3 18c0-2 2-3 4-3s4 1 6 1 4-1 6-1 4 1 4 3M12 3v15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  'Classification': <path d="M16 21l-8-8 8-8M21 21l-8-8 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  'Model Evaluation': <path d="M12 20h9M12 12h9M12 4h9M4 4v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  'Pivot Tables': <path d="M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  'Power Query': <path d="M12 3v18M3 12h18M12 3l4 4M8 7l4 4M16 7l-4 4M20 7l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  'VBA': <span className="text-xs font-bold tracking-tight">VBA</span>,
  'Excel Macros': <span className="text-xs font-bold tracking-tight">XLM</span>,
  'OpenCode': <span className="text-xs font-bold tracking-tight">OC</span>,
  'Wan 2.1 / 2.2': <span className="text-xs font-bold tracking-tight">WAN</span>,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  const categories = siteConfig.skills;

  return (
    <section className="container-wide" aria-labelledby="skills-heading">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        className="max-w-7xl"
      >
        <header className="mb-12">
          <h2 id="skills-heading" className="text-3xl md:text-4xl font-heading font-bold">
            <span className="text-primary">Technical</span> <span className="text-white">Skills</span>
          </h2>
          <p className="text-white/50 mt-2 font-body">
            Interactive technology ecosystem — hover for details, click to explore
          </p>
        </header>

        {/* Category Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-10 justify-center"
          role="tablist"
          aria-label="Skill categories"
        >
          {categories.map((cat, i) => (
            <motion.button
              key={cat.category}
              role="tab"
              aria-selected={activeCategory === i}
              aria-controls={`panel-${cat.category}`}
              id={`tab-${cat.category}`}
              onClick={() => setActiveCategory(i)}
              className={`px-5 py-2.5 rounded-full text-sm font-mono transition-all duration-300 ${
                activeCategory === i
                  ? 'bg-primary/20 text-primary border border-primary/30 shadow-[0_0_15px_rgba(0,212,255,0.2)]'
                  : 'bg-dark-card text-white/60 border border-dark-border hover:text-primary hover:border-primary/30'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {cat.category}
            </motion.button>
          ))}
        </div>

        {/* Panels */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            id={`panel-${categories[activeCategory].category}`}
            role="tabpanel"
            aria-labelledby={`tab-${categories[activeCategory].category}`}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {categories[activeCategory].items.map((skill, idx) => (
                <SkillCard key={`${activeCategory}-${skill.name}`} skill={skill} index={idx} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function SkillCard({ skill, index }: { skill: SkillItem; index: number }) {
  const logoUrl = skill.slug ? `https://cdn.simpleicons.org/${skill.slug}` : null;

  return (
    <Card variant="glass" hover className="group relative overflow-hidden p-5 flex flex-col h-full">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10 flex items-start gap-4">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05, duration: 0.3 }}
          className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-dark-card border border-white/10 group-hover:border-primary/50 transition-colors"
        >
          {skill.slug && isValidHttpsUrl(logoUrl || '') ? (
            <img
              src={withBasePath(logoUrl!)}
              alt={`${skill.name} logo`}
              className="w-7 h-7 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <div className="w-7 h-7 flex items-center justify-center text-primary font-mono text-sm">
              {iconMap[skill.name] ? (
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                  {iconMap[skill.name]}
                </svg>
              ) : (
                skill.name.split(' ').map(w => w[0]).join('').slice(0, 3)
              )}
            </div>
          )}
        </motion.div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-heading font-semibold text-white truncate">{skill.name}</h3>
          <p className="text-sm text-white/50 font-body mt-1 leading-relaxed">{skill.description}</p>
        </div>
      </div>

      {/* Glowing Border on Hover */}
      <div className="absolute inset-0 border rounded-xl border-transparent group-hover:border-primary/50 transition-colors pointer-events-none" />
    </Card>
  );
}