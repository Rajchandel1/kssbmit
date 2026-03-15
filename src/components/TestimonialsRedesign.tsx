import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import gsap from 'gsap';

// Define types for clarity
type Testimonial = {
  name: string;
  role: string;
  text: string;
};

const TestimonialsRedesign = () => {
  const allTestimonials: Testimonial[] = [
    { name: "Emma Davis", role: "MBA '18", text: "The transformation was magical. My mentors understood my vision perfectly and helped me shape my career in global management." },
    { name: "James Turner", role: "M.Sc. '20", text: "I've never had such a focused learning experience. The atmosphere is top-tier and the technical exposure is unmatched." },
    { name: "Sophia Lee", role: "M.Sc. '21", text: "My technical skills have never looked this good. I get compliments on my logic every day in my role at Google." },
    { name: "Michael Chen", role: "PhD '19", text: "Research opportunities here are limitless. I collaborated with leaders in AI and published my first paper here." },
    { name: "Olivia Brown", role: "MBA '22", text: "The network I built here is my biggest asset. Alumni support is incredible for startups." },
  ];

  const [cardCount, setCardCount] = useState(3);
  const [isAnimating, setIsAnimating] = useState(false);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Initialize state: Show 3 items, or 1 on mobile
  const [activeIndices, setActiveIndices] = useState<number[]>(() => {
    const initialCount = typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 3;
    setCardCount(initialCount);
    return Array.from({ length: initialCount }, (_, i) => i);
  });

  // Handle Resize to switch between 1 and 3 cards
  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      const newCount = isMobile ? 1 : 3;
      
      setCardCount(newCount);
      
      // If count changes, reset the indices to start from the current first item
      setActiveIndices((prev) => {
        if (prev.length !== newCount) {
          const start = prev[0] || 0;
          return Array.from({ length: newCount }, (_, i) => (start + i) % allTestimonials.length);
        }
        return prev;
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Helper to animate the cards
  const animateCards = (direction: 'next' | 'prev') => {
    if (isAnimating) return;
    setIsAnimating(true);

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
    
    // 1. Animate OUT
    gsap.to(cards, {
      y: 30,
      opacity: 0,
      duration: 0.4,
      ease: 'power2.in',
      stagger: 0.05,
      onComplete: () => {
        // 2. Update State using proper modulo math
        setActiveIndices((prevIndices) => {
          const total = allTestimonials.length;
          
          return prevIndices.map((currentIndex) => {
            if (direction === 'next') {
              return (currentIndex + 1) % total;
            } else {
              return (currentIndex - 1 + total) % total;
            }
          });
        });
      },
    });
  };

  // Trigger Enter Animation
  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
    
    gsap.set(cards, { y: -30, opacity: 0 });

    gsap.to(cards, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: 'power3.out',
      stagger: 0.1,
      onComplete: () => {
        setIsAnimating(false);
      }
    });
  }, [activeIndices]);

  const handleNext = () => animateCards('next');
  const handlePrev = () => animateCards('prev');

  return (
    <section className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:justify-between justify-start items-start md:items-center mb-24 gap-8">
          <h2 className="editorial-title text-ink">
            Voices of <br /><span className="italic text-accent">Success</span>.
          </h2>
          <div className="flex gap-4">
            <button 
              onClick={handlePrev}
              className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center hover:bg-accent hover:text-white hover:border-accent transition-all disabled:opacity-50"
              disabled={isAnimating}
            >
              <ChevronRight size={24} className="rotate-180" />
            </button>
            <button 
              onClick={handleNext}
              className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center hover:bg-accent hover:text-white hover:border-accent transition-all disabled:opacity-50"
              disabled={isAnimating}
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className={`grid gap-8 relative min-h-[400px] ${cardCount === 3 ? 'md:grid-cols-3' : 'grid-cols-1'}`}>
          {activeIndices.map((originalIndex, visibleIndex) => {
            const data = allTestimonials[originalIndex];
            return (
              <div
                key={`${originalIndex}-${visibleIndex}`} // Added visibleIndex to key to help React reset
                ref={(el) => (cardsRef.current[visibleIndex] = el)}
                className="p-12 bg-muted rounded-[40px] relative group hover:bg-ink hover:text-white transition-colors duration-500 h-full flex flex-col justify-between"
              >
                <div className="text-accent text-7xl font-display absolute top-8 right-12 opacity-30 group-hover:opacity-50 transition-opacity">"</div>
                <p className="text-ink/90 text-xl italic mb-12 leading-relaxed relative z-10 group-hover:text-white/90 transition-colors duration-500">
                  {data.text}
                </p>
                <div className="flex items-center gap-5 mt-auto">
                  <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center text-white font-bold text-xl shrink-0">
                    {data.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-lg">{data.name}</div>
                    <div className="text-xs text-accent uppercase tracking-widest font-bold">{data.role}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsRedesign;