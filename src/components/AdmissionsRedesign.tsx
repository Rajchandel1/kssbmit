import React from 'react';

const AdmissionsRedesign = () => {
  return (
    <section id="admissions" className="py-32 px-6 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="bento-card bg-white p-16 md:p-24 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
            <div>
              <p className="text-accent font-bold uppercase tracking-widest text-xs mb-4">Join Us</p>
              <h2 className="editorial-title text-ink mb-8">Your Journey <br /><span className="italic text-accent">Starts</span> Here.</h2>
              <p className="text-ink/80 text-lg mb-12 leading-relaxed font-medium">
                Admissions are conducted centrally by Gujarat University. Candidates must appear for the entrance test and participate in the counseling process.
              </p>
              <div className="flex flex-wrap gap-6">
                <button className="bg-ink text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-accent transition-all shadow-2xl shadow-black/10">
                  Apply Now
                </button>
                <button className="border border-black/10 text-ink px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-muted transition-all">
                  Download Prospectus
                </button>
              </div>
            </div>
            
            <div className="space-y-12">
              {[
                { step: "01", title: "Registration", desc: "Register on the official Gujarat University admission portal." },
                { step: "02", title: "Entrance Exam", desc: "Appear for the common entrance test conducted by the university." },
                { step: "03", title: "Counseling", desc: "Participate in the merit-based counseling for seat allocation." }
              ].map((item, i) => (
                <div key={i} className="relative group">
                  <div className="step-number">{item.step}</div>
                  <div className="relative z-10 pl-4">
                    <h4 className="text-2xl font-display font-bold text-ink mb-2 group-hover:text-accent transition-colors">{item.title}</h4>
                    <p className="text-ink/60 text-sm font-medium">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />
        </div>
      </div>
    </section>
  );
};

export default AdmissionsRedesign;
