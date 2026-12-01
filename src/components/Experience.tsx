'use client';

import { useEffect, useRef, forwardRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '@/data/site';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = timelineRef.current;
      if (!timeline) return;

      // Draw center line
      gsap.fromTo(
        timeline.querySelector('.timeline-line')!,
        { height: 0 },
        {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 1,
          },
        }
      );

      // Animate nodes
      const nodes = timeline.querySelectorAll('.timeline-node');
      nodes.forEach((node, i) => {
        gsap.fromTo(
          node,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            delay: i * 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: timeline,
              start: 'top 70%',
              end: 'bottom 30%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // Slide in cards
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { x: i % 2 === 0 ? -80 : 80, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: timeline,
              start: 'top 75%',
              end: 'bottom 25%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={timelineRef} className="container-wide relative" aria-labelledby="experience-heading">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        className="max-w-4xl"
      >
        <h2 id="experience-heading" className="text-3xl md:text-4xl font-heading font-bold mb-12 text-center">
          <span className="text-primary">Experience</span> <span className="text-white">Timeline</span>
        </h2>

        {/* Center Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent timeline-line" />

        <div className="relative space-y-16">
          {siteConfig.experience.map((job, i) => (
            <ExperienceCard
              key={i}
              job={job}
              index={i}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

interface ExperienceCardProps {
  job: typeof siteConfig.experience[0];
  index: number;
}

const ExperienceCard = forwardRef<HTMLDivElement, ExperienceCardProps>(
  ({ job, index }, ref) => (
    <motion.div
      ref={ref}
      className={`relative flex items-start gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-100px' }}
    >
      {/* Node */}
      <div className="relative z-10 flex-shrink-0 w-4 h-4 rounded-full bg-primary border-4 border-dark shadow-[0_0_0_4px_rgba(0,212,255,0.4)] timeline-node">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary animate-glow-pulse" />
      </div>

      {/* Card */}
      <motion.div
        className="flex-1 max-w-md glass-panel p-6"
        whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0, 212, 255, 0.1)' }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="px-2 py-1 text-xs font-mono bg-primary/10 text-primary border border-primary/20 rounded">
            {job.duration}
          </span>
        </div>
        <h3 className="font-heading text-xl font-bold text-white">{job.role}</h3>
        <p className="text-primary font-body text-sm mt-1">{job.company} — {job.location}</p>
        <p className="text-white/50 text-sm font-body mt-1">{job.startDate} – {job.endDate}</p>

        <ul className="mt-4 space-y-3 border-l border-primary/20 pl-4">
          {job.bullets.map((bullet, i) => (
            <li key={i} className="relative text-white/70 text-sm font-body leading-relaxed before:absolute before:left-[-12px] before:top-2 before:w-2 before:h-2 before:bg-primary before:rounded-full">
              {bullet}
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  )
);

ExperienceCard.displayName = 'ExperienceCard';