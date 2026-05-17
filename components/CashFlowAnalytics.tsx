'use client';

import React, { useMemo } from 'react';

interface Transaction {
  id: number;
  text: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
}

interface CashFlowAnalyticsProps {
  transactions: Transaction[];
}

export default function CashFlowAnalytics({ transactions }: CashFlowAnalyticsProps) {
  const { ratio, isWarning, income, expenses } = useMemo(() => {
    const inc = transactions
      .filter((t) => t.type === 'income')
      .reduce((acc, curr) => acc + curr.amount, 0);
    const exp = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, curr) => acc + curr.amount, 0);

    const r = inc > 0 ? (exp / inc) * 100 : exp > 0 ? 100 : 0;

    return {
      ratio: Math.min(r, 100),
      isWarning: r > 50,
      income: inc,
      expenses: exp
    };
  }, [transactions]);

  return (
    <div className="glass-panel p-8 rounded-[2.5rem] border-white/10 flex flex-col gap-8 min-h-[400px]">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight">Analisis Arus Kas</h3>
          <p className="text-slate-400 text-sm mt-1">Efisiensi pengeluaran Anda.</p>
        </div>
        <div className={`p-3 rounded-2xl glass-panel border-white/10 ${isWarning ? 'text-rose-400 shadow-lg shadow-rose-500/20' : 'text-emerald-400'}`}>
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
      </div>

      <div className="space-y-6 flex-1 flex flex-col justify-center">
        <div className="flex justify-between items-end">
          <span className="text-4xl font-black text-white tracking-tighter">{ratio.toFixed(1)}%</span>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Rasio Pengeluaran</span>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden border border-white/5 p-1">
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-out shadow-lg ${isWarning ? 'bg-linear-to-r from-rose-500 to-orange-500 shadow-rose-500/40' : 'bg-linear-to-r from-emerald-500 to-cyan-500 shadow-emerald-500/40'}`}
            style={{ width: `${ratio}%` }}
          />
        </div>

        {/* Status Feedback */}
        <div className={`
          p-6 rounded-3xl glass-panel border-white/5 transition-all duration-500
          ${isWarning ? 'bg-rose-500/10 border-rose-500/20' : 'bg-emerald-500/10 border-emerald-500/20'}
        `}>
          {isWarning ? (
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h4 className="text-rose-400 font-bold text-sm">Peringatan Anggaran</h4>
                <p className="text-rose-400/70 text-xs mt-1 leading-relaxed">Pengeluaran Anda telah melebihi 50% dari total pemasukan. Pertimbangkan untuk meninjau kembali prioritas biaya.</p>
              </div>
            </div>
          ) : (
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h4 className="text-emerald-400 font-bold text-sm">Status Sehat</h4>
                <p className="text-emerald-400/70 text-xs mt-1 leading-relaxed">Arus kas Anda berada dalam kondisi yang sangat baik. Anda memiliki margin keuntungan yang sehat bulan ini.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="pt-6 border-t border-white/5 flex justify-between">
        <div className="text-center">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Pemasukan</p>
          <p className="text-white font-bold text-sm">Rp {income.toLocaleString('id-ID')}</p>
        </div>
        <div className="text-center">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Pengeluaran</p>
          <p className="text-white font-bold text-sm">Rp {expenses.toLocaleString('id-ID')}</p>
        </div>
      </div>
    </div>
  );
}
