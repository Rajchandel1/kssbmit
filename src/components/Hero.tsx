import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      // Slide in from left
      gsap.fromTo(contentRef.current.children,
        { x: -30, opacity: 0 },
        { 
          x: 0, 
          opacity: 1, 
          duration: 1.2, 
          stagger: 0.15, 
          ease: 'power4.out',
          delay: 0.5
        }
      );
    }

    // Parallax effect
    gsap.to('.hero-content', {
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      },
      y: 100,
      opacity: 0
    });
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden bg-black">
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105"
      >
        <source src="./clg.mp4" type="video/mp4" />
      </video>

      {/* Overlays: Darker bottom gradient for readability against corner */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90 pointer-events-none z-10" />
      
      {/* Content Container - Anchored Bottom Left */}
      <div className="relative z-30 h-full w-full flex flex-col justify-end items-start px-4 md:px-8 lg:px-12 hero-content">
        
        <div ref={contentRef} className="w-full py-8">
          
          {/* Badge - Very Small */}
          <div className="flex items-center gap-2 mb-3">
            <div className="h-[1px] w-8 bg-accent" />
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[15px] md:text-[15px]">Excellence Since 1993</span>
          </div>
          
          {/* Heading - Editorial & Compact */}
          <h1 className="editorial-title text-white mb-3 leading-tight">
            Shaping the <br />
            <span className="italic font-light">Leaders</span> of <br />
            <span className="italic text-accent">Tomorrow</span>.
          </h1>

          {/* Description - Smaller Text */}
          <p className="text-white/70 text-sm md:text-base max-w-md leading-snug font-normal">
            K.S. School of Business Management & Information Technology offers premier integrated programs.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Hero;