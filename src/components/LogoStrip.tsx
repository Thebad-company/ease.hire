import React from 'react';

export const LogoStrip: React.FC = () => {
  const clients = [
    { name: 'Unilever' },
    { name: 'Schneider Electric' },
    { name: 'Walmart' },
    { name: 'Deloitte.' },
    { name: 'Intel' },
    { name: 'BP' },
    { name: 'ADP' },
    { name: 'Standard Chartered' },
    { name: 'BlueCross' }
  ];

  return (
    <section className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Our Clients</h2>
          <p className="text-slate-500 max-w-lg leading-relaxed font-bold text-sm md:text-base">
            EaseHire is helping the world's leading enterprises democratize career development, unlock skills and build a future-proof workforce.
          </p>
        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {clients.map((client, index) => (
            <div
              key={client.name}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 p-8 border border-slate-200 hover:border-slate-300 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              style={{
                animationDelay: `${index * 50}ms`
              }}
            >
              {/* Gradient Background on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-teal-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Accent Line */}
              <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-emerald-500 to-teal-500 group-hover:w-full transition-all duration-500"></div>

              {/* Content */}
              <div className="relative z-10 flex flex-col items-start justify-between h-full">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-100 to-teal-100 group-hover:from-emerald-200 group-hover:to-teal-200 transition-all duration-300 mb-4">
                  <span className="text-emerald-700 font-bold text-lg">
                    {client.name.charAt(0)}
                  </span>
                </div>
                
                <div className="flex-1"></div>
                
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors duration-300">
                    {client.name}
                  </h3>
                  <p className="text-sm text-slate-500 group-hover:text-slate-600 transition-colors duration-300 mt-2">
                    Industry leader
                  </p>
                </div>
              </div>

              {/* Decorative Element */}
              <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-emerald-100 to-transparent opacity-0 group-hover:opacity-50 rounded-full -mr-10 -mb-10 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Footer Text */}
        <div className="flex justify-center">
          <div className="text-slate-400 text-xs font-bold tracking-widest uppercase">
            What they say on us
          </div>
        </div>
      </div>
    </section>
  );
};
