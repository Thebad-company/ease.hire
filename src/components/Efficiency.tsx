import React from 'react';
import { efficiency } from '../data/mockData';

export const Efficiency: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Main Efficiency Highlight */}
          <div className="lg:col-span-8 bg-gradient-to-br from-[#fdfcf9] to-[#f5f3f0] p-12 md:p-16 rounded-3xl shadow-2xl shadow-orange-100/30 border border-orange-200/40 flex flex-col justify-center group hover:shadow-3xl transition-all duration-500">
            <div className="text-left">
              <span className="text-emerald-600 font-bold text-xs tracking-widest mb-6 block uppercase bg-emerald-50 w-fit px-4 py-2 rounded-full">
                {efficiency.tagline}
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-8 max-w-2xl text-slate-900 leading-tight">
                {efficiency.headline.split(' ').map((word: string, i: number) => (
                  <span key={i} className={i > 2 ? 'text-[#b8e831] block italic opacity-90' : ''}>{word} </span>
                ))}
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed max-w-xl mb-12 font-medium">
                {efficiency.description}
              </p>
              <a href="#" className="inline-flex items-center gap-3 text-emerald-700 font-black text-lg hover:text-emerald-900 group-hover:gap-5 transition-all bg-emerald-50 px-6 py-3 rounded-xl hover:bg-emerald-100">
                {efficiency.cta}
                <span className="material-symbols-outlined font-black">arrow_right_alt</span>
              </a>
            </div>
          </div>

          {/* Assessment Side Card */}
          <div className="lg:col-span-4 bg-gradient-to-br from-emerald-600 to-emerald-700 p-10 rounded-2xl text-white flex flex-col justify-between shadow-2xl shadow-emerald-900/30 relative overflow-hidden group hover:shadow-2xl hover:shadow-emerald-900/40 transition-all duration-500">
            {/* Abstract Background Detail */}
            <div className="absolute top-[-20%] right-[-20%] w-40 h-40 bg-emerald-400/20 rounded-full blur-[50px] group-hover:scale-125 transition-transform duration-700"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-24 h-24 bg-emerald-500/10 rounded-full blur-[30px]"></div>
            
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/15 rounded-xl flex items-center justify-center mb-6 border border-white/20 backdrop-blur-sm group-hover:bg-white/20 transition-all">
                <span className="material-symbols-outlined text-white text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
              </div>
              <h3 className="text-xl md:text-2xl font-black mb-4 leading-tight">{efficiency.assessment.title}</h3>
              <p className="text-emerald-100/75 text-sm leading-relaxed font-medium mb-8">{efficiency.assessment.description}</p>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 mb-8 pb-8 border-b border-white/10">
                <div>
                  <p className="text-emerald-100/60 text-xs font-bold uppercase tracking-wide mb-1">Quality</p>
                  <p className="text-white font-black text-lg">99.9%</p>
                </div>
                <div>
                  <p className="text-emerald-100/60 text-xs font-bold uppercase tracking-wide mb-1">Support</p>
                  <p className="text-white font-black text-lg">24/7</p>
                </div>
              </div>
            </div>
            
            <button className="relative z-10 bg-white text-emerald-700 font-black py-3 px-6 rounded-lg text-sm hover:bg-emerald-50 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform">
              {efficiency.assessment.cta}
            </button>
          </div>
        </div>

        {/* Dynamic Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {efficiency.features.map((feature: any, i: number) => (
            <div key={i} className="bg-white p-10 rounded-2xl shadow-lg shadow-slate-100/50 border border-slate-200/60 transition-all hover:shadow-2xl hover:shadow-slate-200/50 hover:translate-y-[-8px] group cursor-pointer">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-md transition-transform group-hover:scale-110 group-hover:rotate-6"
                style={{ backgroundColor: feature.bg }}
              >
                <span className="material-symbols-outlined text-3xl font-black" style={{ color: feature.color }}>{feature.icon}</span>
              </div>
              <h4 className="text-xl font-black mb-4 text-slate-900 tracking-tight group-hover:text-emerald-700 transition-colors">{feature.title}</h4>
              <p className="text-slate-500 font-medium leading-relaxed">{feature.description}</p>
              <div className="mt-6 h-1 w-0 bg-gradient-to-r from-emerald-500 to-emerald-400 group-hover:w-full transition-all duration-500 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
