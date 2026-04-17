import React from 'react';
import { Link } from 'react-router-dom';
import { navigation } from '../data/mockData';
import { Mail, Lock, ArrowRight } from 'lucide-react';

const Login: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 relative overflow-hidden flex items-center justify-center">
      {/* Background Decor */}
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none"></div>
      <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-emerald-100/30 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-[#b8e831]/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-xl">
        <div className="bg-white/80 backdrop-blur-2xl p-10 md:p-16 rounded-[3.5rem] shadow-3xl shadow-slate-200/50 border border-white/60">
          <div className="text-center mb-12">
            <Link to="/" className="inline-flex items-center gap-2 mb-8 group">
              <img src={navigation.logo} alt="EaseHire" className="h-10 w-auto group-hover:scale-110 transition-transform" />
              <span className="text-2xl font-black text-emerald-950 tracking-tighter">EaseHire</span>
            </Link>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-4 leading-tight">Welcome Back</h1>
            <p className="text-slate-500 font-medium">Empowering your recruitment journey with data-driven simplicity.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-900 uppercase tracking-widest ml-1">Work Email</label>
              <div className="relative group">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                <input 
                  type="email" 
                  placeholder="name@company.com" 
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl pl-16 pr-8 py-5 text-lg font-medium focus:outline-none focus:border-emerald-600 focus:bg-white transition-all shadow-sm focus:shadow-emerald-100"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-black text-slate-900 uppercase tracking-widest">Password</label>
                <a href="#" className="text-xs font-bold text-emerald-600 hover:text-emerald-800">Forgot?</a>
              </div>
              <div className="relative group">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl pl-16 pr-8 py-5 text-lg font-medium focus:outline-none focus:border-emerald-600 focus:bg-white transition-all shadow-sm focus:shadow-emerald-100"
                />
              </div>
            </div>

            <button className="w-full bg-emerald-950 text-white rounded-3xl py-5 text-xl font-black shadow-2xl shadow-emerald-900/40 hover:bg-emerald-900 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 group">
              Sign In
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>


          <p className="mt-12 text-center text-slate-500 font-medium">
            New to EaseHire? <Link to="/pricing" className="text-emerald-600 font-black hover:text-emerald-800">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
