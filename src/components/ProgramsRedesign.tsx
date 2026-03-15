import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const ProgramsRedesign = () => {
  const programs = [
     { 
      title: "M.Sc. (CA & IT)", 
      img: "https://picsum.photos/seed/it-pro/1000/1200", 
      desc: "A 5-year integrated path to mastering computer applications and information technology.",
      duration: "5 Years",
      eligibility: "12th Pass (Science/Commerce with Maths)"
    },
    { 
      title: "Integrated MBA", 
      img: "https://picsum.photos/seed/mba-pro/1000/1200", 
      desc: "A 5-year comprehensive leadership journey blending management theory with real-world practice.",
      duration: "5 Years",
      eligibility: "12th Pass (Any Stream)"
    },
   
  ];

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="programs" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <h2 className="editorial-title text-ink">Programs of <br className="hidden md:block" /><span className="italic text-accent">Distinction</span>.</h2>
          <div className="max-w-md">
            <p className="text-ink/80 mb-8 font-medium leading-relaxed">
              Our curriculum is designed to evolve with the industry, ensuring our students are always ahead of the curve.
            </p>
            <button className="text-ink font-bold uppercase tracking-widest text-xs flex items-center gap-2 group">
              View All Details
              <div className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all">
                <ArrowRight size={14} />
              </div>
            </button>
          </div>
        </div>

        <div className="border-t border-black/10">
          {programs.map((prog, i) => (
            <div key={i} className="service-tile group">
              <div 
                className="service-image-hover"
                style={{ 
                  left: mousePos.x, 
                  top: mousePos.y,
                }}
              >
                <img src={prog.img} alt={prog.title} className="w-full h-full object-cover rounded-2xl shadow-2xl" referrerPolicy="no-referrer" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-6 mb-2">
                  <span className="text-accent font-bold text-sm">0{i + 1}</span>
                  <h3 className="font-display text-3xl md:text-6xl text-ink group-hover:italic transition-all duration-500">
                    {prog.title}
                  </h3>
                </div>
                <div className="flex gap-8 text-ink/60 text-[10px] font-bold uppercase tracking-widest ml-0 md:ml-12">
                  <span>{prog.duration}</span>
                  <span>•</span>
                  <span>{prog.eligibility}</span>
                </div>
              </div>
              
              <div className="hidden lg:block max-w-sm text-ink/80 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {prog.desc}
              </div>
              
              <div className="w-16 h-16 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-500">
                <ArrowUpRight size={24} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsRedesign;
