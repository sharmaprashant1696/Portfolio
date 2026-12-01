'use client';

import { motion } from 'framer-motion';
import { siteConfig } from '@/data/site';
import { GraduationCap, Award } from 'lucide-react';

export default function Education() {
  return (
    <section className="relative" aria-labelledby="education-heading">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
      >
        <h2 id="education-heading" className="text-2xl md:text-3xl font-heading font-bold mb-8">
          <span className="text-primary">Education</span>
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent" />

          <div className="space-y-8">
            {siteConfig.education.map((edu, i) => (
              <EducationCard key={i} edu={edu} index={i} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function EducationCard({ edu, index }: { edu: typeof siteConfig.education[0]; index: number }) {
  const isCourse = index === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative pl-16"
    >
      {/* Timeline dot */}
      <div className="absolute left-[-4px] top-4 w-8 h-8 rounded-full border-2 flex items-center justify-center">
        <div
          className={`w-3 h-3 rounded-full ${
            isCourse ? 'bg-primary' : 'bg-accent-purple'
          }`}
        />
      </div>

      {/* Card */}
      <motion.div
        className="glass-panel p-6 hover:border-primary/30 transition-colors"
        whileHover={{ x: 4 }}
      >
        <div className="flex items-start gap-4">
          <div
            className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
            style={{
              background: isCourse ? 'rgba(0, 212, 255, 0.1)' : 'rgba(139, 92, 246, 0.1)',
              borderColor: isCourse ? 'rgba(0, 212, 255, 0.3)' : 'rgba(139, 92, 246, 0.3)',
            }}
          >
            {isCourse ? <GraduationCap size={22} className="text-primary" /> : <Award size={22} className="text-accent-purple" />}
          </div>

          <div className="flex-1">
            <h3 className="font-heading text-lg font-bold text-white">{edu.title}</h3>
            {edu.institution && (
              <p className="text-primary text-sm font-body mt-1">{edu.institution}</p>
            )}
            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-white/50 font-mono">
              {edu.startDate && <span>{edu.startDate}</span>}
              {edu.startDate && edu.endDate && <span>–</span>}
              {edu.endDate && <span>{edu.endDate}</span>}
            </div>
            <p className="text-white/60 text-sm font-body mt-3 leading-relaxed">{edu.description}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}