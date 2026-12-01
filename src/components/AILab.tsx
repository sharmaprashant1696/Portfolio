'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '@/data/site';
import { Sparkles, Cpu, Box, Cloud, Zap } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// Lucide icons accept both string and number for size
type LucideIcon = React.ForwardRefExoticComponent<
  Omit<React.SVGProps<SVGSVGElement>, 'ref'> & {
    size?: number | string;
    className?: string;
  } & React.RefAttributes<SVGSVGElement>
>;

interface AILabItem {
  name: string;
  slug: string | null;
  description: string;
}

interface CategoryConfig {
  title: string;
  icon: LucideIcon;
  items: AILabItem[];
  color: string;
}

export default function AILab() {
  const svgRef = useRef<SVGSVGElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!svgRef.current || reducedMotion) return;

    const svg = svgRef.current;
    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
    const lines: SVGLineElement[] = [];

    // Draw connections for each category group
    let startIdx = 0;
    const categories: AILabItem[][] = [
      siteConfig.aiLab.assistants,
      siteConfig.aiLab.localLLMs,
      siteConfig.aiLab.generativeMedia,
      siteConfig.aiLab.deployment,
    ];

    categories.forEach((catItems) => {
      const endIdx = startIdx + catItems.length;
      for (let i = startIdx; i < endIdx - 1; i++) {
        const card = cards[i];
        const nextCard = cards[i + 1];
        if (!card || !nextCard) continue;

        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('stroke', '#00D4FF');
        line.setAttribute('stroke-width', '1.5');
        line.setAttribute('stroke-dasharray', '8 4');
        line.setAttribute('opacity', '0.4');
        line.setAttribute('stroke-dashoffset', '0');

        const updateLine = () => {
          const rect1 = card.getBoundingClientRect();
          const rect2 = nextCard.getBoundingClientRect();
          const svgRect = svg.getBoundingClientRect();

          const x1 = rect1.right - svgRect.left;
          const y1 = rect1.top + rect1.height / 2 - svgRect.top;
          const x2 = rect2.left - svgRect.left;
          const y2 = rect2.top + rect2.height / 2 - svgRect.top;

          line.setAttribute('x1', x1.toString());
          line.setAttribute('y1', y1.toString());
          line.setAttribute('x2', x2.toString());
          line.setAttribute('y2', y2.toString());
        };

        updateLine();
        svg.appendChild(line);
        lines.push(line);

        // Animate dash
        let offset = 0;
        const animate = () => {
          offset -= 0.5;
          line.setAttribute('stroke-dashoffset', offset.toString());
          requestAnimationFrame(animate);
        };
        animate();

        window.addEventListener('resize', updateLine);
        window.addEventListener('scroll', updateLine);
      }
      startIdx = endIdx;
    });

    return () => {
      lines.forEach(line => line.remove());
    };
  }, [reducedMotion]);

  const categories: CategoryConfig[] = [
    {
      title: 'AI Assistants',
      icon: Sparkles,
      items: siteConfig.aiLab.assistants,
      color: '#00D4FF',
    },
    {
      title: 'Local LLMs (Ollama)',
      icon: Cpu,
      items: siteConfig.aiLab.localLLMs,
      color: '#8B5CF6',
    },
    {
      title: 'Generative Media',
      icon: Box,
      items: siteConfig.aiLab.generativeMedia,
      color: '#EC4899',
    },
    {
      title: 'Deployment',
      icon: Cloud,
      items: siteConfig.aiLab.deployment,
      color: '#00B8D4',
    },
  ];

  return (
    <section className="container-wide relative" aria-labelledby="ai-lab-heading">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        className="max-w-6xl"
      >
        <header className="mb-12 text-center">
          <h2 id="ai-lab-heading" className="text-3xl md:text-4xl font-heading font-bold">
            <span className="text-primary">AI & Generative</span> <span className="text-white">Lab</span>
          </h2>
          <p className="text-white/50 mt-2 font-body">
            Tools and workflows explored — not models trained
          </p>
        </header>

        {/* SVG for connections */}
        <svg ref={svgRef} className="absolute inset-0 -z-10 pointer-events-none" style={{ width: '100%', height: '100%' }} />

        <div className="relative z-10 space-y-16">
          {categories.map((cat, catIndex) => (
            <AILabCategory
              key={cat.title}
              category={cat}
              catIndex={catIndex}
              cardsRef={cardsRef}
            />
          ))}

          {/* Closing Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center pt-8 border-t border-white/10"
          >
            <p className="text-white/70 font-body text-lg max-w-2xl mx-auto">
              {siteConfig.aiLab.closingStatement}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function AILabCategory({
  category,
  catIndex,
  cardsRef,
}: {
  category: CategoryConfig;
  catIndex: number;
  cardsRef: React.RefObject<(HTMLDivElement | null)[]>;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ delay: catIndex * 0.1 }}
      className="relative"
    >
      <h3 className="font-heading text-xl font-bold text-white mb-6 flex items-center gap-3">
        <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
          <category.icon size={20} />
        </span>
        {category.title}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {category.items.map((item, i) => (
          <AILabCard
            key={item.name}
            item={item}
            color={category.color}
            index={catIndex * 10 + i}
            cardsRef={cardsRef}
          />
        ))}
      </div>
    </motion.div>
  );
}

function AILabCard({
  item,
  color,
  index,
  cardsRef,
}: {
  item: AILabItem;
  color: string;
  index: number;
  cardsRef: React.RefObject<(HTMLDivElement | null)[]>;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={(el) => { if (el) (cardsRef.current as (HTMLDivElement | null)[])[index] = el; }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      animate={{ y: hovered ? -4 : 0 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="glass-panel p-5 group cursor-pointer transition-all duration-300"
      whileHover={{ boxShadow: `0 20px 40px ${color}20` }}
    >
      <div className="flex items-start gap-4">
        <div
          className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br"
          style={{ background: `${color}20`, borderColor: `${color}40` }}
        >
          <span className="text-xl font-bold" style={{ color }}>
            {item.name.charAt(0)}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-heading font-semibold text-white truncate">{item.name}</h4>
          <p className="text-sm text-white/50 font-body mt-1 leading-relaxed">{item.description}</p>
        </div>
      </div>
    </motion.div>
  );
}