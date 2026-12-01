'use client';

import { motion } from 'framer-motion';
import { siteConfig } from '@/data/site';
import { ExternalLink, Award } from 'lucide-react';
import { useTilt } from '@/hooks/useTilt';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { isValidHttpsUrl } from '@/data/site';
import { Card } from '@/components/ui/Card';

// SVG pattern for holographic background
const holographicPattern = "data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300D4FF' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E";

export default function Certifications() {
  return (
    <section className="relative" aria-labelledby="certifications-heading">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
      >
        <h2 id="certifications-heading" className="text-2xl md:text-3xl font-heading font-bold mb-8">
          <span className="text-primary">IBM</span> <span className="text-white">Certifications</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {siteConfig.certifications.map((cert, i) => (
            <CertificationCard key={cert.title} cert={cert} index={i} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function CertificationCard({ cert, index }: { cert: typeof siteConfig.certifications[0]; index: number }) {
  const reducedMotion = useReducedMotion();
  const { ref, style } = useTilt({ enabled: !reducedMotion });

  return (
    <motion.div
      ref={ref}
      style={style}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="perspective-1000"
    >
      <Card variant="holographic" hover className="group relative h-full flex flex-col overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent-purple/5" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("${holographicPattern}")` }} />

        <div className="relative z-10 p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#0F62FE] flex items-center justify-center">
              <Award size={20} className="text-white" />
            </div>
            <div>
              <p className="text-[10px] font-mono text-primary uppercase tracking-wider">Issued by</p>
              <p className="font-bold text-white text-sm">IBM</p>
            </div>
          </div>

          <h3 className="font-heading text-lg font-bold text-white mb-4 leading-snug flex-1">
            {cert.title}
          </h3>

          {isValidHttpsUrl(cert.credlyUrl) && (
            <a
              href={cert.credlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 w-full justify-center px-4 py-2.5 bg-[#0F62FE] hover:bg-[#0052CC] text-white font-mono text-sm rounded-lg transition-colors"
            >
              <ExternalLink size={14} />
              View Certificate
            </a>
          )}
        </div>

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-primary/30 rounded-tl-lg" />
          <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-primary/30 rounded-br-lg" />
        </div>
      </Card>
    </motion.div>
  );
}