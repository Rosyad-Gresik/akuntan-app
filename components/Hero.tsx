import React from 'react';

export default function Hero() {
  return (
    <section className="relative pt-20 pb-16 lg:pt-32 lg:pb-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Content */}
        <div className="flex flex-col space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold leading-tight tracking-tighter">
              <span className="block">Sederhanakan</span>
              <span className="text-gradient">Akuntansi Bisnis</span>
              <span className="block">Anda dalam Satu Dasbor</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-xl">
              Kelola keuangan, lacak pengeluaran, dan buat laporan pajak secara otomatis dengan platform akuntansi modern bertenaga AI.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 rounded-full bg-brand-purple hover:bg-brand-purple/90 text-white font-semibold transition-all transform hover:scale-105 shadow-lg shadow-brand-purple/20">
              Mulai Gratis
            </button>
            <button className="px-8 py-4 rounded-full glass-panel hover:bg-white/10 text-white font-semibold transition-all border-white/20">
              Lihat Demo
            </button>
          </div>

          {/* Social Proof / Trust Badge */}
          <div className="pt-8 flex items-center gap-4 text-sm text-slate-500">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800" />
              ))}
            </div>
            <p>Dipercaya oleh 500+ bisnis di Indonesia</p>
          </div>
        </div>

        {/* Right Side: Visual Mockup */}
        <div className="relative">
          <div className="glass-panel rounded-3xl p-6 md:p-8 animate-float relative z-10">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-xl font-bold text-white">Cash Flow</h3>
                <p className="text-sm text-slate-400">Update terakhir: Hari ini</p>
              </div>
              <div className="px-3 py-1 rounded-full bg-brand-emerald/20 text-brand-emerald text-xs font-medium border border-brand-emerald/30">
                +12.5%
              </div>
            </div>

            {/* Mockup Chart */}
            <div className="h-64 flex items-end gap-2 md:gap-4">
              {[40, 70, 45, 90, 65, 80, 100].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div 
                    className="w-full rounded-t-lg bg-linear-to-t from-brand-blue/40 to-brand-cyan/80 transition-all duration-1000 ease-out" 
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-[10px] text-slate-500 uppercase font-medium">B{i+1}</span>
                </div>
              ))}
            </div>

            {/* Floating Glass Element */}
            <div className="absolute -bottom-6 -left-6 glass-panel p-4 rounded-2xl shadow-2xl border-white/20 animate-pulse-slow">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-purple/20 flex items-center justify-center border border-brand-purple/30">
                  <svg className="w-6 h-6 text-brand-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Total Saldo</p>
                  <p className="text-sm font-bold text-white">Rp 128.450.000</p>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-purple/20 blur-[120px] -z-10" />
        </div>
      </div>
    </section>
  );
}
