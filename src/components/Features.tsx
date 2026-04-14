import React from 'react';
import { features } from '../data/mockData';

export const Features: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <p className="text-emerald-600 font-bold text-xs tracking-widest mb-6 uppercase bg-emerald-50 w-fit px-4 py-2 rounded-full mx-auto">
            // Our Features //
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 tracking-tight leading-tight max-w-5xl mx-auto mb-6">
            Streamline Your Hiring Workflow
          </h2>
          <p className="text-[#b8e831] text-3xl md:text-4xl lg:text-5xl font-black italic">From Start To Finish</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Dark Emerald */}
          <div className="bg-gradient-to-br from-emerald-700 to-emerald-800 rounded-2xl p-10 text-white shadow-2xl shadow-emerald-900/30 flex flex-col h-auto overflow-hidden group hover:shadow-3xl transition-all duration-500">
            <div className="mb-8">
              <h3 className="text-2xl font-black mb-4">{features.items[0].title}</h3>
              <p className="text-emerald-100/70 leading-relaxed font-medium text-sm">
                {features.items[0].description}
              </p>
            </div>
            <div className="mt-auto relative">
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 transform group-hover:scale-105 transition-all duration-500 shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-400 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-white text-lg">work</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Senior Product Manager</h4>
                    <p className="text-emerald-200 text-xs uppercase font-bold tracking-widest">Microsoft</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="bg-white/15 px-3 py-1.5 rounded-full text-xs font-bold">Full-Time</div>
                  <div className="bg-white/15 px-3 py-1.5 rounded-full text-xs font-bold">Unlimited</div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Light Emerald */}
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 rounded-2xl p-10 text-slate-900 shadow-lg shadow-emerald-100/50 flex flex-col h-auto overflow-hidden group hover:shadow-2xl transition-all duration-500 border border-emerald-200/50">
            <div className="mb-8">
              <h3 className="text-2xl font-black mb-4">{features.items[1].title}</h3>
              <p className="text-slate-600 leading-relaxed font-medium text-sm">
                {features.items[1].description}
              </p>
            </div>
            <div className="mt-auto relative space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3 border border-emerald-100/50 hover:shadow-md transition-all group-hover:translate-x-1">
                  <div className="w-8 h-8 rounded-full bg-emerald-200 flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="h-2 w-20 bg-emerald-100 rounded-full mb-2"></div>
                    <div className="h-1.5 w-14 bg-emerald-50 rounded-full"></div>
                  </div>
                  <div className="text-emerald-600 font-bold text-xs">85%</div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3: Soft Cream */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50/50 rounded-2xl p-10 text-slate-900 shadow-lg shadow-orange-100/30 flex flex-col h-auto overflow-hidden group hover:shadow-2xl transition-all duration-500 border border-orange-100/50">
            <div className="mb-8">
              <h3 className="text-2xl font-black mb-4">{features.items[2].title}</h3>
              <p className="text-slate-600 leading-relaxed font-medium text-sm">
                {features.items[2].description}
              </p>
            </div>
            <div className="mt-auto">
              <div className="bg-emerald-600 text-white p-4 rounded-2xl text-xs font-bold w-full mb-6 shadow-lg hover:shadow-xl transition-all group-hover:bg-emerald-700">
                Congrats! You've been accepted to the next stage
              </div>
              <div className="flex flex-wrap gap-3">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-3 border-white shadow-md hover:shadow-lg overflow-hidden hover:scale-110 transition-all bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-slate-500 text-lg">person</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
