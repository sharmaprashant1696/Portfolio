'use client';

import { useEffect, Suspense, lazy } from 'react';
import Lenis from 'lenis';
import dynamic from 'next/dynamic';

// Components
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Workflow from '@/components/Workflow';
import AILab from '@/components/AILab';
import Education from '@/components/Education';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

// Dynamically import heavy 3D background with SSR disabled
const Background3D = dynamic(() => import('@/components/Background3D'), {
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-dark z-[-1]" />,
});

export default function Home() {
  useEffect(() => {
    // Initialize Smooth Scroll (Lenis)
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Check for prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      lenis.destroy();
    }

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="relative min-h-screen bg-dark overflow-hidden">
      {/* 3D Neural Background */}
      <Suspense fallback={null}>
        <Background3D />
      </Suspense>

      {/* Navigation */}
      <Navbar />

      {/* Sections */}
      <section id="home">
        <Hero />
      </section>

      <section id="about" className="section-padding">
        <About />
      </section>

      <section id="skills" className="section-padding bg-dark-secondary/50">
        <Skills />
      </section>

      <section id="experience" className="section-padding">
        <Experience />
      </section>

      <section id="projects" className="section-padding bg-dark-secondary/50">
        <Projects />
      </section>

      <section id="workflow" className="section-padding">
        <Workflow />
      </section>

      <section id="ai-lab" className="section-padding bg-dark-secondary/50">
        <AILab />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 container-wide gap-12">
        <section id="education" className="section-padding">
          <Education />
        </section>

        <section id="certifications" className="section-padding">
          <Certifications />
        </section>
      </div>

      <section id="contact" className="section-padding bg-dark-secondary/50">
        <Contact />
      </section>

      <Footer />
    </main>
  );
}