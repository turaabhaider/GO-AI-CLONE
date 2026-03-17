import React from 'react';

export default function Navbar() {
  return (
    <nav className="absolute top-0 w-full z-[100] flex justify-between items-center px-12 md:px-20 py-10 bg-transparent">
      
      {/* LOGO */}
      <div className="flex items-center cursor-pointer">
        <img 
          src="/logo.png" 
          alt="Logo" 
          className="h-[50px] w-auto relative z-10 object-contain" 
        />
      </div>

      {/* MEDIUM OPTIONS PUSHED RIGHT */}
      <div className="flex items-center">
        <ul className="flex gap-10 text-white text-[16px] font-medium tracking-tight">
          <li className="hover:text-purple-400 cursor-pointer transition-colors">Home</li>
          <li className="hover:text-purple-400 cursor-pointer transition-colors">Vision</li>
          <li className="hover:text-purple-400 cursor-pointer transition-colors">Platform</li>
          <li className="hover:text-purple-400 cursor-pointer transition-colors">Membership</li>
          <li className="hover:text-purple-400 cursor-pointer transition-colors">Contact</li>
          <li className="hover:text-purple-400 cursor-pointer transition-colors uppercase ml-4">
            Login
          </li>
        </ul>
      </div>
    </nav>
  );
}