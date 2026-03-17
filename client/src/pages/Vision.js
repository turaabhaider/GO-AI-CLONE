import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

const VisionPage = () => {
  const visionCards = [
    {
      no: "01",
      title: "Intelligent Wealth Ecosystem",
      desc: "GO AI is building a unified wealth ecosystem where automation, intelligence, and human decision-making work together seamlessly. Our vision is to provide individuals with institutional-grade tools that analyze markets, predict opportunities, and optimize outcomes automatically."
    },
    {
      no: "02",
      title: "Breaking Barriers",
      desc: "The future of wealth should not be restricted by geography, education, or access to traditional financial systems. GO AI breaks these limitations by delivering real-time analytics, scalable automation, and a globally connected infrastructure."
    },
    {
      no: "03",
      title: "Empowered Decisions",
      desc: "Every individual deserves the ability to make confident, high-quality financial decisions. Our systems replace guesswork with data-driven guidance, predictive intelligence, and automated execution. We aim to create an environment where members can act quickly."
    },
    {
      no: "04",
      title: "Key Driving Questions",
      desc: "GO AI is built around the questions that shape long-term success: What are you capable of mastering? What drives your ambition? What opportunities can fuel your financial growth? Our technology helps members discover their strongest direction."
    },
    {
      no: "05",
      title: "Clarity Over Illusion",
      desc: "In a world filled with misleading promises, GO AI stands for authenticity. We do not sell illusions—we deliver systems designed for measurable results. Our focus is on real performance, real insights, and real outcomes."
    },
    {
      no: "06",
      title: "Rising Beyond Failure",
      desc: "Failure is not a stopping point—it is a valuable lesson in the journey toward success. GO AI equips members with tools that accelerate recovery, identify improvements, and transform setbacks into growth with intelligent monitoring and strategic guidance."
    }
  ];

  return (
    <div className="bg-black min-h-screen text-white font-sans">
      {/* --- Header Section --- */}
      <section className="pt-48 pb-20 px-6 text-center">
        <h1 className="text-[100px] font-black tracking-tighter leading-none mb-6">Vision</h1>
        <p className="text-gray-400 text-lg tracking-wide max-w-2xl mx-auto">
          A smarter, faster, and more empowered way to create wealth in the digital era.
        </p>
      </section>

      {/* --- Cards Grid Section --- */}
      <section className="max-w-7xl mx-auto px-6 pb-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {visionCards.map((card) => (
            <div key={card.no} className="bg-[#121214] border border-white/10 p-12 rounded-[40px] relative overflow-hidden group hover:border-purple-500/50 transition-all duration-500 shadow-2xl">
              <div className="bg-purple-600/20 text-purple-400 w-12 h-12 rounded-full flex items-center justify-center font-bold mb-8">
                {card.no}
              </div>
              <h3 className="text-3xl font-bold mb-6">{card.title}</h3>
              <p className="text-gray-400 leading-relaxed text-lg font-light">
                {card.desc}
              </p>
              {/* Subtle Glow Effect */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-purple-600/10 blur-[50px] rounded-full pointer-events-none" />
            </div>
          ))}
        </div>
      </section>

      {/* --- Footer (Matches your screenshot) --- */}
      <footer className="bg-black border-t border-white/5 pt-24 pb-12 px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20 mb-20">
          <div>
            <img src="/logo.png" alt="Logo" className="h-16 mb-8" />
            <p className="text-gray-500 text-sm leading-relaxed mb-10">
              GO AI exists to merge financial education, trading technology, and human potential into a single ecosystem of empowerment...
            </p>
            <div className="flex gap-4 mb-10">
               <Facebook className="text-white w-5 h-5 cursor-pointer opacity-70 hover:opacity-100" />
               <Instagram className="text-white w-5 h-5 cursor-pointer opacity-70 hover:opacity-100" />
               <Twitter className="text-white w-5 h-5 cursor-pointer opacity-70 hover:opacity-100" />
               <Linkedin className="text-white w-5 h-5 cursor-pointer opacity-70 hover:opacity-100" />
            </div>
            <div className="flex gap-2">
              <div className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-500">VISA</div>
              <div className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-500">MC</div>
              <div className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-500">AMEX</div>
              <div className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-500">DISCOVER</div>
            </div>
          </div>

          <div className="flex flex-col gap-4 text-left">
            <h4 className="text-white font-bold text-xl border-b-2 border-purple-600 w-fit pb-1 mb-4">Useful links</h4>
            <Link to="/vision" className="text-gray-400 hover:text-purple-400 transition-colors">Vision</Link>
            <Link to="/platform" className="text-gray-400 hover:text-purple-400 transition-colors">Platform</Link>
            <Link to="/membership" className="text-gray-400 hover:text-purple-400 transition-colors">Membership</Link>
            <Link to="/contact" className="text-gray-400 hover:text-purple-400 transition-colors">Contact</Link>
          </div>

          <div className="flex flex-col gap-6 text-left">
            <h4 className="text-white font-bold text-xl mb-4">Contact</h4>
            <div className="flex items-center gap-4 text-gray-400"><MapPin className="text-purple-600 w-5 h-5" /> GO AI, LLC Wyoming, USA</div>
            <div className="flex items-center gap-4 text-gray-400"><Mail className="text-purple-600 w-5 h-5" /> info@goai.com</div>
            <div className="flex items-center gap-4 text-gray-400"><Phone className="text-purple-600 w-5 h-5" /> 1 770 847 GOAI (4264)</div>
          </div>
        </div>

        <div className="text-center text-gray-600 text-xs border-t border-white/5 pt-10">
          <div className="flex justify-center gap-6 mb-4">
             <span>Terms & conditions</span> <span>Privacy Policy</span> <span>Refund Policy</span>
          </div>
          © 2025 GO AI, LLC
        </div>
      </footer>
    </div>
  );
};

export default VisionPage;