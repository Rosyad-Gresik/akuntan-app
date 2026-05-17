'use client';

import React, { useState, useMemo } from 'react';
import { Transaction, formatCurrency } from '@/hooks/useLedger';

interface FinancialReportsProps {
  transactions: Transaction[];
  currency: 'IDR' | 'USD';
}

export default function FinancialReports({ transactions, currency }: FinancialReportsProps) {
  const [typeFilter, setTypeFilter] = useState<'all' | 'income' | 'expense'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  // Available categories from transactions
  const categories = useMemo(() => {
    const cats = new Set(transactions.map(t => t.category));
    return ['all', ...Array.from(cats)];
  }, [transactions]);

  // Filtered transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchType = typeFilter === 'all' || t.type === typeFilter;
      const matchCategory = categoryFilter === 'all' || t.category === categoryFilter;
      return matchType && matchCategory;
    });
  }, [transactions, typeFilter, categoryFilter]);

  // Analytics: Expense Breakdown
  const expenseAnalytics = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const totalExpense = expenses.reduce((acc, curr) => acc + curr.amount, 0);
    
    const breakdown = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(breakdown)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: totalExpense > 0 ? (amount / totalExpense) * 100 : 0
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [transactions]);

  // CSV Export Function
  const exportToCSV = () => {
    const headers = ['ID', 'Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = filteredTransactions.map(t => [
      t.id,
      t.date,
      `"${t.text.replace(/"/g, '""')}"`,
      t.category,
      t.type,
      t.amount
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `laporan_keuangan_${new Date().getFullYear()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Top Section: Filters & Export */}
      <div className="glass-panel p-8 rounded-[2.5rem] border-white/10 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-white tracking-tight">Laporan Pajak & Finansial</h3>
            <p className="text-slate-400 text-sm font-medium">Analisis mendalam pengeluaran dan ekspor data pajak.</p>
          </div>
          
          <button 
            onClick={exportToCSV}
            className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-brand-purple font-black text-xs uppercase tracking-[0.2em] hover:bg-brand-cyan hover:text-white transition-all shadow-xl shadow-brand-purple/10 active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Ekspor Laporan (CSV)
          </button>
        </div>

        {/* Filters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Filter Tipe Transaksi</label>
            <div className="flex gap-2 p-1 glass-panel rounded-2xl border-white/5">
              {(['all', 'income', 'expense'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t)}
                  className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${typeFilter === t ? 'bg-white/10 text-white shadow-inner' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  {t === 'all' ? 'Semua' : t === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Filter Kategori</label>
            <select 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="glass-input w-full font-bold appearance-none cursor-pointer"
            >
              {categories.map(cat => (
                <option key={cat} value={cat} className="bg-slate-900 text-white">
                  {cat === 'all' ? 'Semua Kategori' : cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Analytics & Data Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Expense Breakdown Card */}
        <div className="lg:col-span-1 glass-panel p-8 rounded-[2.5rem] border-white/10 shadow-2xl flex flex-col">
          <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] mb-8">Expense Breakdown</h4>
          <div className="space-y-8 flex-1">
            {expenseAnalytics.map((item) => (
              <div key={item.category} className="space-y-3">
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold text-slate-300">{item.category}</span>
                  <span className="text-xs font-black text-white">{formatCurrency(item.amount, currency)}</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-linear-to-r from-brand-purple to-brand-blue transition-all duration-1000 ease-out"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest text-right">
                  {item.percentage.toFixed(1)}% Dari Total
                </div>
              </div>
            ))}
            {expenseAnalytics.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center p-10 opacity-50">
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-slate-700 mb-4" />
                <p className="text-[10px] font-bold text-slate-500 uppercase">Belum ada data pengeluaran.</p>
              </div>
            )}
          </div>
        </div>

        {/* Filtered List Card */}
        <div className="lg:col-span-2 glass-panel rounded-[2.5rem] border-white/10 overflow-hidden shadow-2xl flex flex-col">
          <div className="p-8 border-b border-white/5 flex justify-between items-center">
            <h3 className="text-xl font-bold text-white tracking-tight">Data Terfilter</h3>
            <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-brand-cyan uppercase tracking-widest">
              {filteredTransactions.length} Record
            </span>
          </div>
          
          <div className="overflow-y-auto max-h-[600px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.01]">
                  <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Description</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Date</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="group hover:bg-white/[0.03] transition-all duration-300">
                    <td className="px-8 py-6">
                      <p className="text-sm font-bold text-white mb-0.5">{tx.text}</p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">{tx.category}</p>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <span className="text-xs text-slate-400 font-bold">{new Date(tx.date).toLocaleDateString('id-ID')}</span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <span className={`text-sm font-black ${tx.type === 'income' ? 'text-brand-emerald' : 'text-rose-400'}`}>
                        {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount, currency)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredTransactions.length === 0 && (
              <div className="p-20 text-center">
                <p className="text-slate-500 font-black text-xs uppercase tracking-widest">Tidak ada data yang cocok dengan filter.</p>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none" />
    </div>
  );
}
