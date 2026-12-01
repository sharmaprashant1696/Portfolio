'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '@/data/site';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function Workflow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const nodesRef = useRef<(HTMLDivElement | null)[]>([]);
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const [activeNode, setActiveNode] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const container = containerRef.current;
      const path = pathRef.current;
      if (!container || !path) return;

      // Draw path
      gsap.fromTo(
        path,
        { strokeDashoffset: 1000 },
        {
          strokeDashoffset: 0,
          duration: 2,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 1,
          },
        }
      );

      // Animate packets
      const packets = container.querySelectorAll('.data-packet');
      packets.forEach((packet, i) => {
        gsap.to(packet, {
          motionPath: {
            path: path,
            align: path,
            alignOrigin: [0.5, 0.5],
            start: 0,
            end: 1,
          },
          duration: 8,
          ease: 'none',
          repeat: -1,
          delay: i * 2,
        });
      });

      // Animate nodes on scroll
      nodesRef.current.forEach((node, i) => {
        if (!node) return;
        gsap.fromTo(
          node,
          { scale: 0.5, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            delay: i * 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: container,
              start: 'top 75%',
              end: 'bottom 25%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      setActiveNode((activeNode + 1) % siteConfig.workflowSteps.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      setActiveNode((activeNode - 1 + siteConfig.workflowSteps.length) % siteConfig.workflowSteps.length);
    }
  };

  return (
    <section ref={containerRef} className="container-wide relative" aria-labelledby="workflow-heading">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        className="max-w-6xl"
      >
        <header className="mb-12 text-center">
          <h2 id="workflow-heading" className="text-3xl md:text-4xl font-heading font-bold">
            <span className="text-primary">Data Science</span> <span className="text-white">Workflow</span>
          </h2>
          <p className="text-white/50 mt-2 font-body max-w-2xl mx-auto">
            Handled missing values, duplicates and outliers; encoded categorical variables; evaluated models using Accuracy, Precision, Recall, F1-Score and ROC-AUC.
          </p>
        </header>

        <div className="relative" style={{ perspective: '1000px' }}>
          {/* SVG Pipeline */}
          <svg
            className="w-full h-full absolute inset-0 pointer-events-none"
            viewBox={isMobile ? "0 0 200 800" : "0 0 800 200"}
            preserveAspectRatio="none"
          >
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="7"
                refX="9"
                refY="3.5"
                orient="auto"
              >
                <polygon points="0 0, 10 3.5, 0 7" fill="#00D4FF" />
              </marker>
            </defs>

            {/* Path */}
            <path
              ref={pathRef}
              className="workflow-path"
              d={isMobile
                ? 'M100,50 C100,150 100,200 100,300 C100,400 100,450 100,550 C100,650 100,700 100,750'
                : 'M50,100 C150,100 200,100 300,100 C400,100 450,100 550,100 C650,100 700,100 750,100'
              }
              stroke="#00D4FF"
              strokeWidth="2"
              fill="none"
              strokeDasharray="1000"
              strokeDashoffset="1000"
              strokeLinecap="round"
              marker-end="url(#arrowhead)"
            />

            {/* Data Packets */}
            {Array.from({ length: 3 }).map((_, i) => (
              <circle
                key={i}
                className="data-packet"
                r="4"
                fill="#00D4FF"
                opacity="0.8"
                filter="url(#glow)"
              />
            ))}

            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </svg>

          {/* Nodes */}
          <div
            className={isMobile
              ? 'flex flex-col items-center gap-8 relative z-10'
              : 'flex items-center justify-between relative z-10'}
            role="tablist"
            aria-label="Workflow steps"
          >
            {siteConfig.workflowSteps.map((step, i) => (
              <WorkflowNode
                key={step.id}
                step={step}
                index={i}
                isActive={activeNode === i}
                isMobile={isMobile}
                onClick={() => setActiveNode(i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                ref={(el) => (nodesRef.current[i] = el)}
              />
            ))}
          </div>

          {/* Explanation Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="mt-12 p-6 glass-panel max-w-3xl mx-auto"
              role="tabpanel"
              aria-labelledby={`node-${activeNode}`}
            >
              <h3 className="font-heading text-xl font-bold text-primary mb-2 flex items-center gap-2">
                <span className="w-8 h-8 flex items-center justify-center bg-primary/10 border border-primary/20 text-primary font-mono text-sm rounded-full">
                  {siteConfig.workflowSteps[activeNode].id}
                </span>
                {siteConfig.workflowSteps[activeNode].title}
              </h3>
              <p className="text-white/70 font-body">{siteConfig.workflowSteps[activeNode].description}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}

function WorkflowNode({
  step,
  index,
  isActive,
  isMobile,
  onClick,
  onKeyDown,
  ref,
}: {
  step: typeof siteConfig.workflowSteps[0];
  index: number;
  isActive: boolean;
  isMobile: boolean;
  onClick: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  ref: (el: HTMLDivElement | null) => void;
}) {
  return (
    <motion.div
      ref={ref}
      className={`relative flex flex-col items-center gap-3 cursor-pointer ${
        isMobile ? 'w-full max-w-xs' : 'flex-1'
      }`}
      onClick={onClick}
      onKeyDown={onKeyDown}
      role="tab"
      aria-selected={isActive}
      aria-controls="panel"
      id={`node-${index}`}
      tabIndex={0}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Node Circle */}
      <motion.div
        className={`relative w-16 h-16 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
          isActive
            ? 'bg-primary border-primary shadow-[0_0_20px_rgba(0,212,255,0.5)]'
            : 'bg-dark-card border-white/10 hover:border-primary/50'
        }`}
        animate={{ boxShadow: isActive ? '0 0 30px rgba(0,212,255,0.6)' : 'none' }}
        transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse' }}
      >
        <span className="font-heading font-bold text-lg text-white">{step.id}</span>

        {/* Pulse Ring */}
        {isActive && (
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary opacity-50"
            animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
      </motion.div>

      {/* Labels */}
      <div className="text-center">
        <h4 className={`font-heading font-semibold ${isActive ? 'text-primary' : 'text-white'}`}>
          {step.title}
        </h4>
        <span className="text-xs font-mono text-white/40 uppercase tracking-wider">
          {step.short}
        </span>
      </div>

      {/* Connecting line (desktop only) */}
      {!isMobile && index < siteConfig.workflowSteps.length - 1 && (
        <div className="absolute top-8 left-[calc(50%+8px)] w-full h-0.5 bg-gradient-to-r from-primary/30 to-transparent -z-10" />
      )}
    </motion.div>
  );
}