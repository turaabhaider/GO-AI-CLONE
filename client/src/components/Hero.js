import React from 'react';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-black flex items-center overflow-hidden">
      
      {/* 1. THE SPOTLIGHT AURA */}
      <div className="absolute top-[-25%] left-[-15%] w-[65%] h-[90%] bg-purple-700/20 blur-[150px] rounded-full pointer-events-none z-0"></div>

      {/* 2. THE "JUST RIGHT" BRAIN LOGO (Perfect medium scale) */}
      <div className="absolute left-[-22%] top-1/2 -translate-y-1/2 w-[48%] max-w-[680px] z-10 pointer-events-none">
        <img 
          src="/brain.png" 
          alt="GO AI Core" 
          className="w-full h-auto object-contain opacity-95 drop-shadow-[0_0_50px_rgba(147,51,234,0.3)]"
        />
      </div>

      {/* 3. MAIN CONTENT */}
      <div className="relative z-20 pl-[22%] pr-12 mt-10">
        <h1 className="text-white text-6xl md:text-[100px] font-bold leading-[0.9] tracking-tighter mb-12">
          Built for the new era of <br />
          <span className="block mt-2">wealth</span>
        </h1>
        
        <div className="mb-28">
          <button className="bg-transparent border border-purple-500/50 text-white px-14 py-3 rounded-full font-bold tracking-[0.35em] text-[11px] hover:bg-purple-600/10 transition-all uppercase">
            JOIN NOW
          </button>
        </div>

        {/* 4 NEBULA ORBS (Hollow rings with mist effect) */}
        <div className="flex items-center gap-12">
          <div className="flex gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-16 h-16 rounded-full border border-white/20 bg-black flex items-center justify-center relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent opacity-60"></div>
                 <div className="w-10 h-10 rounded-full bg-purple-500/20 blur-[12px] animate-pulse"></div>
                 <div className="absolute inset-0 rounded-full shadow-[inset_0_0_18px_rgba(168,85,247,0.5)]"></div>
              </div>
            ))}
          </div>
          
          <div className="text-white text-[10px] uppercase tracking-[0.55em] font-bold leading-relaxed border-l border-white/10 pl-12 opacity-80">
            Unlock the <br /> future of <br /> finance
          </div>
        </div>
      </div>
    </section>
  );
}
