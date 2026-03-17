import React, { useState } from 'react'; // Added useState here
import { Link } from 'react-router-dom';
import { 
  MapPin, Mail, Phone, Facebook, Instagram, Twitter, 
  Linkedin, Youtube, Globe, Music2 
} from 'lucide-react';

const MembershipPage = () => {
  // --- STATE FOR FORM ---
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // --- REGISTRATION LOGIC ---
  const handleJoinNow = async (e) => {
    e.preventDefault(); 
    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();
      if (response.ok) {
        alert("Welcome to GO AI! Registration successful.");
        setEmail(''); // Clear form
        setPassword('');
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (error) {
      console.error("Error connecting to server:", error);
      alert("Server is not running. Please start your backend!");
    }
  };

  const plans = [
    { name: "Go Connect", price: "350", image: "/orb1.png", features: ["Education", "Alerts"] },
    { name: "Go Create", price: "1000", image: "/orb2.png", features: ["More Education", "More Alerts", "Software"] },
    { name: "Go Complete", price: "1700", image: "/orb3.png", features: ["More Education", "More Alerts", "More Software", "VIP", "Automations"] }
  ];

  return (
    <div className="bg-black min-h-screen text-white font-sans">
      {/* --- Header Section --- */}
      <section className="pt-48 pb-10 px-6 text-center">
        <h1 className="text-[60px] md:text-[100px] font-black tracking-tighter leading-none mb-6">Your Journey, Your Plan.</h1>
        <p className="text-gray-400 text-lg tracking-wide max-w-2xl mx-auto font-light">
          Join the elite network. Enter your details below to get started.
        </p>
      </section>

      {/* --- NEW SIGNUP FORM SECTION --- */}
      <section className="max-w-md mx-auto px-6 mb-24">
        <form onSubmit={handleJoinNow} className="bg-[#121214] p-8 rounded-[30px] border border-purple-500/20 shadow-[0_0_30px_rgba(168,85,247,0.1)]">
          <div className="space-y-4">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button 
              type="submit" 
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl transition-all tracking-widest uppercase text-xs"
            >
              Initialize Membership
            </button>
          </div>
        </form>
      </section>

      {/* --- Pricing Cards Section --- */}
      <section className="max-w-7xl mx-auto px-6 pb-48">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <div key={index} className="bg-[#121214] border border-white/10 rounded-[60px] p-12 flex flex-col items-center text-center shadow-[0_0_50px_rgba(168,85,247,0.1)] hover:border-purple-500/40 transition-all duration-500">
              <div className="w-40 h-40 mb-10 relative flex items-center justify-center">
                <div className="absolute inset-0 bg-purple-600/20 blur-[40px] rounded-full animate-pulse" />
                <img src={plan.image} alt={plan.name} className="relative z-10 w-full h-full object-contain" />
              </div>
              <h3 className="text-4xl font-bold mb-4">{plan.name}</h3>
              <div className="mb-2">
                <span className="text-7xl font-black tracking-tighter">${plan.price}</span>
              </div>
              <p className="text-gray-500 uppercase tracking-[0.3em] text-sm font-bold mb-16">Initial Fee</p>
              <ul className="flex-grow space-y-4 mb-20">
                {plan.features.map((feature, i) => (
                  <li key={i} className="text-gray-300 text-lg font-light tracking-wide">{feature}</li>
                ))}
              </ul>
              <button className="w-full py-5 rounded-full border-2 border-white/20 text-white font-black tracking-[0.4em] uppercase hover:bg-white hover:text-black transition-all duration-300 text-sm">
                SELECT
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* --- Footer --- */}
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
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-xl border-b-2 border-purple-600 w-fit pb-1 mb-4">Useful links</h4>
            <Link to="/vision" className="text-gray-400 hover:text-purple-400">Vision</Link>
            <Link to="/platform" className="text-gray-400 hover:text-purple-400">Platform</Link>
            <Link to="/membership" className="text-gray-400 hover:text-purple-400">Membership</Link>
            <Link to="/contact" className="text-gray-400 hover:text-purple-400">Contact</Link>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold text-xl mb-4">Contact</h4>
            <div className="flex items-center gap-4 text-gray-400 font-light"><MapPin className="text-purple-600 w-5 h-5" /> GO AI, LLC Wyoming, USA</div>
            <div className="flex items-center gap-4 text-gray-400 font-light"><Mail className="text-purple-600 w-5 h-5" /> info@goai.com</div>
            <div className="flex items-center gap-4 text-gray-400 font-light"><Phone className="text-purple-600 w-5 h-5" /> 1 770 847 GOAI (4264)</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MembershipPage;