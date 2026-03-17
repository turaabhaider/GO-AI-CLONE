import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, Mail, Phone, Facebook, Instagram, Twitter, 
  Linkedin, Youtube, Globe, Music2, Send 
} from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="bg-black min-h-screen text-white font-sans flex flex-col">
      {/* --- Header Section --- */}
      <section className="pt-48 pb-10 px-6 text-center">
        <h1 className="text-[100px] font-black tracking-tighter leading-none mb-6">Contact</h1>
        <p className="text-gray-400 text-lg tracking-wide max-w-2xl mx-auto font-light">
          A smarter, faster, and more empowered way to create wealth in the digital era.
        </p>
      </section>

      {/* --- Contact Info Section --- */}
      <section className="max-w-7xl mx-auto px-6 py-20 w-full flex-grow">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-black mb-8">Let’s Get in Touch</h2>
          <p className="text-gray-400 text-lg mb-12 font-light leading-relaxed">
            Have questions, need support, or want to connect with our team? We’re here to help you every step of the way.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-5 group">
              <div className="mt-1 p-2 bg-purple-600/10 rounded-lg group-hover:bg-purple-600/20 transition-colors">
                <MapPin className="text-purple-500 w-6 h-6" />
              </div>
              <div>
                <p className="text-gray-300 text-xl font-medium">
                  GO AI, LLC 30 N Gould St. #57397 Sheridan, WY, 82801
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 group">
              <div className="p-2 bg-purple-600/10 rounded-lg group-hover:bg-purple-600/20 transition-colors">
                <Mail className="text-purple-500 w-6 h-6" />
              </div>
              <p className="text-gray-300 text-xl font-medium">info@goai.com</p>
            </div>

            <div className="flex items-center gap-5 group">
              <div className="p-2 bg-purple-600/10 rounded-lg group-hover:bg-purple-600/20 transition-colors">
                <Phone className="text-purple-500 w-6 h-6" />
              </div>
              <p className="text-gray-300 text-xl font-medium">1 770 847 GOAI (4264)</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer Section --- */}
      <footer className="bg-black border-t border-white/5 pt-24 pb-12 px-12 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20 mb-20 text-left">
          {/* Logo & About Column */}
          <div>
            <img src="/logo.png" alt="Logo" className="h-16 mb-8" />
            <p className="text-gray-500 text-sm leading-relaxed mb-10">
              GO AI exists to merge financial education, trading technology, and human potential into a single ecosystem of empowerment...
            </p>
            <div className="flex gap-4 mb-10">
               <Facebook className="text-white w-5 h-5 opacity-70 hover:opacity-100 cursor-pointer" />
               <Instagram className="text-white w-5 h-5 opacity-70 hover:opacity-100 cursor-pointer" />
               <Twitter className="text-white w-5 h-5 opacity-70 hover:opacity-100 cursor-pointer" />
               <Linkedin className="text-white w-5 h-5 opacity-70 hover:opacity-100 cursor-pointer" />
               <Youtube className="text-white w-5 h-5 opacity-70 hover:opacity-100 cursor-pointer" />
               <Music2 className="text-white w-5 h-5 opacity-70 hover:opacity-100 cursor-pointer" />
               <Send className="text-white w-5 h-5 opacity-70 hover:opacity-100 cursor-pointer" />
            </div>
            <div className="flex gap-2">
              <div className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-400 font-bold">VISA</div>
              <div className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-400 font-bold">MASTERCARD</div>
              <div className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-400 font-bold">AMEX</div>
              <div className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-400 font-bold">DISCOVER</div>
            </div>
          </div>

          {/* Useful Links Column */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-xl border-b-2 border-purple-600 w-fit pb-1 mb-4">Useful links</h4>
            <Link to="/vision" className="text-gray-400 hover:text-purple-400 transition-colors">Vision</Link>
            <Link to="/platform" className="text-gray-400 hover:text-purple-400 transition-colors">Platform</Link>
            <Link to="/membership" className="text-gray-400 hover:text-purple-400 transition-colors">Membership</Link>
            <Link to="/contact" className="text-gray-400 hover:text-purple-400 transition-colors">Contact</Link>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold text-xl mb-4">Contact</h4>
            <div className="flex items-center gap-4 text-gray-400 font-light">
              <MapPin className="text-purple-600 w-5 h-5 shrink-0" /> 
              <span>GO AI, LLC Wyoming, USA</span>
            </div>
            <div className="flex items-center gap-4 text-gray-400 font-light">
              <Mail className="text-purple-600 w-5 h-5 shrink-0" /> 
              <span>info@goai.com</span>
            </div>
            <div className="flex items-center gap-4 text-gray-400 font-light">
              <Phone className="text-purple-600 w-5 h-5 shrink-0" /> 
              <span>1 770 847 GOAI (4264)</span>
            </div>
          </div>
        </div>

        {/* Policies Row */}
        <div className="text-center text-gray-600 text-[10px] border-t border-white/5 pt-10 uppercase tracking-widest">
          <div className="flex flex-wrap justify-center gap-6 mb-4">
             <span>Terms & conditions</span> <span>Privacy Policy</span> <span>Refund Policy</span> 
             <span>Cookie Policy</span> <span>Policies & Procedures</span> <span>CA Residents</span>
          </div>
          <p>© 2025 GO AI, LLC</p>
        </div>
      </footer>
    </div>
  );
};

export default ContactPage;