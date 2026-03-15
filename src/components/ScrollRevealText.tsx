import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollRevealText = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const p = containerRef.current.querySelector('p');
    if (!p) return;

    const text = p.textContent || '';
    p.innerHTML = text.split(/(\s+)/).map(w => 
      w.match(/^\s+$/) ? w : `<span class="word opacity-30">${w}</span>`
    ).join('');

    const words = p.querySelectorAll('.word');
    
    gsap.to(words, {
      opacity: 1,
      filter: 'blur(0px)',
      ease: 'none',
      stagger: 0.05,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom-=10%',
        end: 'bottom center',
        scrub: true,
      }
    });
  }, []);

  return (
    <section className="py-20 px-6 bg-white overflow-hidden">
      <div ref={containerRef} className="max-w-6xl mx-auto">
        <p className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.2] text-ink font-medium">
          Education is not just a degree, but a vision that ignites innovation. At K.S. School, we restore rhythm to ambition, shaping futures with purpose, precision, and a legacy of excellence that spans decades.
        </p>
      </div>
    </section>
  );
};

export default ScrollRevealText;
