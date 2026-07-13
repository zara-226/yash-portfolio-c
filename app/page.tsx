'use client';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

import LoadingScreen from '@/components/LoadingScreen';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

// Client-only components (need browser APIs)
const CustomCursor = dynamic(() => import('@/components/CustomCursor'), { ssr: false });
const MouseGlow = dynamic(() => import('@/components/MouseGlow'), { ssr: false });
const ParticleBackground = dynamic(() => import('@/components/ParticleBackground'), { ssr: false });
const AIAssistant = dynamic(() => import('@/components/AIAssistant'), { ssr: false });

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <main className="relative min-h-screen" style={{ background: '#050816' }}>
      {/* Loading screen */}
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      {/* Background effects */}
      <ParticleBackground />
      <MouseGlow />

      {/* Scan lines */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-30">
        <div className="scan-line absolute h-[200%] w-full" />
      </div>

      {/* Main content */}
      {loaded && (
        <>
          <CustomCursor />
          <Navigation />

          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Services />
          <Contact />
          <Footer />

          <AIAssistant />
        </>
      )}
    </main>
  );
}
