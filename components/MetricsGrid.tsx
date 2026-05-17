'use client';

import React from 'react';

interface MetricsGridProps {
  metrics: {
    totalIncome: number;
    totalExpense: number;
    netBalance: number;
    safetyLevel: 'healthy' | 'warning' | 'critical';
    formattedIncome: string;
    formattedExpense: string;
    formattedBalance: string;
  };
}

export default function MetricsGrid({ metrics }: MetricsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Total Balance Card */}
      <div className={`
        glass-panel p-8 rounded-[2.5rem] border-white/10 group relative transition-all duration-500 overflow-hidden
        ${metrics.safetyLevel === 'healthy' ? 'hover:shadow-[0_0_50px_-12px_rgba(99,102,241,0.3)]' : 
          metrics.safetyLevel === 'warning' ? 'hover:shadow-[0_0_50px_-12px_rgba(245,158,11,0.3)]' : 
          'hover:shadow-[0_0_50px_-12px_rgba(244,63,94,0.3)]'}
      `}>
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Total Saldo</span>
            <div className={`
              p-3 rounded-2xl glass-panel border-white/10 transition-colors
              ${metrics.safetyLevel === 'healthy' ? 'text-brand-purple' : 
                metrics.safetyLevel === 'warning' ? 'text-amber-400' : 'text-rose-400'}
            `}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
          </div>
          <h2 className="text-3xl font-black text-white tracking-tighter mb-2">{metrics.formattedBalance}</h2>
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full animate-pulse ${metrics.safetyLevel === 'healthy' ? 'bg-emerald-400' : metrics.safetyLevel === 'warning' ? 'bg-amber-400' : 'bg-rose-500'}`} />
            <span className={`text-[10px] font-bold uppercase tracking-widest ${metrics.safetyLevel === 'healthy' ? 'text-emerald-400' : metrics.safetyLevel === 'warning' ? 'text-amber-400' : 'text-rose-400'}`}>
              {metrics.safetyLevel === 'healthy' ? 'Saldo Aman' : metrics.safetyLevel === 'warning' ? 'Waspada' : 'Kritis'}
            </span>
          </div>
        </div>
        <div className={`absolute -right-8 -bottom-8 w-32 h-32 opacity-10 blur-3xl transition-colors ${metrics.safetyLevel === 'healthy' ? 'bg-brand-purple' : metrics.safetyLevel === 'warning' ? 'bg-amber-400' : 'bg-rose-400'}`} />
      </div>

      {/* Total Income Card */}
      <div className="glass-panel p-8 rounded-[2.5rem] border-white/10 group relative transition-all duration-500 hover:shadow-[0_0_50px_-12px_rgba(16,185,129,0.3)] overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Pemasukan</span>
            <div className="p-3 rounded-2xl glass-panel border-white/10 text-brand-emerald group-hover:bg-brand-emerald/10 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </div>
          <h2 className="text-3xl font-black text-white tracking-tighter mb-2">{metrics.formattedIncome}</h2>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-brand-emerald uppercase tracking-widest">+ Live</span>
            <span className="text-[9px] font-medium text-slate-500 uppercase">Terakhir diperbarui: Hari ini</span>
          </div>
        </div>
        <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-brand-emerald opacity-10 blur-3xl" />
      </div>

      {/* Total Expenses Card */}
      <div className="glass-panel p-8 rounded-[2.5rem] border-white/10 group relative transition-all duration-500 hover:shadow-[0_0_50px_-12px_rgba(244,63,94,0.3)] overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Pengeluaran</span>
            <div className="p-3 rounded-2xl glass-panel border-white/10 text-rose-400 group-hover:bg-rose-400/10 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6" />
              </svg>
            </div>
          </div>
          <h2 className="text-3xl font-black text-white tracking-tighter mb-2">{metrics.formattedExpense}</h2>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-rose-400 uppercase tracking-widest">+ Live</span>
            <span className="text-[9px] font-medium text-slate-500 uppercase">Terakhir diperbarui: Hari ini</span>
          </div>
        </div>
        <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-rose-400 opacity-10 blur-3xl" />
      </div>
    </div>
  );
}
