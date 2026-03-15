import React from 'react';
import { Calendar, Briefcase, Mic2, ArrowRight, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

const InformationSections = () => {
  return (
    <section className="py-20 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* --- Events Section (Large Card) --- */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8 group relative bg-muted rounded-3xl p-8 md:p-12 overflow-hidden min-h-[450px] flex flex-col justify-between"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  <Calendar size={20} />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Upcoming Happenings</span>
              </div>
              
              <h2 className="text-5xl md:text-6xl font-display font-bold text-ink mb-8 leading-[0.9]">
                Campus <br /><span className="italic text-accent">Events</span>
              </h2>

              <div className="space-y-4 max-w-md">
                {[
                  { title: 'Horizon 2024: Annual Cultural Fest', date: 'March 25-27' },
                  { title: 'Global Alumni Meetup', date: 'April 10' },
                  { title: 'Tech-Innovate Hackathon', date: 'May 05' }
                ].map((event, i) => (
                  <div key={i} className="flex justify-between items-center py-4 border-b border-black/10 group/item cursor-pointer">
                    <span className="font-semibold text-ink group-hover/item:text-accent transition-colors">{event.title}</span>
                    <span className="text-xs font-mono text-ink/60">{event.date}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-12">
              <a href="#" className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-ink group-hover:gap-5 transition-all duration-500">
                View Full Calendar <ArrowRight size={18} className="text-accent" />
              </a>
            </div>

            {/* Decorative Background Element */}
            <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors duration-700" />
            <div className="absolute top-12 right-12 opacity-[0.03] pointer-events-none">
              <Calendar size={300} strokeWidth={0.5} />
            </div>
          </motion.div>

          {/* --- Placements Section (Tall Card) --- */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-4 group relative bg-ink rounded-3xl p-8 md:p-10 text-white overflow-hidden flex flex-col justify-between"
          >
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-accent mb-8">
                <Briefcase size={24} />
              </div>
              <h2 className="text-4xl font-display font-bold mb-6 leading-tight">
                Career <br />Success
              </h2>
              <p className="text-white/90 text-sm leading-relaxed mb-8">
                Empowering students with global opportunities and industry-leading career support.
              </p>
              
              <div className="space-y-6">
                <div className="bg-white/10 p-4 rounded-2xl border border-white/20">
                  <div className="text-3xl font-display font-bold text-accent">95%</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/70 font-bold">Placement Rate</div>
                </div>
                <div className="bg-white/10 p-4 rounded-2xl border border-white/20">
                  <div className="text-3xl font-display font-bold text-accent">₹18 LPA</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/70 font-bold">Highest Package</div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-12">
              <a href="#" className="flex items-center justify-between w-full p-4 rounded-xl bg-accent text-white font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-accent transition-all duration-300">
                Placement Report <ExternalLink size={14} />
              </a>
            </div>

            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </motion.div>

          {/* --- Seminars Section (Wide Card) --- */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-12 group relative bg-accent rounded-3xl p-8 md:p-12 text-white overflow-hidden"
          >
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center">
                    <Mic2 size={20} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-white">Knowledge Hub</span>
                </div>
                <h2 className="text-5xl md:text-6xl font-display font-bold mb-6 leading-[0.9]">
                  Seminars & <br /><span className="italic text-white/80">Workshops</span>
                </h2>
                <p className="text-white text-sm leading-relaxed mb-8 max-w-md">
                  Bridging the gap between academia and industry through expert-led sessions and hands-on technical workshops.
                </p>
                <a href="#" className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest border-b-2 border-white/50 pb-1 hover:border-white transition-all">
                  Explore Workshops <ArrowRight size={18} />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  'AI & Robotics',
                  'FinTech Trends',
                  'Design Thinking',
                  'Leadership'
                ].map((topic, i) => (
                  <div key={i} className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl border border-white/20 hover:bg-white hover:text-accent transition-all duration-500 group/card">
                    <div className="text-lg font-display font-bold mb-2">{topic}</div>
                    <div className="text-[10px] uppercase tracking-widest opacity-80 group-hover/card:opacity-100">Interactive Session</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Abstract Background Shapes */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 -skew-x-12 translate-x-1/4 pointer-events-none" />
            <div className="absolute -left-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default InformationSections;
