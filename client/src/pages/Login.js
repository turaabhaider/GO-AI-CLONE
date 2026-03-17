import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Added useNavigate
import { 
  Eye, EyeOff, MapPin, Mail, Phone, 
  Facebook, Instagram, Twitter, Linkedin, 
  Youtube, Music2, Send 
} from 'lucide-react';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState(''); // Added state
  const [password, setPassword] = useState(''); // Added state
  const navigate = useNavigate(); // For redirecting after login

  // --- LOGIN LOGIC ---
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        alert("Login Successful! Welcome back.");
        navigate('/'); // Redirect to Home
      } else {
        alert(data.message || "Invalid credentials");
      }
    } catch (error) {
      console.error("Login connection error:", error);
      alert("Cannot connect to server. Is your backend running on port 5000?");
    }
  };

  return (
    <div className="bg-black min-h-screen text-white font-sans flex flex-col">
      <div className="flex-grow flex flex-col items-center justify-center px-6 pt-32 pb-20">
        <h1 className="text-4xl font-bold mb-10 tracking-tight">Sign in to your account</h1>
        
        <div className="bg-[#121214] border border-white/5 p-10 rounded-[24px] w-full max-w-[500px] shadow-2xl">
          {/* Added onSubmit handler */}
          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Username or email address</label>
              <input 
                type="email" // Changed to email
                placeholder="Username or Email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-black border border-white/10 rounded-lg p-4 text-white focus:border-purple-500/50 outline-none transition-all placeholder:text-gray-700"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Enter your password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-black border border-white/10 rounded-lg p-4 text-white focus:border-purple-500/50 outline-none transition-all placeholder:text-gray-700"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-black checked:bg-purple-600 transition-all cursor-pointer" />
                <span className="text-gray-400 group-hover:text-gray-200 transition-colors">Remember me</span>
              </label>
              <a href="#" className="text-purple-500 hover:text-purple-400 font-medium transition-colors">Forgot password?</a>
            </div>

            <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-xl font-bold text-lg transition-all transform active:scale-[0.98]">
              Log in
            </button>
          </form>
        </div>
      </div>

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
               <Send className="text-white w-5 h-5 opacity-70 hover:opacity-100 cursor-pointer" />
            </div>
            <div className="flex gap-2">
              <div className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-500 font-bold">VISA</div>
              <div className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-500 font-bold">MASTERCARD</div>
              <div className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-500 font-bold">AMEX</div>
              <div className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-500 font-bold">DISCOVER</div>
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

export default LoginPage;