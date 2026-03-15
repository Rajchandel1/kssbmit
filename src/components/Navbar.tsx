import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scroll = window.scrollY;
      // Update state when we pass 50px
      setIsScrolled(scroll > 50);
      
      if (navRef.current) {
        // Calculate opacity based on scroll (0 to 1)
        const opacity = Math.min(scroll / 300, 1);
        
        // Apply background and blur dynamically
        navRef.current.style.backgroundColor = `rgba(255, 255, 255, ${0.98 * opacity})`;
        navRef.current.style.backdropFilter = `blur(${20 * opacity}px)`;
        
        // Add a subtle border only when scrolled to define it against white content
        navRef.current.style.borderColor = opacity > 0.1 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.1)';
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Placements', href: '#placements' },
    { name: 'Admissions', href: '#admissions' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      ref={navRef}
      className={`fixed top-0 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 transition-all duration-700 mt-4 md:mt-6 py-4 md:py-5 px-6 md:px-10 flex justify-between items-center rounded-full border ${
        isScrolled 
          ? 'shadow-2xl shadow-black/5 border-black/5' 
          : 'border-white/20 bg-transparent' // Added bg-transparent for initial state
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-20 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xl">
           <img src="https://ksschool.org.in/img/l2.png" alt="Logo" />
        </div>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-10">
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href} 
            // Dynamic Color Class: White initially, Black/Ink when scrolled
            className={`text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
              isScrolled ? 'text-ink/80 hover:text-accent' : 'text-white hover:text-white/80'
            }`}
          >
            {link.name}
          </a>
        ))}
        
        {/* Apply Button */}
        <button className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-500 shadow-xl ${
            isScrolled 
              ? 'bg-ink text-white hover:bg-accent' 
              : 'bg-white text-ink hover:bg-gray-200' // White button on transparent background
          }`}
        >
          Apply Now
        </button>
      </div>

      {/* Mobile Toggle Button */}
      <button 
        className={`md:hidden p-2 transition-colors duration-300 ${
          isScrolled ? 'text-ink' : 'text-white'
        }`} 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white/98 backdrop-blur-2xl mt-4 rounded-[40px] p-12 flex flex-col gap-8 md:hidden shadow-2xl border border-black/5 animate-in fade-in slide-in-from-top-4 duration-500">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMobileMenuOpen(false)} 
              className="text-4xl font-display font-bold text-ink hover:text-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-accent text-white py-6 rounded-full text-lg font-bold uppercase tracking-widest mt-4">
            Apply Now
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;