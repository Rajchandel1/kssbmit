import React from 'react';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const FooterRedesign = () => {
  return (
    // Outer Container: White Background
    <footer className="w-full bg-white py-[60px] px-5 flex flex-col items-center">
      
      {/* Inner Box: The Dark Card Container */}
      <div className="w-full max-w-[1500px] bg-black text-white rounded-[30px] shadow-[0_20px_40px_rgba(0,0,0,0.15)] p-[60px_40px] flex flex-col lg:flex-row items-start justify-between gap-10 font-sans mb-10">
        
        {/* Column 1: Brand & Contact Info */}
        <div className="w-full lg:flex-1 flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-20 h-20 bg-white rounded-[10px] flex items-center justify-center p-2 shrink-0">
              <img src="https://ksschool.org.in/img/l2.png" alt="Logo" className="w-full h-full object-contain" />
            </div>
          </div>
          
          <p className="text-gray-400 text-[0.9rem] leading-relaxed mb-6 max-w-[280px]">
            Pioneering integrated excellence in Management and IT education since 1993. Shaping the leaders of tomorrow with a legacy of innovation.
          </p>

          <div className="flex flex-col gap-2.5 w-full items-center mb-6">
            <a href="tel:+1234567890" className="flex items-center gap-2 text-gray-300 text-[0.9rem] hover:text-white transition-colors">
              <Phone size={18} /> +91 98765 43210
            </a>
            <a href="https://maps.google.com" target="_blank" className="flex items-center gap-2 text-gray-300 text-[0.9rem] hover:text-white transition-colors">
              <MapPin size={18} /> Ahmedabad, Gujarat
            </a>
            <a href="mailto:info@ksschool.edu" className="flex items-center gap-2 text-gray-300 text-[0.9rem] hover:text-white transition-colors">
              <Mail size={18} /> info@ksschool.edu
            </a>
          </div>

          <div className="flex gap-3">
            <a href="#" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* Column 2: Explore */}
        <div className="w-full lg:flex-1 flex flex-col items-center text-center mt-8 lg:mt-0">
          <h4 className="font-serif text-[1.4rem] mb-6 mt-2 text-white">Explore</h4>
          <div className="flex flex-col items-center gap-3 w-full">
            <a href="#about" className="text-gray-300 text-base lg:text-[0.95rem] leading-relaxed hover:text-white transition-colors">About Legacy</a>
            <a href="#programs" className="text-gray-300 text-base lg:text-[0.95rem] leading-relaxed hover:text-white transition-colors">Academic Path</a>
            <a href="#placements" className="text-gray-300 text-base lg:text-[0.95rem] leading-relaxed hover:text-white transition-colors">Success Stories</a>
            <a href="#admissions" className="text-gray-300 text-base lg:text-[0.95rem] leading-relaxed hover:text-white transition-colors">Join the Journey</a>
          </div>
        </div>

        {/* Column 3: Resources */}
        <div className="w-full lg:flex-1 flex flex-col items-center text-center mt-8 lg:mt-0">
          <h4 className="font-serif text-[1.4rem] mb-6 mt-2 text-white">Resources</h4>
          <div className="flex flex-col items-center gap-3 w-full">
            <a href="#" className="text-gray-300 text-base lg:text-[0.95rem] leading-relaxed hover:text-white transition-colors">Student Portal</a>
            <a href="#" className="text-gray-300 text-base lg:text-[0.95rem] leading-relaxed hover:text-white transition-colors">Digital Library</a>
            <a href="#" className="text-gray-300 text-base lg:text-[0.95rem] leading-relaxed hover:text-white transition-colors">Examination</a>
            <a href="#" className="text-gray-300 text-base lg:text-[0.95rem] leading-relaxed hover:text-white transition-colors">Alumni Portal</a>
          </div>
        </div>

        {/* Column 4: Newsletter */}
        <div className="w-full lg:flex-1 flex flex-col items-center text-center mt-8 lg:mt-0">
          <h4 className="font-serif text-[1.4rem] mb-6 mt-2 text-white">Newsletter</h4>
          <p className="text-gray-400 text-[0.9rem] mb-4">Stay updated with the latest from K.S. School.</p>
          <div className="relative w-full max-w-[260px]">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-5 pr-24 text-white text-sm focus:outline-none focus:border-white/30 placeholder-gray-600 font-sans" 
            />
            <button className="absolute right-1 top-1 bottom-1 bg-white text-black rounded-full px-5 text-[0.7rem] font-bold uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer">
              Join
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="w-full max-w-[1500px] flex flex-col items-center justify-center gap-4 pt-4">
        <div className="text-gray-500 text-[0.75rem] font-bold uppercase tracking-wider text-center">
          © 2026 K.S. School of Business Management. All Rights Reserved.
        </div>
        <div className="flex gap-5 flex-wrap justify-center">
          <a href="#" className="text-gray-500 text-[0.75rem] font-bold uppercase tracking-wider hover:text-black transition-colors">Privacy Policy</a>
          <a href="#" className="text-gray-500 text-[0.75rem] font-bold uppercase tracking-wider hover:text-black transition-colors">Terms of Service</a>
          <a href="#" className="text-gray-500 text-[0.75rem] font-bold uppercase tracking-wider hover:text-black transition-colors">Sitemap</a>
        </div>
      </div>

    </footer>
  );
};

export default FooterRedesign;