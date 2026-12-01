'use client';

import { motion } from 'framer-motion';
import { siteConfig } from '@/data/site';
import { Counter } from '@/components/ui/Counter';
import { withBasePath } from '@/lib/withBasePath';

export default function About() {
  const summaryParts = [
    'Entry-level Data Scientist with a 3-month data science internship at Madrid Software and a completed data science course (July 2025 – March 2026).',
    'Strong foundation in data cleaning, exploratory data analysis, feature engineering and predictive modeling using Python, SQL and Excel with VBA automation, with data visualization in Power BI, Tableau and Python.',
    siteConfig.aiStatement,
  ];

  return (
    <section className="container-wide" aria-labelledby="about-heading">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl"
      >
        <h2 id="about-heading" className="text-3xl md:text-4xl font-heading font-bold mb-8">
          <span className="text-primary">About</span> <span className="text-white">Me</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Portrait with HUD frame */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[3/2] md:aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src={withBasePath('/images/about-portrait.jpg')}
                alt={`Studio portrait of ${siteConfig.name}, a data scientist, wearing glasses and a navy shirt.`}
                className="w-full h-full object-cover object-[50%_30%]"
                loading="lazy"
              />
              {/* HUD Corners */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary/60 rounded-tl-lg" />
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary/60 rounded-tr-lg" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary/60 rounded-bl-lg" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary/60 rounded-br-lg" />
              </div>
            </div>
          </motion.div>

          {/* Text + Facts + Counters */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            <div className="space-y-6 text-white/70 leading-relaxed font-body text-base md:text-lg">
              {summaryParts.map((part, i) => (
                <p key={i}>{part}</p>
              ))}
            </div>

            {/* Fact List */}
            <dl className="grid grid-cols-2 gap-4 md:grid-cols-3 text-sm">
              {siteConfig.aboutFacts.map((fact, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <dt className="text-white/40 font-mono text-xs tracking-wider uppercase">
                    {fact.label}
                  </dt>
                  <dd className="text-white font-body">{fact.value}</dd>
                </div>
              ))}
            </dl>

            {/* Counters */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-4 border-t border-white/10">
              {siteConfig.counters.map((counter, i) => (
                <Counter key={i} {...counter} delay={i * 0.1} />
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}