import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'; // Added this
import { Plus, Star, MapPin, Mail, Phone } from 'lucide-react';

// --- IMPORT YOUR PAGES ---
// Make sure these filenames match exactly what is in your src/pages folder
import VisionPage from './pages/Vision'; 
import PlatformPage from './pages/Platform';
import MembershipPage from './pages/Membership';
import ContactPage from './pages/Contact';
import LoginPage from './pages/Login';

// --- 1. APPEAR LOGIC ---
const Appear = ({ children }) => {
  const [isSeen, setIsSeen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { 
      if (entry.isIntersecting) setIsSeen(true); 
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`transition-all duration-[1000ms] ease-out transform ${isSeen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      {children}
    </div>
  );
};

// --- 2. NAVBAR (Updated: Bigger text, moved higher) ---
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="absolute top-0 w-full z-[100] flex justify-between items-center px-6 md:px-20 py-6 bg-transparent">
      <div className="flex items-center cursor-pointer">
        <Link to="/">
          <img src="/logo.png" alt="Logo" className="h-[40px] md:h-[55px] w-auto relative z-10" />
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden z-[110]" onClick={() => setIsOpen(!isOpen)}>
        <div className="space-y-2 cursor-pointer">
          <span className={`block w-8 h-0.5 bg-white transition-all ${isOpen ? 'rotate-45 translate-y-2.5' : ''}`}></span>
          <span className={`block w-8 h-0.5 bg-white transition-all ${isOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-8 h-0.5 bg-white transition-all ${isOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></span>
        </div>
      </div>

      {/* Nav Links - Desktop & Mobile Overlay */}
      <ul className={`
        flex gap-10 text-white text-[18px] font-semibold tracking-tight
        fixed md:relative top-0 left-0 w-full h-screen md:h-auto bg-black md:bg-transparent
        flex-col md:flex-row items-center justify-center md:justify-end
        transition-transform duration-300 z-[100]
        ${isOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
      `}>
        {['Home', 'Vision', 'Platform', 'Membership', 'Contact'].map((item) => (
          <li key={item} onClick={() => setIsOpen(false)}>
            <Link to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="hover:text-purple-400 transition-colors">
              {item}
            </Link>
          </li>
        ))}
        <li onClick={() => setIsOpen(false)}>
          <Link to="/login" className="hover:text-purple-400 transition-colors uppercase md:ml-4">Login</Link>
        </li>
      </ul>
    </nav>
  );
};

// --- 3. HERO (Join Now + Icons on Right) ---
const Hero = () => (
  <section className="relative min-h-screen bg-black flex items-center overflow-hidden">
    <div className="absolute top-[-25%] left-[-15%] w-[65%] h-[90%] bg-purple-700/20 blur-[150px] rounded-full pointer-events-none z-0" />
    <div className="absolute left-[-22%] top-1/2 -translate-y-1/2 w-[48%] max-w-[680px] z-10 pointer-events-none">
      <img src="/brain.png" alt="GO AI Core" className="w-full h-auto opacity-95 drop-shadow-[0_0_50px_rgba(147,51,234,0.3)]" />
    </div>
    
    <div className="relative z-20 pl-[22%] pr-20 mt-10 w-full">
      <h1 className="text-white text-5xl md:text-[80px] font-bold leading-[0.9] tracking-tighter mb-10">
        Built for the new era of <br /> <span className="block mt-2">wealth</span>
      </h1>

      <div className="flex flex-col items-start">
        
        {/* JOIN NOW BUTTON */}
        <Link 
          to="/membership" 
          className="inline-block bg-transparent border border-purple-500/50 text-white px-14 py-3 rounded-full font-bold tracking-[0.35em] text-[11px] uppercase transition-all hover:bg-purple-500/10 mb-6"
        >
          JOIN NOW
        </Link>

        {/* LOGO GROUP - Starting where the button ends (using margin-left) */}
        <div className="flex items-center gap-12 ml-[180px]"> 
          <div className="flex gap-6">
            {['hole1', 'hole2', 'hole3', 'hole4'].map((name) => (
              <div key={name} className="w-16 h-16 rounded-full border border-white/20 bg-black flex items-center justify-center relative shadow-[inset_0_0_18px_rgba(168,85,247,0.5)] overflow-hidden">
                <img 
                  src={`/${name}.png`} 
                  alt={name} 
                  className="w-full h-full object-contain p-3" 
                />
                <div className="absolute inset-0 w-10 h-10 m-auto rounded-full bg-purple-500/10 blur-[12px] -z-1" />
              </div>
            ))}
          </div>
          <div className="text-white text-[10px] uppercase tracking-[0.55em] font-bold border-l border-white/10 pl-12 opacity-80 leading-relaxed text-left">
            Unlock the <br /> future of <br /> finance
          </div>
        </div>

      </div>
    </div>
  </section>
);

const Mission = () => (
  <section className="relative min-h-screen bg-black flex flex-col items-center justify-center text-center px-6 overflow-hidden">
    <div className="absolute inset-0 z-0">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-purple-600/5 blur-[140px] rounded-full" />
    </div>
    <Appear>
      <div className="relative z-10 mb-12 animate-float">
        <div className="absolute inset-0 bg-purple-500/10 blur-[60px] scale-125 rounded-full" />
        <h2 className="relative z-10 text-white text-[80px] md:text-[150px] font-black tracking-tighter leading-none bg-clip-text text-transparent bg-gradient-to-b from-white via-white/90 to-white/40">
          Mission
        </h2>
      </div>
      <div className="relative z-20 max-w-[900px]">
        <h3 className="text-white text-2xl md:text-4xl font-bold tracking-tight mb-10 drop-shadow-sm">
          To reinvent wealth through <span className="text-purple-400">intelligence</span>
        </h3>
        <div className="space-y-6">
          <p className="text-white/60 text-[16px] md:text-[18px] leading-relaxed font-light max-w-[800px] mx-auto">
            GO AI exists to merge financial education, trading technology, and human potential into a 
            <span className="text-white/90"> single ecosystem of empowerment</span>.
          </p>
          <p className="text-white/40 text-[14px] md:text-[16px] leading-relaxed font-light max-w-[700px] mx-auto italic">
            We engineer prosperity through community, automation, and data-driven precision, building a network where ambition meets algorithm.
          </p>
        </div>
      </div>
    </Appear>
    <style dangerouslySetInnerHTML={{ __html: `@keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } } .animate-float { animation: float 6s ease-in-out infinite; }` }} />
  </section>
);

const Membership = () => {
  const plans = [
    { name: 'Go Connect', price: '350', features: ['Education', 'Alerts'] },
    { name: 'Go Create', price: '1000', features: ['More Education', 'More Alerts', 'Software'] },
    { name: 'Go Complete', price: '1700', features: ['More Education', 'More Alerts', 'More Software', 'VIP', 'Automations'] }
  ];
  return (
    <section className="bg-black py-40 px-6 text-center">
      <h2 className="text-white text-[100px] font-black tracking-tighter mb-24">Membership</h2>
      <Appear>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {plans.map((plan) => (
            <div key={plan.name} className="bg-[#121214] border border-white/5 p-16 rounded-[60px] flex flex-col items-center group transition-all duration-500 hover:bg-[#1a1a1c]">
              <div className="w-32 h-32 mb-12 rounded-full bg-gradient-to-b from-purple-500/20 to-transparent border border-purple-500/30 flex items-center justify-center relative shadow-[0_0_40px_rgba(168,85,247,0.1)]">
                <div className="w-16 h-16 rounded-full bg-purple-500/40 blur-2xl animate-pulse" />
              </div>
              <h3 className="text-white text-4xl font-bold mb-4">{plan.name}</h3>
              <span className="text-white text-7xl font-extrabold mb-2">${plan.price}</span>
              <p className="text-white/40 text-[14px] uppercase tracking-[0.3em] font-bold mb-16">Initial Fee</p>
              <ul className="text-white/60 space-y-4 mb-20 text-[18px] font-light flex-grow">
                {plan.features.map(f => <li key={f}>{f}</li>)}
              </ul>
              
              {/* --- UPDATED BUTTON TO LINK --- */}
              <Link 
                to="/membership" 
                className="w-full max-w-[240px] border-[3px] border-white/10 text-white tracking-[0.4em] text-[12px] py-5 rounded-full hover:bg-white hover:text-black transition-all font-black uppercase text-center block"
              >
                SELECT
              </Link>
            </div>
          ))}
        </div>
        
      </Appear>
      
    </section>
  );
};

const Ecosystem = () => {
  const systems = [
    { title: 'GO Insights' },
    { title: 'GO OS' },
    { title: 'GO Lab' },
    { title: 'GO Library' }
  ];
  return (
    <section className="bg-black py-40 px-6 text-center">
      <h2 className="text-white text-[100px] font-black tracking-tighter mb-24">GO Ecosystem</h2>
      <Appear>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {systems.map((sys) => (
            <div key={sys.title} className="bg-[#121214] border border-white/5 p-20 rounded-[60px] flex flex-col items-center text-center group transition-all duration-500">
              <div className="w-36 h-36 mb-12 rounded-full border border-purple-500/40 flex items-center justify-center relative overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.15)] bg-black/40">
                 <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 to-transparent" />
                 <div className="w-12 h-12 bg-purple-400 rounded blur-xl opacity-30" />
              </div>
              <h3 className="text-white text-4xl font-bold mb-8">{sys.title}</h3>
              <p className="text-white/40 text-[16px] leading-relaxed max-w-md font-light">
                Get personalized, threshold-based alerts that trigger only when the market shows high-probability, actionable opportunities.
              </p>
            </div>
          ))}
        </div>
      </Appear>
    </section>
  );
};

const Vision = () => (
  <section className="bg-black py-40 px-6 text-center">
    <h2 className="text-white text-8xl font-bold mb-20">Vision</h2>
    <Appear>
      <div className="max-w-[900px] mx-auto text-white/70 space-y-10 text-[18px] leading-relaxed">
        <p>GO AI is building the world’s most intelligent and unified wealth ecosystem.</p>
        <p>Empowering every member with access to intelligent technology and high-level decision automation.</p>
      </div>
    </Appear>
  </section>
);

const FAQ = () => (
  <section className="bg-black py-32 px-12">
    <h2 className="text-white text-[100px] font-black tracking-tighter text-center mb-24">Questions</h2>
    <Appear>
      <div className="max-w-5xl mx-auto space-y-4">
        {["What is GO AI?", "Membership Benefits", "Beginner Friendly?", "Ranking System"].map((q) => (
          <div key={q} className="bg-[#111] border border-white/10 p-6 rounded-2xl flex justify-between items-center cursor-pointer">
            <span className="text-white font-semibold">{q}</span>
            <Plus className="text-white w-6 h-6" />
          </div>
        ))}
      </div>
    </Appear>
  </section>
);

const Testimonials = () => {
  const reviews = [
    { name: 'Ali R.', role: 'Freelancer', text: 'This platform helped me diversify smartly.' },
    { name: 'Hamza T.', role: 'Developer', text: 'Precision tracking tools are next-level.' },
    { name: 'Haris I.', role: 'Investor', text: 'Real-time dashboards changed how I evaluate markets.' }
  ];

  return (
    <section className="bg-black py-40 px-6 text-center">
      <h2 className="text-white text-[100px] font-black tracking-tighter mb-4">Testimonials</h2>
      <p className="text-white/60 text-lg mb-20">Hear from the GO AI members transforming their financial future.</p>
      <Appear>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {reviews.map((rev) => (
            <div key={rev.name} className="bg-[#121214] border border-white/5 p-12 rounded-[40px] flex flex-col items-center">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-purple-600 text-purple-600" />)}
              </div>
              <p className="text-white/80 text-lg italic mb-8">"{rev.text}"</p>
              <h4 className="text-white text-2xl font-bold">{rev.name}</h4>
              <p className="text-white/40">{rev.role}</p>
            </div>
          ))}
        </div>
      </Appear>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-black pt-40 pb-20 px-12 border-t border-white/5">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-20 mb-32">
       <div className="max-w-md">
         <img src="/logo.png" alt="Logo" className="h-16 mb-8" />
         <p className="text-white/50 text-sm leading-relaxed mb-8">GO AI exists to merge financial education, trading technology, and human potential into a single ecosystem of empowerment...</p>
         <div className="flex gap-4 text-white/60 mb-8">
            {[1,2,3,4,5,6].map(i => <div key={i} className="w-6 h-6 bg-white/10 rounded-full" />)}
         </div>
         <div className="flex gap-2">
            {['VISA', 'MC', 'AMEX', 'DISC'].map(card => <div key={card} className="px-3 py-1 bg-white/5 rounded text-[10px] text-white/40">{card}</div>)}
         </div>
       </div>

       <div className="flex flex-col gap-6">
         <h4 className="text-white font-bold text-xl mb-4 border-b-2 border-purple-600 w-fit pb-2">Useful links</h4>
         {['Vision', 'Platform', 'Membership', 'Contact'].map(l => <span key={l} className="text-white/60 cursor-pointer hover:text-purple-400 transition-colors">{l}</span>)}
       </div>

       <div className="flex flex-col gap-6">
         <h4 className="text-white font-bold text-xl mb-4">Contact</h4>
         <div className="flex items-start gap-4 text-white/60">
            <MapPin className="w-5 h-5 text-purple-600" />
            <span>GO AI, LLC Wyoming, USA</span>
         </div>
         <div className="flex items-start gap-4 text-white/60">
            <Mail className="w-5 h-5 text-purple-600" />
            <span>info@goai.com</span>
         </div>
         <div className="flex items-start gap-4 text-white/60">
            <Phone className="w-5 h-5 text-purple-600" />
            <span>1 770 847 GOAI (4264)</span>
         </div>
       </div>
    </div>
  </footer>
);

// --- 11. HOME PAGE COMPONENT ---
const LandingPage = () => (
  <div className="bg-black">
    <Hero />
    <Mission />
    <Membership />
    <Ecosystem />
    <Vision />
    <FAQ />
    <Testimonials />
  </div>
);

// --- 12. EXPORT APP WITH ROUTES ---
export default function App() {
  return (
    <Router>
      <div className="bg-black min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/vision" element={<VisionPage />} />
          <Route path="/platform" element={<PlatformPage />} />
          <Route path="/membership" element={<MembershipPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}