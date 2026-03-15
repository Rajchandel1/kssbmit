import React from 'react';
import { ArrowRight } from 'lucide-react';

const NewsAndEventsRedesign = () => {
  const news = [
    { date: "12 MAR", title: "KS School wins Inter-College Tech Fest 'Ignite' 2026", category: "Achievement" },
    { date: "08 MAR", title: "New AI & Data Science Research Lab Inaugurated", category: "Infrastructure" },
    { date: "05 MAR", title: "Annual Alumni Meet 'Samanvay' Registration Open", category: "Event" },
  ];

  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-5">
            <p className="text-accent font-bold uppercase tracking-widest text-xs mb-4">Latest Updates</p>
            <h2 className="editorial-title text-ink mb-12">Stay in the <br /><span className="italic text-accent">Loop</span>.</h2>
            <div className="space-y-12">
              {news.map((item, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="flex items-center gap-6 mb-4">
                    <span className="text-accent font-bold text-sm tracking-tighter">{item.date}</span>
                    <div className="h-[1px] flex-1 bg-black/10 group-hover:bg-accent transition-colors" />
                    <span className="text-ink/60 text-[10px] font-bold uppercase tracking-widest">{item.category}</span>
                  </div>
                  <h4 className="text-2xl font-display font-bold text-ink group-hover:text-accent transition-colors leading-tight">
                    {item.title}
                  </h4>
                </div>
              ))}
            </div>
            <button className="mt-16 bg-ink text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-accent transition-all">
              View All News
            </button>
          </div>
          
          <div className="lg:col-span-7">
            <div className="relative rounded-[40px] overflow-hidden aspect-[4/5] group shadow-2xl">
              <img 
                src="https://picsum.photos/seed/college-event/1000/1250" 
                alt="Event" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                referrerPolicy="no-referrer" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent p-12 flex flex-col justify-end">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent rounded-full text-white text-[10px] font-bold uppercase tracking-widest mb-6 w-fit">
                  Featured Event
                </div>
                <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                  Annual Cultural <br /><span className="italic font-light">Fest</span> 'Utsav' 2026
                </h3>
                <p className="text-white/90 max-w-md mb-8">Join us for a week-long celebration of talent, culture, and innovation. Registrations open soon.</p>
                <button className="flex items-center gap-3 text-white font-bold uppercase tracking-widest text-xs group/btn">
                  Learn More
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover/btn:bg-white group-hover/btn:text-ink transition-all">
                    <ArrowRight size={16} />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsAndEventsRedesign;
