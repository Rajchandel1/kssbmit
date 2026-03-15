import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const AnnouncementsSection = () => {
  const [activeTab, setActiveTab] = useState<'MBA' | 'MSC'>('MBA');

  const announcements = {
     MSC: [
      { date: "14 MAR", title: "M.Sc. (CA & IT) Project Submission Deadline Extended", category: "ACADEMIC" },
      { date: "11 MAR", title: "Guest Lecture on Cloud Computing Architectures", category: "SEMINAR" },
      { date: "07 MAR", title: "M.Sc. Semester 3 Practical Exam Dates", category: "EXAMINATION" },
    ],
    MBA: [
      { date: "12 MAR", title: "MBA Semester 1 Mid-Term Examination Schedule", category: "EXAMINATION" },
      { date: "10 MAR", title: "Workshop on Financial Modeling for MBA Students", category: "ACADEMIC" },
      { date: "05 MAR", title: "MBA Batch 2024-26 Orientation Program", category: "EVENT" },
    ],
   
  };

  return (
    <section className="py-20 px-6 bg-white border-y border-black/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-left md:text-center mb-12">
          <p className="text-accent font-bold uppercase tracking-widest text-[10px] mb-4">Latest Updates</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ink">Announcements</h2>
        </div>

        <div className="flex justify-start md:justify-center gap-8 md:gap-12 mb-20 overflow-x-auto no-scrollbar pb-2">
          {[ 'MSC','MBA'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as 'MBA' | 'MSC')}
              className={`text-[10px] font-bold uppercase tracking-[0.3em] pb-3 border-b-2 transition-all duration-500 ${activeTab === tab ? 'border-accent text-accent' : 'border-transparent text-ink/60 hover:text-ink'}`}
            >
              {tab === 'MBA' ? 'Integrated MBA' : 'M.Sc. (CA & IT)'}
            </button>
          ))}
        </div>

        <div className="space-y-16">
          {announcements[activeTab].map((item, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="flex items-center gap-6 mb-5">
                <span className="text-accent font-bold text-sm tracking-tighter whitespace-nowrap">{item.date}</span>
                <div className={`h-[1px] flex-1 transition-all duration-700 ${i === 0 ? 'bg-accent' : 'bg-black/10 group-hover:bg-accent'}`} />
                <span className="text-ink/60 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap">{item.category}</span>
              </div>
              <h4 className="text-2xl md:text-4xl font-display font-bold text-ink group-hover:text-accent transition-colors duration-500 leading-[1.1]">
                {item.title}
              </h4>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
          <button className="text-[10px] font-bold uppercase tracking-widest text-ink/60 hover:text-accent flex items-center gap-3 mx-auto group transition-colors">
            View All Announcements
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default AnnouncementsSection;
