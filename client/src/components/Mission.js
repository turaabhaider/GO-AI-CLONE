import React from 'react';

export default function Mission() {
  return (
    <section className="bg-black py-32 px-10 relative">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-white text-7xl md:text-9xl font-bold mb-12 tracking-tighter">Mission</h2>
        <p className="text-purple-500 text-[10px] uppercase tracking-[0.5em] mb-10 font-bold">To reinvent wealth through intelligence</p>
        <p className="text-gray-400 text-lg md:text-xl leading-relaxed font-light">
          GO AI exists to merge financial education, trading technology, and human potential into a 
          single ecosystem of empowerment. We engineer prosperity through community, 
          automation, and data-driven precision.
        </p>
      </div>
      {/* Background glow for the Mission section */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/5 blur-[150px] rounded-full"></div>
    </section>
  );
}