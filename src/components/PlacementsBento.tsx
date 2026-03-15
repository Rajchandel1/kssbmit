import React from 'react';
import { Sparkles, Globe, ShieldCheck, Building2 } from 'lucide-react';

const PlacementsBento = () => {
  const stats = [
    { label: "Highest Package", value: "₹18 LPA", icon: <Sparkles className="text-accent" /> },
    { label: "Average Package", value: "₹6.5 LPA", icon: <Globe className="text-accent" /> },
    { label: "Placement Rate", value: "95%+", icon: <ShieldCheck className="text-accent" /> },
    { label: "Recruiters", value: "150+", icon: <Building2 className="text-accent" /> }
  ];

  return (
    <section id="placements" className="py-20 md:py-32 px-6 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="text-left md:text-center mb-16 md:mb-24">
          <p className="text-accent font-bold uppercase tracking-widest text-xs mb-4">Success Stories</p>
          <h2 className="editorial-title text-ink">Where Ambition <br className="hidden md:block" />Meets <span className="italic text-accent">Opportunity</span>.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <div key={i} className="bento-card bg-white group">
              <div className="mb-8">{stat.icon}</div>
              <div className="text-4xl font-display font-bold text-ink mb-2 group-hover:text-accent transition-colors">{stat.value}</div>
              <div className="text-ink/60 uppercase tracking-widest text-xs font-bold">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="bento-card !bg-ink text-white p-12 overflow-hidden relative">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="max-w-md">
              <h3 className="text-3xl font-display font-bold mb-6 text-white">Top Recruiters</h3>
              <p className="text-white/90 leading-relaxed">Our students are placed in industry-leading companies, from tech giants to global consulting firms.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-12 opacity-90 grayscale-0 transition-all duration-700">
              {['Google', 'Microsoft', 'TCS', 'Infosys', 'Deloitte', 'Amazon'].map((company) => (
                <div key={company} className="text-2xl font-display font-bold italic tracking-tighter text-white/80 hover:text-accent transition-colors cursor-default">{company}</div>
              ))}
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        </div>
      </div>
    </section>
  );
};

export default PlacementsBento;
