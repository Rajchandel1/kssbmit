/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// --- Components ---
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AnnouncementsSection from './components/AnnouncementsSection';
import ScrollRevealText from './components/ScrollRevealText';
import AboutBento from './components/AboutBento';
import ProgramsRedesign from './components/ProgramsRedesign';
import PlacementsBento from './components/PlacementsBento';
import NewsAndEventsRedesign from './components/NewsAndEventsRedesign';
import FacilitiesRedesign from './components/FacilitiesRedesign';
import TestimonialsRedesign from './components/TestimonialsRedesign';
import AdmissionsRedesign from './components/AdmissionsRedesign';
import InformationSections from './components/InformationSections';
import ContactRedesign from './components/ContactRedesign';
import FooterRedesign from './components/FooterRedesign';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
    
    // Normalize scroll for mobile devices
    ScrollTrigger.normalizeScroll(true);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    // Global Animations
    const cards = gsap.utils.toArray('.bento-card');
    cards.forEach((card: any) => {
      gsap.fromTo(card, 
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 92%',
            toggleActions: 'play none none none',
            markers: false,
          }
        }
      );
    });

    // Refresh ScrollTrigger after all components are likely rendered
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    window.onload = () => {
      ScrollTrigger.refresh();
    };

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-white selection:bg-accent selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        <AnnouncementsSection />
        <ScrollRevealText />
        <AboutBento />
        <ProgramsRedesign />
        <PlacementsBento />
        {/* <NewsAndEventsRedesign /> */}
        <FacilitiesRedesign />
        <TestimonialsRedesign />
        <AdmissionsRedesign />
        <InformationSections />
        <ContactRedesign />
      </main>

      <FooterRedesign />
    </div>
  );
}

export default App;
