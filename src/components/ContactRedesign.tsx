import React from 'react';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';

const ContactRedesign = () => {
  return (
    <section id="contact" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Top Section: Info and Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          {/* Left Column: Info */}
          <div className="lg:col-span-5">
            <p className="text-accent font-bold uppercase tracking-widest text-xs mb-4">Contact</p>
            <h2 className="editorial-title text-ink mb-12">Let's <span className="italic text-accent">Connect</span>.</h2>
            
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-muted rounded-2xl flex items-center justify-center text-accent shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Our Address</h4>
                  <p className="text-ink/80 text-sm leading-relaxed">Gujarat University Campus,<br />Navrangpura, Ahmedabad, Gujarat 380009</p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-muted rounded-2xl flex items-center justify-center text-accent shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Call Us</h4>
                  <p className="text-ink/80 text-sm leading-relaxed">+91 79 2630 1302<br />+91 79 2630 0000</p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-muted rounded-2xl flex items-center justify-center text-accent shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Email Us</h4>
                  <p className="text-ink/80 text-sm leading-relaxed">info@ksschool.org.in<br />admissions@ksschool.org.in</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="bento-card bg-muted p-12 md:p-16 h-full flex flex-col">
              <form className="flex flex-col h-full space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-ink/60 ml-4">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full bg-white border border-black/5 rounded-2xl p-5 text-ink focus:outline-none focus:border-accent transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-ink/60 ml-4">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full bg-white border border-black/5 rounded-2xl p-5 text-ink focus:outline-none focus:border-accent transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-ink/60 ml-4">Subject</label>
                  <input type="text" placeholder="Admission Inquiry" className="w-full bg-white border border-black/5 rounded-2xl p-5 text-ink focus:outline-none focus:border-accent transition-all" />
                </div>
                <div className="space-y-2 flex-grow flex flex-col">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-ink/60 ml-4">Your Message</label>
                  <textarea 
                    placeholder="How can we help you?" 
                    className="w-full bg-white border border-black/5 rounded-2xl p-5 text-ink focus:outline-none focus:border-accent transition-all flex-grow resize-none" 
                  />
                </div>
                <button className="w-full bg-ink text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-accent transition-all shadow-xl shadow-black/5 mt-auto">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Section: Horizontal Map */}
        <div className="w-full h-80 rounded-[40px] overflow-hidden shadow-2xl relative group">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.462279073686!2d72.55845707595167!3d23.036532679165987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84ffc0000001%3A0x1b1b1b1b1b1b1b1b!2sK.S.%20School%20of%20Business%20Management!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
          
          {/* Floating Label/Button on Map */}
          <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md px-8 py-4 rounded-full shadow-lg flex items-center gap-4 z-10">
            <MapPin className="text-accent" size={20} />
            <div>
              <p className="text-[10px] uppercase font-bold tracking-widest text-ink/60">Locate Us</p>
              <p className="font-bold text-ink">K.S. School, Ahmedabad</p>
            </div>
            <a 
              href="https://maps.app.goo.gl/XJNncTTncEvB9kqQ6" 
              target="_blank" 
              rel="noreferrer"
              className="bg-ink text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-accent transition-colors ml-2"
            >
              <ExternalLink size={16} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactRedesign;