'use client';

import React, { useState, useEffect } from 'react';
import { formatCurrency, Invoice } from '@/hooks/useLedger';

interface InvoiceGeneratorFormProps {
  onGenerate: (invoice: Invoice) => void;
  defaultTaxRate: number;
  currency: 'IDR' | 'USD';
}

export default function InvoiceGeneratorForm({ onGenerate, defaultTaxRate, currency }: InvoiceGeneratorFormProps) {
  const [clientName, setClientName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [qty, setQty] = useState('1');
  const [taxRate, setTaxRate] = useState(defaultTaxRate.toString());

  // Update taxRate if defaultTaxRate changes from settings
  useEffect(() => {
    setTaxRate(defaultTaxRate.toString());
  }, [defaultTaxRate]);

  // Computed values
  const [computed, setComputed] = useState({
    subtotal: 0,
    taxAmount: 0,
    grandTotal: 0
  });

  useEffect(() => {
    const p = parseFloat(price) || 0;
    const q = parseFloat(qty) || 0;
    const t = parseFloat(taxRate) || 0;

    const subtotal = p * q;
    const taxAmount = (subtotal * t) / 100;
    const grandTotal = subtotal + taxAmount;

    setComputed({ subtotal, taxAmount, grandTotal });
  }, [price, qty, taxRate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!clientName || !description || !price || !qty) {
      alert('Harap lengkapi semua data invoice!');
      return;
    }

    const newInvoice: Invoice = {
      id: Date.now(),
      clientName,
      description,
      price: parseFloat(price),
      qty: parseFloat(qty),
      taxRate: parseFloat(taxRate),
      subtotal: computed.subtotal,
      taxAmount: computed.taxAmount,
      grandTotal: computed.grandTotal,
      date: new Date().toISOString().split('T')[0],
      status: 'pending'
    };

    onGenerate(newInvoice);

    // Optional: Reset form
    setClientName('');
    setDescription('');
    setPrice('');
    setQty('1');
    setTaxRate(defaultTaxRate.toString());
  };

  return (
    <div className="glass-panel p-8 rounded-[2.5rem] border-white/10 shadow-2xl relative overflow-hidden">
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-white mb-6 tracking-tight">Generate Invoice Baru</h3>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {/* Client Name */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Nama Klien / Perusahaan</label>
              <input 
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Contoh: PT. Teknologi Maju"
                className="glass-input w-full font-bold"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Deskripsi Layanan / Produk</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detail pekerjaan..."
                className="glass-input w-full font-medium h-24 resize-none"
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {/* Unit Price */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Harga Satuan ({currency})</label>
                <input 
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="0"
                  className="glass-input w-full font-black"
                />
              </div>

              {/* Quantity */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Kuantitas (Qty)</label>
                <input 
                  type="number"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  placeholder="1"
                  className="glass-input w-full font-black"
                />
              </div>

              {/* Tax Rate */}
              <div className="space-y-2 col-span-2 md:col-span-1">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">PPN (%)</label>
                <div className="relative">
                  <input 
                    type="number"
                    value={taxRate}
                    onChange={(e) => setTaxRate(e.target.value)}
                    placeholder="11"
                    className="glass-input w-full font-black pr-10"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Real-time Summary */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-3">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-500 uppercase">Subtotal</span>
              <span className="text-white">{formatCurrency(computed.subtotal, currency)}</span>
            </div>
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-500 uppercase">Pajak (PPN)</span>
              <span className="text-rose-400">{formatCurrency(computed.taxAmount, currency)}</span>
            </div>
            <div className="pt-3 border-t border-white/10 flex justify-between items-center">
              <span className="text-[10px] font-black text-white uppercase tracking-widest">Grand Total</span>
              <span className="text-lg font-black text-brand-cyan">{formatCurrency(computed.grandTotal, currency)}</span>
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            className="w-full py-4 rounded-2xl bg-linear-to-r from-indigo-600 to-brand-purple text-white font-black text-xs uppercase tracking-[0.2em] hover:shadow-[0_20px_50px_-10px_rgba(79,70,229,0.5)] hover:-translate-y-1 transition-all active:scale-95 shadow-xl"
          >
            Terbitkan Invoice
          </button>
        </form>
      </div>

      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
    </div>
  );
}
