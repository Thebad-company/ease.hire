import React from 'react';
import { integrations } from '../data/mockData';

export const Integrations: React.FC = () => {
  return (
    <section className="py-32 px-4 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="mb-24 relative arc-container w-full h-[750px] flex justify-center">
          {/* Concentric Grid Arcs */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] border-t-2 border-dashed border-slate-100 rounded-[500px_500px_0_0] pointer-events-none"></div>
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] border-t-2 border-dashed border-slate-50 rounded-[400px_400px_0_0] pointer-events-none"></div>
          
          {/* Shared Center Point for Hub and Orbiting Logos */}
          <div className="absolute bottom-20 left-1/2 w-0 h-0">
            {/* Core Icon */}
            <div className="absolute -translate-x-1/2 -translate-y-1/2 z-30 w-32 h-32 bg-[#005236] text-white rounded-[2rem] flex items-center justify-center shadow-3xl shadow-emerald-500/30 animate-float border-4 border-white">
              <span className="material-symbols-outlined text-6xl font-black">hub</span>
            </div>

            {/* Orbiting Apps */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {integrations.apps.map((app, i) => (
                <div
                  key={i}
                  className={`absolute ${i % 2 === 0 ? 'animate-orbit-outer' : 'animate-orbit-inner'} flex items-center justify-center`}
                  style={{ 
                    animationDelay: app.delay,
                  }}
                >
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center border-2 border-slate-50 p-3 transition-transform hover:scale-125 pointer-events-auto">
                    <img src={app.icon} alt={app.name} className="w-full h-full object-contain opacity-80" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-40 bg-white pt-20">
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 tracking-tighter mb-8 leading-tight">
            Connect With The <br />
            <span className="text-[#b8e831] italic">Tools</span> You Already Use Daily
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium">
            {integrations.subheadline}
          </p>
          <button className="bg-[#b8e831] text-white px-12 py-5 rounded-2xl font-black text-xl shadow-2xl shadow-lime-300/40 hover:scale-105 transition-all">
            {integrations.cta}
          </button>
        </div>
      </div>
    </section>
  );
};
