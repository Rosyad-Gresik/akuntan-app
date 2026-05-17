'use client';

import React, { useState, useMemo, useEffect } from 'react';
import MetricsGrid from './MetricsGrid';
import CashFlowInputForm from './CashFlowInputForm';
import CashFlowAnalytics from './CashFlowAnalytics';
import LedgerHistoryTable from './LedgerHistoryTable';
import MonthlyCashFlowChart from './MonthlyCashFlowChart';
import InvoiceCenter from './InvoiceCenter';
import { useLedger, Transaction, Settings, formatCurrency } from '@/hooks/useLedger';

// --- INLINED COMPONENT: FinancialReports ---
interface FinancialReportsProps {
  transactions: Transaction[];
  currency: 'IDR' | 'USD';
  onImportTransactions: (txs: Transaction[]) => void;
}

function FinancialReports({ transactions, currency, onImportTransactions }: FinancialReportsProps) {
  const [typeFilter, setTypeFilter] = useState<'all' | 'income' | 'expense'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [isImporting, setIsImporting] = useState(false);

  const categories = useMemo(() => {
    const cats = new Set(transactions.map(t => t.category));
    return ['all', ...Array.from(cats)];
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchType = typeFilter === 'all' || t.type === typeFilter;
      const matchCategory = categoryFilter === 'all' || t.category === categoryFilter;
      return matchType && matchCategory;
    });
  }, [transactions, typeFilter, categoryFilter]);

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

  const exportToCSV = () => {
    const headers = ['ID', 'Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = filteredTransactions.map(t => [
      t.id, t.date, `"${t.text.replace(/"/g, '""')}"`, t.category, t.type, t.amount
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsImporting(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const rows = text.split('\n').slice(1); // Skip header
        const importedTxs: Transaction[] = rows
          .filter(row => row.trim() !== '')
          .map(row => {
            // Very basic CSV parser (handling quoted text is tricky but let's do a simple split first)
            // Format: ID, Date, Description, Category, Type, Amount
            const parts = row.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
            return {
              id: Date.now() + Math.random(),
              date: parts[1]?.trim() || new Date().toISOString().split('T')[0],
              text: parts[2]?.replace(/"/g, '').trim() || 'Imported Data',
              category: parts[3]?.trim() || 'General',
              type: (parts[4]?.trim() as 'income' | 'expense') || 'expense',
              amount: Math.abs(parseFloat(parts[5])) || 0
            };
          });

        if (importedTxs.length > 0) {
          onImportTransactions(importedTxs);
          alert(`${importedTxs.length} transaksi berhasil diimpor!`);
        }
      } catch (err) {
        console.error('Import failed:', err);
        alert('Gagal mengimpor file. Pastikan format CSV benar.');
      } finally {
        setIsImporting(false);
      }
    };
    reader.readAsText(file);
  };

  const annualData = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    return months.map((month, index) => {
      const monthTransactions = transactions.filter(t => new Date(t.date).getMonth() === index);
      const income = monthTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
      const expense = monthTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
      return { month, income, expense, net: income - expense };
    });
  }, [transactions]);

  const maxVal = Math.max(...annualData.map(d => Math.max(d.income, d.expense)), 1);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

      {/* Annual Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 print:hidden">
        {/* Trajectory Chart */}
        <div className="glass-panel p-8 rounded-[2.5rem] border-white/10 shadow-2xl relative overflow-hidden group">
          <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] mb-8 flex justify-between items-center">
            Tren Arus Kas Bulanan
            <span className="text-[10px] text-brand-emerald">Kinerja Kas</span>
          </h4>
          <div className="h-64 w-full relative flex items-end justify-between gap-1">
            {annualData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group/bar">
                <div className="w-full relative flex flex-col justify-end h-48 bg-white/5 rounded-t-lg overflow-hidden">
                  <div
                    className="w-full bg-linear-to-t from-brand-purple to-brand-blue opacity-80 group-hover/bar:opacity-100 transition-all duration-500"
                    style={{ height: `${(d.income / maxVal) * 100}%` }}
                  />
                  <div
                    className="absolute bottom-0 w-full bg-rose-500/40 border-t border-rose-500/50"
                    style={{ height: `${(d.expense / maxVal) * 100}%` }}
                  />
                </div>
                <span className="text-[9px] font-black text-slate-500 uppercase">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Chart */}
        <div className="glass-panel p-8 rounded-[2.5rem] border-white/10 shadow-2xl relative overflow-hidden group">
          <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] mb-8 flex justify-between items-center">
            Pendapatan vs Pengeluaran
            <span className="text-[10px] text-brand-blue">Komparasi</span>
          </h4>
          <div className="h-64 w-full flex items-end gap-4 px-2">
            {annualData.filter((_, i) => i % 2 === 0).map((d, i) => (
              <div key={i} className="flex-1 space-y-2">
                <div className="flex items-end gap-1.5 h-48">
                  <div
                    className="flex-1 bg-emerald-500/80 rounded-t-sm transition-all duration-700"
                    style={{ height: `${(d.income / maxVal) * 100}%` }}
                  />
                  <div
                    className="flex-1 bg-rose-500/80 rounded-t-sm transition-all duration-700"
                    style={{ height: `${(d.expense / maxVal) * 100}%` }}
                  />
                </div>
                <div className="text-center text-[9px] font-black text-slate-500">{d.month}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Import & Export Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 print:hidden">
        <div className="glass-panel p-8 rounded-[2.5rem] border-white/10 shadow-2xl flex flex-col justify-center relative overflow-hidden group">
          <label className="flex flex-col items-center justify-center gap-4 cursor-pointer py-6 border-2 border-dashed border-white/10 rounded-3xl hover:border-brand-cyan/50 transition-all group-hover:bg-white/5">
            <div className="w-12 h-12 rounded-2xl bg-brand-cyan/10 flex items-center justify-center text-brand-cyan">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
            </div>
            <div className="text-center">
              <p className="text-sm font-black text-white uppercase tracking-widest">Smart Data Import</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase mt-1">Klik atau Tarik File CSV ke Sini</p>
            </div>
            <input type="file" accept=".csv" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>

        <div className="glass-panel p-8 rounded-[2.5rem] border-white/10 shadow-2xl flex flex-col justify-center gap-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h3 className="text-xl font-black text-white tracking-tight">Eksport & Cetak</h3>
              <p className="text-slate-400 text-xs font-medium">Dokumentasi resmi laporan keuangan Anda.</p>
            </div>
            <div className="flex gap-3">
              <button onClick={exportToCSV} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-black text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all">
                CSV
              </button>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-3 px-8 py-3 rounded-xl bg-white text-brand-purple font-black text-[10px] uppercase tracking-widest hover:bg-brand-cyan hover:text-white transition-all shadow-xl shadow-brand-purple/10"
              >
                Cetak Laporan
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-panel p-8 rounded-[2.5rem] border-white/10 shadow-2xl relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Filter Tipe</label>
            <div className="flex gap-2 p-1 glass-panel rounded-2xl border-white/5">
              {(['all', 'income', 'expense'] as const).map((t) => (
                <button key={t} onClick={() => setTypeFilter(t)} className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${typeFilter === t ? 'bg-white/10 text-white shadow-inner' : 'text-slate-400 hover:text-slate-200'}`}>
                  {t === 'all' ? 'Semua' : t === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Filter Kategori</label>
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="glass-input w-full font-bold appearance-none cursor-pointer">
              {categories.map(cat => (
                <option key={cat} value={cat} className="bg-slate-900 text-white">{cat === 'all' ? 'Semua Kategori' : cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 glass-panel p-8 rounded-[2.5rem] border-white/10 shadow-2xl flex flex-col">
          <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] mb-8">Expense Breakdown</h4>
          <div className="space-y-8 flex-1">
            {expenseAnalytics.map((item) => (
              <div key={item.category} className="space-y-3">
                <div className="flex justify-between items-end"><span className="text-xs font-bold text-slate-300">{item.category}</span><span className="text-xs font-black text-white">{formatCurrency(item.amount, currency)}</span></div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-linear-to-r from-brand-purple to-brand-blue transition-all duration-1000 ease-out" style={{ width: `${item.percentage}%` }} /></div>
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest text-right">{item.percentage.toFixed(1)}% Dari Total</div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-2 glass-panel rounded-[2.5rem] border-white/10 overflow-hidden shadow-2xl flex flex-col">
          <div className="p-8 border-b border-white/5 flex justify-between items-center"><h3 className="text-xl font-bold text-white tracking-tight">Data Terfilter</h3><span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-brand-cyan uppercase tracking-widest">{filteredTransactions.length} Record</span></div>
          <div className="overflow-y-auto max-h-[600px]">
            <table className="w-full text-left border-collapse">
              <thead><tr className="border-b border-white/5 bg-white/[0.01]"><th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Description</th><th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Date</th><th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Amount</th></tr></thead>
              <tbody className="divide-y divide-white/5">
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="group hover:bg-white/[0.03] transition-all duration-300">
                    <td className="px-8 py-6"><p className="text-sm font-bold text-white mb-0.5">{tx.text}</p><p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">{tx.category}</p></td>
                    <td className="px-8 py-6 text-center"><span className="text-xs text-slate-400 font-bold">{new Date(tx.date).toLocaleDateString('id-ID')}</span></td>
                    <td className="px-8 py-6 text-right"><span className={`text-sm font-black ${tx.type === 'income' ? 'text-brand-emerald' : 'text-rose-400'}`}>{tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount, currency)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Official Print Report Layout - Only visible on window.print() */}
      <div className="hidden print:block fixed inset-0 bg-white z-[9999] p-12 text-black overflow-y-auto">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Print Header */}
          <div className="flex justify-between items-start border-b-4 border-black pb-8">
            <div>
              <h1 className="text-4xl font-black uppercase tracking-tighter mb-1">Laporan Keuangan Resmi</h1>
              <p className="text-slate-500 font-bold tracking-widest text-xs uppercase">Generated via Akuntan Dashboard • {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
            <div className="text-right">
              <p className="font-black text-xl">Laporan Tahunan</p>
              <p className="text-slate-500 font-bold text-xs uppercase">{new Date().getFullYear()}</p>
            </div>
          </div>

          {/* Print Metrics Summary */}
          <div className="grid grid-cols-3 gap-8">
            <div className="border-2 border-black p-6">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Total Pendapatan</p>
              <p className="text-2xl font-black">{formatCurrency(transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0), currency)}</p>
            </div>
            <div className="border-2 border-black p-6">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Total Pengeluaran</p>
              <p className="text-2xl font-black text-rose-600">{formatCurrency(transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0), currency)}</p>
            </div>
            <div className="border-2 border-black p-6 bg-slate-50">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Saldo Bersih</p>
              <p className="text-2xl font-black">{formatCurrency(transactions.reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0), currency)}</p>
            </div>
          </div>

          {/* Print Annual Trajectory */}
          <div className="space-y-6">
            <h3 className="text-lg font-black uppercase tracking-widest border-b-2 border-black pb-2">Analisis Arus Kas Tahunan</h3>
            <div className="grid grid-cols-2 gap-10">
              <div className="space-y-3">
                <p className="text-[10px] font-black uppercase text-slate-500">Visualisasi Tren Bulanan</p>
                <div className="h-40 flex items-end justify-between gap-1 border-b border-slate-300 pb-1">
                  {annualData.map((d, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div className="w-full relative flex flex-col justify-end h-24 bg-slate-50 border border-slate-100">
                        <div className="w-full bg-slate-800" style={{ height: `${(d.income / maxVal) * 100}%` }} />
                        <div className="absolute bottom-0 w-full bg-rose-200" style={{ height: `${(d.expense / maxVal) * 100}%` }} />
                      </div>
                      <span className="text-[7px] font-bold text-slate-400">{d.month}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-[10px] font-black uppercase text-slate-500">Komparasi Pendapatan vs Beban</p>
                <div className="h-40 flex items-end gap-3 border-b border-slate-300 pb-1 px-2">
                  {annualData.filter((_, i) => i % 2 === 0).map((d, i) => (
                    <div key={i} className="flex-1 space-y-1">
                      <div className="flex items-end gap-1 h-24">
                        <div className="flex-1 bg-slate-700" style={{ height: `${(d.income / maxVal) * 100}%` }} />
                        <div className="flex-1 bg-rose-300" style={{ height: `${(d.expense / maxVal) * 100}%` }} />
                      </div>
                      <div className="text-center text-[7px] font-bold text-slate-400">{d.month}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Print Ledger Table */}
          <div className="space-y-4">
            <h3 className="text-lg font-black uppercase tracking-widest border-b-2 border-black pb-2">Riwayat Transaksi Lengkap</h3>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-black text-[10px] font-black uppercase tracking-widest">
                  <th className="py-3">Tanggal</th>
                  <th className="py-3">Keterangan</th>
                  <th className="py-3">Kategori</th>
                  <th className="py-3 text-right">Nominal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="text-xs font-bold">
                    <td className="py-3">{new Date(tx.date).toLocaleDateString('id-ID')}</td>
                    <td className="py-3">{tx.text}</td>
                    <td className="py-3 text-slate-500 uppercase text-[9px] font-black tracking-widest">{tx.category}</td>
                    <td className={`py-3 text-right font-black ${tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount, currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Print Footer */}
          <div className="pt-20 text-center border-t border-slate-200">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Dokumen ini dihasilkan secara otomatis dan sah secara digital.</p>
            <p className="text-[9px] font-bold text-slate-400 mt-1">© {new Date().getFullYear()} Akuntan Dashboard System</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- INLINED COMPONENT: SettingsPanel ---
interface SettingsPanelProps {
  settings: Settings;
  onUpdateSettings: (settings: Settings) => void;
  onResetData: () => void;
}

function SettingsPanel({ settings, onUpdateSettings, onResetData }: SettingsPanelProps) {
  const [formData, setFormData] = useState<Settings>(settings);
  const [isSaving, setIsSaving] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      onUpdateSettings(formData);
      setIsSaving(false);
      alert('Konfigurasi berhasil disimpan!');
    }, 600);
  };

  const handleReset = () => {
    onResetData();
    setShowResetModal(false);
    alert('Seluruh data berhasil dihapus.');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-1"><h3 className="text-2xl font-black text-white tracking-tight">Pengaturan Platform</h3><p className="text-slate-400 text-sm font-medium">Kelola identitas bisnis dan konfigurasi finansial global Anda.</p></div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-panel p-8 rounded-[2.5rem] border-white/10 shadow-2xl space-y-6">
          <div className="flex items-center gap-3 mb-2"><h4 className="text-sm font-black text-white uppercase tracking-[0.2em]">Profil Bisnis</h4></div>
          <div className="space-y-4">
            <div className="space-y-2"><label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Nama Perusahaan</label><input type="text" value={formData.companyName} onChange={(e) => setFormData({ ...formData, companyName: e.target.value })} className="glass-input w-full font-bold" /></div>
            <div className="space-y-2"><label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Email Finansial</label><input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="glass-input w-full font-bold" /></div>
          </div>
        </div>
        <div className="glass-panel p-8 rounded-[2.5rem] border-white/10 shadow-2xl space-y-6">
          <div className="flex items-center gap-3 mb-2"><h4 className="text-sm font-black text-white uppercase tracking-[0.2em]">Konfigurasi Global</h4></div>
          <div className="space-y-6">
            <div className="space-y-2"><label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Mata Uang</label><div className="flex gap-3">{(['IDR', 'USD'] as const).map((curr) => (<button key={curr} type="button" onClick={() => setFormData({ ...formData, currency: curr })} className={`flex-1 py-4 rounded-2xl glass-panel transition-all ${formData.currency === curr ? 'bg-white/10 text-white shadow-inner' : 'text-slate-500'}`}><span className="font-black text-sm">{curr}</span></button>))}</div></div>
            <div className="space-y-2"><label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Default PPN (%)</label><input type="number" value={formData.globalTaxRate} onChange={(e) => setFormData({ ...formData, globalTaxRate: parseFloat(e.target.value) || 0 })} className="glass-input w-full font-black" /></div>
          </div>
        </div>

        <div className="lg:col-span-2 glass-panel p-8 rounded-[2.5rem] border-rose-500/20 bg-rose-500/5 shadow-2xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg font-black text-white uppercase tracking-tight">Zona Bahaya</h4>
            <p className="text-slate-400 text-xs font-medium">Menghapus seluruh transaksi, invoice, dan mereset sistem ke kondisi awal.</p>
          </div>
          <button
            type="button"
            onClick={() => setShowResetModal(true)}
            className="px-8 py-4 rounded-2xl bg-rose-600 text-white font-black text-xs uppercase tracking-[0.2em] hover:bg-rose-500 hover:shadow-[0_0_30px_rgba(225,29,72,0.4)] transition-all active:scale-95"
          >
            Reset Semua Data
          </button>
        </div>

        <div className="lg:col-span-2 flex justify-end">
          <button type="submit" disabled={isSaving} className={`px-12 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] transition-all ${isSaving ? 'bg-slate-800' : 'bg-white text-brand-purple hover:shadow-xl hover:scale-105'}`}>
            {isSaving ? 'Menyimpan...' : 'Simpan Konfigurasi'}
          </button>
        </div>
      </form>

      {/* Confirmation Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={() => setShowResetModal(false)} />
          <div className="glass-panel max-w-md w-full p-10 rounded-[3rem] border-white/10 shadow-2xl relative z-10 text-center space-y-8 animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 bg-rose-500/20 rounded-3xl flex items-center justify-center mx-auto text-rose-500">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-white tracking-tight">Hapus Semua Data?</h3>
              <p className="text-slate-400 text-sm font-medium leading-relaxed">Tindakan ini permanen dan tidak dapat dibatalkan. Seluruh riwayat transaksi dan invoice akan hilang.</p>
            </div>
            <div className="flex flex-col gap-3 pt-4">
              <button onClick={handleReset} className="w-full py-5 rounded-2xl bg-rose-600 text-white font-black text-xs uppercase tracking-[0.2em] hover:bg-rose-500 shadow-xl transition-all">Ya, Hapus Permanen</button>
              <button onClick={() => setShowResetModal(false)} className="w-full py-5 rounded-2xl bg-white/5 text-slate-400 font-black text-xs uppercase tracking-[0.2em] hover:text-white transition-all">Batal</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- MAIN COMPONENT: DashboardCoreLayout ---
export default function DashboardCoreLayout({ children }: { children?: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'invoice-center' | 'reports' | 'settings'>('dashboard');

  const {
    transactions, invoices, metrics, settings, isLoaded,
    addTransaction, addInvoice, updateSettings, resetLedger, importTransactions
  } = useLedger();

  if (!isLoaded) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white font-black uppercase tracking-[0.5em] animate-pulse">Initializing System...</div>;

  return (
    <div className="min-h-screen bg-mesh-gradient flex flex-col md:flex-row overflow-hidden relative print:bg-white print:block">

      {/* Mobile Hamburger Button */}
      <div className="md:hidden fixed top-4 left-4 z-[100] print:hidden">
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-3 glass-panel rounded-xl text-white shadow-xl">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isSidebarOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
          </svg>
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 transition-transform duration-500 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:relative md:inset-auto p-6 print:hidden`}>
        <div className="h-full glass-panel rounded-[2rem] border-white/10 flex flex-col p-8 gap-10 shadow-2xl">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-brand-purple to-brand-blue flex items-center justify-center font-bold text-white text-xl">A</div>
            <span className="font-extrabold text-2xl text-white tracking-tight">Akuntan.</span>
          </div>

          <nav className="flex-1 space-y-3">
            {[
              { id: 'dashboard', name: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
              { id: 'invoice-center', name: 'Invoice Center', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' },
              { id: 'reports', name: 'Laporan', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
              { id: 'settings', name: 'Pengaturan', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (['dashboard', 'invoice-center', 'reports', 'settings'].includes(item.id)) {
                    setActiveTab(item.id as any);
                    setIsSidebarOpen(false);
                  }
                }}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 ${activeTab === item.id ? 'bg-white/10 text-white shadow-inner' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
                <span className="font-bold text-sm">{item.name}</span>
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 md:pl-4 overflow-y-auto z-10 print:p-0 print:overflow-visible">
        <div className="max-w-7xl mx-auto space-y-8 print:max-w-none print:space-y-0">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 print:hidden">
            <div>
              <h1 className="text-3xl font-black text-white tracking-tight">
                {activeTab === 'dashboard' ? 'Akuntansi Dashboard' : activeTab === 'invoice-center' ? 'Invoice Center' : activeTab === 'reports' ? 'Laporan Keuangan' : 'Pengaturan'}
              </h1>
              <p className="text-slate-400 mt-1 font-medium">
                {activeTab === 'dashboard' ? 'Pantau kesehatan finansial Anda secara real-time.' : activeTab === 'invoice-center' ? 'Kelola faktur dan penagihan klien Anda.' : activeTab === 'reports' ? 'Filter dan ekspor data finansial untuk kebutuhan pajak.' : 'Kelola identitas bisnis dan konfigurasi global.'}
              </p>
            </div>
          </div>

          <div className="space-y-8 print:space-y-0">
            {children || (
              <>
                {activeTab === 'dashboard' && (
                  <>
                    <MetricsGrid metrics={metrics} />
                    <MonthlyCashFlowChart transactions={transactions} />
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <CashFlowInputForm onAddTransaction={addTransaction} />
                      <CashFlowAnalytics transactions={transactions} />
                    </div>
                    <LedgerHistoryTable transactions={transactions} currency={settings.currency} />
                  </>
                )}
                {activeTab === 'invoice-center' && (
                  <InvoiceCenter invoices={invoices} onAddInvoice={addInvoice} settings={settings} />
                )}
                {activeTab === 'reports' && (
                  <FinancialReports transactions={transactions} currency={settings.currency} onImportTransactions={importTransactions} />
                )}
                {activeTab === 'settings' && (
                  <SettingsPanel settings={settings} onUpdateSettings={updateSettings} onResetData={resetLedger} />
                )}
              </>
            )}
          </div>
        </div>
      </main>

      {isSidebarOpen && (
        <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity print:hidden" />
      )}
    </div>
  );
}
