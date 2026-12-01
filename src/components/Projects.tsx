'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { siteConfig, isValidHttpsUrl, ProjectItem } from '@/data/site';
import { withBasePath } from '@/lib/withBasePath';
import { Card } from '@/components/ui/Card';
import { useTilt } from '@/hooks/useTilt';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function Projects() {
  return (
    <section className="container-wide" aria-labelledby="projects-heading">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
      >
        <header className="mb-12">
          <h2 id="projects-heading" className="text-3xl md:text-4xl font-heading font-bold">
            <span className="text-primary">Featured</span> <span className="text-white">Projects</span>
          </h2>
          <p className="text-white/50 mt-2 font-body">Implementation stack: Python, Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(siteConfig.projects as ProjectItem[]).map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href={siteConfig.allProjectsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-mono text-sm hover:text-accent-cyan transition-colors"
          >
            View all projects on GitHub
            <ExternalLink size={14} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const reducedMotion = useReducedMotion();
  const { ref, style } = useTilt({ enabled: !reducedMotion });
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const images = (project.previewImages || []).map(withBasePath);

  const handleImageClick = (i: number) => {
    setLightboxIndex(i);
    setShowLightbox(true);
  };

  return (
    <>
      <motion.div
        ref={ref}
        style={style}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ delay: index * 0.1 }}
        className="perspective-1000"
      >
        <Card variant="holographic" hover className="group relative h-full flex flex-col overflow-hidden">
          {/* Preview Area */}
          <div className="relative aspect-[4/3] overflow-hidden bg-dark-card">
            {project.previewType === 'screenshots' && images.length > 0 ? (
              <ScreenshotCarousel
                images={images}
                onImageClick={handleImageClick}
                alt={project.previewAlt || 'Project screenshot'}
              />
            ) : (
              <AbstractPreview config={project.previewConfig || { type: 'classification' }} className="w-full h-full" />
            )}

            {/* Illustrative Badge */}
            {project.previewType === 'abstract' && (
              <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/60 backdrop-blur text-[10px] font-mono text-white/60 rounded">
                Illustrative graphic
              </div>
            )}

            {/* Category Badge */}
            <div className="absolute top-3 left-3 px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-[10px] font-mono tracking-wider uppercase rounded">
              {project.category}
            </div>

            {/* Index */}
            <div className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-primary/10 border border-primary/20 text-primary font-mono text-sm font-bold rounded-full">
              {project.id.toString().padStart(2, '0')}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-5 flex flex-col">
            <h3 className="font-heading text-lg font-bold text-white mb-2">{project.title}</h3>
            <p className="text-white/60 text-sm font-body leading-relaxed flex-1 mb-4">{project.description}</p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.techSlugs.map((slug, i) => (
                <TechBadge key={i} slug={slug} name={project.technologies[i]} />
              ))}
            </div>

            {/* GitHub Button */}
            {project.githubUrl && isValidHttpsUrl(project.githubUrl) && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-dark-card border border-white/10 hover:border-primary/50 text-white/80 hover:text-primary font-mono text-sm rounded-lg transition-colors"
              >
                <Github size={16} />
                View on GitHub
              </a>
            )}
          </div>
        </Card>
      </motion.div>

      <Lightbox
        isOpen={showLightbox}
        onClose={() => setShowLightbox(false)}
        images={images}
        currentIndex={lightboxIndex}
        setCurrentIndex={setLightboxIndex}
      />
    </>
  );
}

// Lightbox for project screenshots
function ScreenshotCarousel({ images, onImageClick, alt }: { images: string[]; onImageClick: (i: number) => void; alt: string }) {
  const [current, setCurrent] = useState(0);

  return (
    <div className="relative w-full h-full">
      <motion.img
        src={images[current]}
        alt={alt}
        className="w-full h-full object-cover transition-opacity duration-300"
        loading="lazy"
        onClick={() => onImageClick(current)}
      />
      {images.length > 1 && (
        <>
          <button
            onClick={() => setCurrent((prev: number) => (prev - 1 + images.length) % images.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 backdrop-blur text-white/80 hover:text-white transition-colors flex items-center justify-center"
            aria-label="Previous screenshot"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => setCurrent((prev: number) => (prev + 1) % images.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 backdrop-blur text-white/80 hover:text-white transition-colors flex items-center justify-center"
            aria-label="Next screenshot"
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-primary w-6' : 'bg-white/30 hover:bg-white/60'}`}
                aria-label={`Screenshot ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function TechBadge({ slug, name }: { slug: string | null; name: string }) {
  return (
    <span className="px-2.5 py-1 bg-dark-card border border-white/10 text-white/70 text-[10px] font-mono rounded-full">
      {name}
    </span>
  );
}

interface PreviewConfig {
  type: 'regression' | 'classification' | 'fraud';
}

function AbstractPreview({ config, className }: { config: PreviewConfig; className: string }) {
  return (
    <svg className={className} viewBox="0 0 400 300" preserveAspectRatio="none">
      <defs>
        <linearGradient id="gridGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#gridGrad)" />
      <g stroke="#00D4FF" strokeWidth="0.5" opacity="0.3">
        {Array.from({ length: 20 }).map((_, i) => (
          <line key={i} x1={i * 20} y1="0" x2={i * 20} y2="300" />
        ))}
        {Array.from({ length: 15 }).map((_, i) => (
          <line key={i} x1="0" y1={i * 20} x2="400" y2={i * 20} />
        ))}
      </g>

      {config.type === 'regression' && (
        <g>
          {/* Scatter points */}
          <g fill="#00D4FF" opacity="0.8">
            {[
              [50, 220], [80, 200], [120, 180], [150, 160], [180, 150],
              [220, 130], [250, 120], [280, 110], [320, 100], [350, 90]
            ].map(([x, y], i) => (
              <motion.circle
                key={i}
                cx={x}
                cy={y}
                r={4}
                initial={{ r: 0 }}
                animate={{ r: 4 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
              />
            ))}
          </g>
          {/* Trend line */}
          <motion.path
            d="M40,240 L360,80"
            stroke="#00D4FF"
            strokeWidth="2"
            strokeDasharray="1000"
            strokeDashoffset="1000"
            fill="none"
            initial={{ strokeDashoffset: 1000 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 1.5, delay: 0.5, ease: 'easeInOut' }}
          />
        </g>
      )}

      {config.type === 'classification' && (
        <g>
          {/* Class A points */}
          <g fill="#00D4FF" opacity="0.8">
            {[
              [80, 80], [120, 100], [100, 130], [140, 120], [160, 90],
              [200, 110], [180, 140], [220, 130]
            ].map(([x, y], i) => (
              <motion.circle
                key={`a-${i}`}
                cx={x}
                cy={y}
                r={5}
                initial={{ r: 0 }}
                animate={{ r: 5 }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
              />
            ))}
          </g>
          {/* Class B points */}
          <g fill="#EC4899" opacity="0.8">
            {[
              [280, 180], [320, 200], [300, 220], [340, 210], [360, 190],
              [300, 160], [280, 150], [260, 170]
            ].map(([x, y], i) => (
              <motion.circle
                key={`b-${i}`}
                cx={x}
                cy={y}
                r={5}
                initial={{ r: 0 }}
                animate={{ r: 5 }}
                transition={{ delay: i * 0.04 + 0.3, duration: 0.4 }}
              />
            ))}
          </g>
          {/* Decision boundary */}
          <motion.path
            d="M20,280 Q200,140 380,20"
            stroke="#8B5CF6"
            strokeWidth="2"
            strokeDasharray="1000"
            strokeDashoffset="1000"
            fill="none"
            initial={{ strokeDashoffset: 1000 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 1.5, delay: 0.6, ease: 'easeInOut' }}
          />
        </g>
      )}

      {config.type === 'fraud' && (
        <g>
          {/* Network nodes */}
          <g stroke="#00D4FF" strokeWidth="1" opacity="0.4">
            {[
              [100, 150], [200, 100], [300, 150], [200, 200], [150, 120],
              [250, 120], [150, 180], [250, 180]
            ].map(([x1, y1], i, arr) => (
              <g key={i}>
                {arr.slice(i + 1).map(([x2, y2], j) => (
                  Math.random() > 0.5 && (
                    <motion.line
                      key={j}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      initial={{ strokeDashoffset: 100, strokeDasharray: 100 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ delay: (i + j) * 0.05, duration: 1 }}
                    />
                  )
                ))}
              </g>
            ))}
          </g>
          {/* Nodes */}
          {[
            [100, 150], [200, 100], [300, 150], [200, 200], [150, 120],
            [250, 120], [150, 180], [250, 180]
          ].map(([x, y], i) => (
            <motion.circle
              key={`node-${i}`}
              cx={x}
              cy={y}
              r={i === 2 ? 10 : 6}
              fill={i === 2 ? '#EC4899' : '#00D4FF'}
              opacity={i === 2 ? 1 : 0.7}
              stroke={i === 2 ? '#fff' : 'none'}
              strokeWidth={i === 2 ? 2 : 0}
              initial={{ r: 0 }}
              animate={{ r: i === 2 ? 10 : 6 }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
            />
          ))}
        </g>
      )}
    </svg>
  );
}

// Lightbox Modal
function Lightbox({ isOpen, onClose, images, currentIndex, setCurrentIndex }: {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  currentIndex: number;
  setCurrentIndex: (i: number | ((prev: number) => number)) => void;
}) {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Project screenshot"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl max-h-[90vh] w-full"
      >
        <img
          src={images[currentIndex]}
          alt={`Screenshot ${currentIndex + 1}`}
          className="max-w-full max-h-[80vh] object-contain"
        />
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); setCurrentIndex((prev: number) => (prev - 1 + images.length) % images.length); }}
              className="absolute left-10 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur text-white hover:bg-white/20 flex items-center justify-center"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setCurrentIndex((prev: number) => (prev + 1) % images.length); }}
              className="absolute right-10 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur text-white hover:bg-white/20 flex items-center justify-center"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}
        <button
          onClick={(e) => { e.stopPropagation(); onClose(); }}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur text-white hover:bg-white/20 flex items-center justify-center"
          aria-label="Close"
        >
          <Expand size={20} />
        </button>
      </motion.div>
    </motion.div>
  );
}
