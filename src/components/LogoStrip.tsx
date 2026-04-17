import { partners } from '../data/mockData';

export const LogoStrip: React.FC = () => {
  const clients = partners;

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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
          {clients.map((client, index) => (
            <div
              key={client.name}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 p-12 border border-slate-200 hover:border-slate-300 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex items-center justify-center"
              style={{
                animationDelay: `${index * 50}ms`
              }}
            >
              {/* Gradient Background on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-teal-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Accent Line */}
              <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-emerald-500 to-teal-500 group-hover:w-full transition-all duration-500"></div>

              {/* Content */}
              <div className="relative z-10 w-full h-16 flex items-center justify-center">
                <img 
                  src={client.icon} 
                  alt={client.name} 
                  className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                />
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
