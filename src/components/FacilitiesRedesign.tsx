import React from 'react';
import { Library, Laptop, Building2, Users } from 'lucide-react';

const FacilitiesRedesign = () => {
  const items = [
    { 
      title: "Digital Library", 
      icon: <Library size={60} />, 
      desc: "Access to thousands of global journals and e-books. A sanctuary for researchers and students alike.",
      image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=2000",
      color: "bg-slate-900"
    },
    { 
      title: "Advanced Labs", 
      icon: <Laptop size={60} />, 
      desc: "High-performance computing labs for AI and Data Science. Equipped with the latest NVIDIA GPUs.",
      image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=2000",
      color: "bg-zinc-900"
    },
    { 
      title: "Smart Classes", 
      icon: <Building2 size={60} />, 
      desc: "Interactive learning spaces with modern AV technology. Redefining the classroom experience.",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=2000",
      color: "bg-stone-900"
    },
    { 
      title: "Auditorium", 
      icon: <Users size={60} />, 
      desc: "State-of-the-art space for seminars and cultural events. Where ideas take center stage.",
      image: "https://images.unsplash.com/photo-1505373633560-8283207b9ee9?auto=format&fit=crop&q=80&w=2000",
      color: "bg-neutral-900"
    },
  ];

  return (
    <section id="infrastructure" className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <p className="text-accent font-bold uppercase tracking-widest text-xs mb-4">Infrastructure</p>
        <h2 className="editorial-title text-ink mb-20">Spaces for <br /><span className="italic text-accent">Innovation</span>.</h2>
      </div>

      <div className="flex flex-col">
        {items.map((item, i) => (
          <div 
            key={i} 
            className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden"
            style={{ zIndex: i + 1 }}
          >
            <div className={`w-full h-full relative ${item.color} flex items-center`}>
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover opacity-40"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
              </div>

              <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
                <div className="max-w-2xl text-white">
                  <div className="mb-8 text-accent animate-pulse">{item.icon}</div>
                  <h3 className="font-display text-5xl md:text-7xl font-bold mb-8 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-light max-w-xl">
                    {item.desc}
                  </p>
                  
                  <div className="mt-12 flex items-center gap-4 group cursor-pointer">
                    <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                      <span className="text-xl">→</span>
                    </div>
                    <span className="uppercase tracking-widest text-sm font-bold">Explore Facility</span>
                  </div>
                </div>
              </div>

              {/* Counter */}
              <div className="absolute bottom-12 right-12 text-white/20 font-display italic text-9xl select-none">
                0{i + 1}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FacilitiesRedesign;
