'use client';

import React, { useState } from 'react';

interface Transaction {
  id: number;
  text: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
}

interface CashFlowInputFormProps {
  onAddTransaction: (transaction: Transaction) => void;
}

export default function CashFlowInputForm({ onAddTransaction }: CashFlowInputFormProps) {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [category, setCategory] = useState('SaaS');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!text || !amount) {
      alert('Harap lengkapi semua data ledger!');
      return;
    }

    const newTransaction: Transaction = {
      id: Date.now(),
      text,
      amount: Math.abs(parseFloat(amount)),
      type,
      category,
      date: new Date().toISOString().split('T')[0],
    };

    onAddTransaction(newTransaction);

    // Reset Form
    setText('');
    setAmount('');
    setType('expense');
    setCategory('SaaS');
  };

  return (
    <div className="glass-panel p-8 rounded-[2.5rem] border-white/10 shadow-2xl relative overflow-hidden">
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-white mb-6 tracking-tight">Input Data Ledger</h3>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Description */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Deskripsi Transaksi</label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Masukkan deskripsi..."
              className="glass-input w-full font-bold"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Amount */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Jumlah (IDR)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                className="glass-input w-full font-black"
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Kategori</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="glass-input w-full appearance-none cursor-pointer font-bold"
              >
                {['SaaS', 'Rent', 'Development', 'Marketing', 'Salary', 'Food'].map(cat => (
                  <option key={cat} value={cat} className="bg-slate-900 text-white">{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Type Selector with +/- Indicators */}
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Tipe Ledger</label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setType('income')}
                className={`
                  flex-1 flex items-center justify-center gap-3 p-4 rounded-2xl glass-panel border-white/5 transition-all duration-300
                  ${type === 'income' ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 shadow-[0_0_20px_-5px_rgba(16,185,129,0.4)]' : 'text-slate-500 hover:text-slate-300'}
                `}
              >
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-black text-lg ${type === 'income' ? 'bg-emerald-500 text-slate-900' : 'bg-slate-800 text-slate-500'}`}>+</div>
                <span className="font-black text-xs uppercase tracking-widest">Pemasukan</span>
              </button>

              <button
                type="button"
                onClick={() => setType('expense')}
                className={`
                  flex-1 flex items-center justify-center gap-3 p-4 rounded-2xl glass-panel border-white/5 transition-all duration-300
                  ${type === 'expense' ? 'bg-rose-500/10 border-rose-500/40 text-rose-400 shadow-[0_0_20px_-5px_rgba(244,63,94,0.4)]' : 'text-slate-500 hover:text-slate-300'}
                `}
              >
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-black text-lg ${type === 'expense' ? 'bg-rose-500 text-slate-900' : 'bg-slate-800 text-slate-500'}`}>-</div>
                <span className="font-black text-xs uppercase tracking-widest">Pengeluaran</span>
              </button>
            </div>
          </div>

          {/* CTA Submit Button */}
          <button
            type="submit"
            className="w-full mt-4 py-4 rounded-2xl bg-linear-to-r from-brand-purple via-indigo-600 to-brand-blue text-white font-black text-xs uppercase tracking-[0.2em] hover:shadow-[0_20px_50px_-10px_rgba(99,102,241,0.5)] hover:-translate-y-1 transition-all active:scale-95 shadow-xl"
          >
            Daftarkan Data Bisnis
          </button>
        </form>
      </div>

      {/* Decorative Gradient Background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-cyan/5 rounded-full blur-[100px] pointer-events-none" />
    </div>
  );
}
