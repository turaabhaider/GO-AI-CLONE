import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Bot, 
  LineChart, 
  ShieldCheck, 
  Network, 
  Lightbulb, 
  Layers,
  MapPin, 
  Mail, 
  Phone, 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Youtube,
  Globe,
  Music2
} from 'lucide-react';

const PlatformPage = () => {
  const platformFeatures = [
    {
      icon: <Bot className="text-purple-400 w-8 h-8" />,
      title: "AI Automation Engine",
      desc: "Automatically analyze opportunities and execute intelligent strategies with precision and speed."
    },
    {
      icon: <LineChart className="text-purple-400 w-8 h-8" />,
      title: "Real-Time Analytics",
      desc: "The future of wealth should not be restricted by geography, monitor trends, track performance, and access live data that helps you stay ahead in every situation."
    },
    {
      icon: <ShieldCheck className="text-purple-400 w-8 h-8" />,
      title: "Security & Stability",
      desc: "Enterprise-level security ensures your data, decisions, and wealth remain protected at all times."
    },
    {
      icon: <Network className="text-purple-400 w-8 h-8" />,
      title: "Global Infrastructure",
      desc: "Scalable systems that connect thousands of users across regions to a unified digital ecosystem."
    },
    {
      icon: <Lightbulb className="text-purple-400 w-8 h-8" />,
      title: "Smart Insights",
      desc: "From decision support to forecasting, GO AI provides actionable insights tailored to your goals."
    },
    {
      icon: <Layers className="text-purple-400 w-8 h-8" />,
      title: "Unified Ecosystem",
      desc: "All tools, analytics, and automation combined into a single powerful environment built for growth."
    }
  ];

  const stats = [
    { label: "Active Members", value: "1000+" },
    { label: "Countries Available", value: "20+" },
    { label: "Languages Supported", value: "10+" },
    { label: "Member Satisfaction", value: "100%" }
  ];

  return (
    <div className="bg-black min-h-screen text-white font-sans">
      {/* --- Platform Header --- */}
      <section className="pt-48 pb-20 px-6 text-center">
        <h1 className="text-[100px] font-black tracking-tighter leading-none mb-6">Platform</h1>
        <p className="text-gray-400 text-lg tracking-wide max-w-3xl mx-auto">
          A unified ecosystem built to accelerate your financial growth with intelligent automation, real-time insights, and powerful decision tools.
        </p>
      </section>

      {/* --- Features Grid --- */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {platformFeatures.map((item, index) => (
            <div key={index} className="bg-[#121214] border border-white/5 p-10 rounded-[40px] flex flex-col items-start hover:border-purple-500/30 transition-all duration-500 shadow-2xl">
              <div className="mb-6 p-4 bg-white/5 rounded-2xl">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed font-light">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* --- Why Choose GO AI Section --- */}
      <section className="max-w-7xl mx-auto px-6 pb-48 text-center">
        <h2 className="text-[80px] font-black tracking-tighter mb-8 leading-none">Why Choose GO AI?</h2>
        <p className="text-gray-400 text-lg max-w-4xl mx-auto mb-20 font-light leading-relaxed">
          GO AI empowers you to make smarter financial decisions with clarity and precision. It eliminates guesswork by providing institutional-level technology, real-time intelligence, and automation tools once reserved for professional investors. With the ability to predict opportunities before they happen and automate repetitive processes, GO AI helps you grow your wealth confidently while staying in full control of every decision.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-[#121214] border border-white/10 p-10 rounded-[40px] shadow-[0_0_30px_rgba(168,85,247,0.15)] group hover:shadow-[0_0_40px_rgba(168,85,247,0.3)] transition-all">
              <h4 className="text-6xl font-black mb-4 group-hover:text-purple-400 transition-colors tracking-tighter">{stat.value}</h4>
              <p className="text-gray-500 uppercase tracking-[0.2em] text-xs font-bold">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- Footer (Consistent with Vision) --- */}
      <footer className="bg-black border-t border-white/5 pt-24 pb-12 px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20 mb-20 text-left">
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
               <Globe className="text-white w-5 h-5 opacity-70 hover:opacity-100 cursor-pointer" />
            </div>
            <div className="flex gap-2">
              <div className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-500 font-bold uppercase">Visa</div>
              <div className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-500 font-bold uppercase">MasterCard</div>
              <div className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-500 font-bold uppercase">Amex</div>
              <div className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-500 font-bold uppercase">Discover</div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-xl border-b-2 border-purple-600 w-fit pb-1 mb-4">Useful links</h4>
            <Link to="/vision" className="text-gray-400 hover:text-purple-400 transition-colors">Vision</Link>
            <Link to="/platform" className="text-gray-400 hover:text-purple-400 transition-colors">Platform</Link>
            <Link to="/membership" className="text-gray-400 hover:text-purple-400 transition-colors">Membership</Link>
            <Link to="/contact" className="text-gray-400 hover:text-purple-400 transition-colors">Contact</Link>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold text-xl mb-4">Contact</h4>
            <div className="flex items-center gap-4 text-gray-400"><MapPin className="text-purple-600 w-5 h-5" /> GO AI, LLC Wyoming, USA</div>
            <div className="flex items-center gap-4 text-gray-400"><Mail className="text-purple-600 w-5 h-5" /> info@goai.com</div>
            <div className="flex items-center gap-4 text-gray-400"><Phone className="text-purple-600 w-5 h-5" /> 1 770 847 GOAI (4264)</div>
          </div>
        </div>

        <div className="text-center text-gray-600 text-xs border-t border-white/5 pt-10">
          <div className="flex justify-center gap-6 mb-4">
             <span>Terms & conditions</span> <span>Privacy Policy</span> <span>Refund Policy</span> <span>Cookie Policy</span> <span>Policies & Procedures</span> <span>CA Residents</span>
          </div>
          © 2025 GO AI, LLC
        </div>
      </footer>
    </div>
  );
};

export default PlatformPage;