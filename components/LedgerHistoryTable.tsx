'use client';

import React from 'react';
import { formatCurrency } from '@/hooks/useLedger';

interface Transaction {
  id: number;
  text: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
}

interface LedgerHistoryTableProps {
  transactions: Transaction[];
  currency: 'IDR' | 'USD';
}

const getCategoryStyles = (category: string) => {
  switch (category.toLowerCase()) {
    case 'salary': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    case 'saas': return 'text-brand-purple bg-brand-purple/10 border-brand-purple/20';
    case 'rent': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    case 'development': return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
    case 'marketing': return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
    case 'food': return 'text-orange-400 bg-orange-500/10 border-orange-500/20';
    case 'invoicing': return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
    default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
  }
};

export default function LedgerHistoryTable({ transactions, currency }: LedgerHistoryTableProps) {
  return (
    <div className="glass-panel rounded-[2.5rem] border-white/10 overflow-hidden shadow-2xl relative">
      <div className="p-8 border-b border-white/5 flex justify-between items-center">
        <h3 className="text-xl font-bold text-white tracking-tight">Riwayat Ledger Bisnis</h3>
        <button className="text-xs font-black text-brand-cyan hover:text-white transition-colors uppercase tracking-[0.2em] px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5">
          Lihat Semua
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-white/5 bg-white/[0.01]">
              <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Entri Deskripsi</th>
              <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Marker Kategori</th>
              <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Tanggal Ledger</th>
              <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Jumlah (IDR)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {transactions.map((tx) => (
              <tr key={tx.id} className="group hover:bg-white/[0.03] transition-all duration-300">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className={`
                      w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-transform group-hover:scale-110
                      ${tx.type === 'income' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}
                    `}>
                      <span className="font-black text-lg">{tx.type === 'income' ? '+' : '-'}</span>
                    </div>
                    <div>
                      <span className="font-bold text-white group-hover:text-brand-cyan transition-colors block leading-tight">
                        {tx.text}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6 text-center">
                  <span className={`inline-block px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${getCategoryStyles(tx.category)}`}>
                    {tx.category}
                  </span>
                </td>
                <td className="px-8 py-6 text-center">
                  <span className="text-sm text-slate-400 font-bold tracking-tight">
                    {new Date(tx.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <span className={`text-base font-black tracking-tight ${tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount, currency)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {transactions.length === 0 && (
        <div className="p-24 text-center">
          <div className="w-16 h-16 rounded-full bg-slate-800/50 border border-white/5 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          </div>
          <p className="text-slate-500 font-black text-xs uppercase tracking-widest">Belum ada catatan bookkeeping.</p>
        </div>
      )}
    </div>
  );
}
