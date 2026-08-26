import React from 'react';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { StatsMarquee } from './components/StatsMarquee';
import { TrustedBy } from './components/TrustedBy';
import { BentoFeatures } from './components/BentoFeatures';
import { Gallery } from './components/Gallery';
import { Facilities } from './components/Facilities';
import { MobileShowcase } from './components/MobileShowcase';
import { AIFeatures } from './components/AIFeatures';
import { Analytics } from './components/Analytics';
import { Workflow } from './components/Workflow';
import { Testimonials } from './components/Testimonials';
import { Timeline } from './components/Timeline';
import { Security } from './components/Security';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { MouseGlow } from './components/MouseGlow';

export function App() {
  return (
    <div className="relative w-full min-h-full bg-canvas text-ink">
      <MouseGlow />
      <Nav />
      <main>
        <Hero />
        <StatsMarquee />
        <TrustedBy />
        <BentoFeatures />
        <Gallery />
        <Facilities />
        <MobileShowcase />
        <AIFeatures />
        <Analytics />
        <Workflow />
        <Testimonials />
        <Timeline />
        <Security />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}