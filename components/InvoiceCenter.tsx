'use client';

import React, { useState } from 'react';
import { Invoice, formatCurrency, Settings } from '@/hooks/useLedger';
import InvoiceGeneratorForm from './InvoiceGeneratorForm';
import InvoiceDocument from './InvoiceDocument';

interface InvoiceCenterProps {
  invoices: Invoice[];
  onAddInvoice: (invoice: Invoice) => void;
  settings: Settings;
}

export default function InvoiceCenter({ invoices, onAddInvoice, settings }: InvoiceCenterProps) {
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  const handleGenerate = (invoice: Invoice) => {
    onAddInvoice(invoice);
    setSelectedInvoice(invoice); // Immediate preview
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 print:block">
        {/* Form Section - Hidden when printing */}
        <div className="print:hidden">
          <InvoiceGeneratorForm onGenerate={handleGenerate} defaultTaxRate={settings.globalTaxRate} currency={settings.currency} />
        </div>

        {/* Preview Section - Full width when printing */}
        <InvoiceDocument invoice={selectedInvoice} settings={settings} />
      </div>

      {/* History Table - Hidden when printing */}
      <div className="glass-panel rounded-[2.5rem] border-white/10 overflow-hidden shadow-2xl relative print:hidden">
        <div className="p-8 border-b border-white/5">
          <h3 className="text-xl font-bold text-white tracking-tight">Riwayat Faktur Terbit</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.01]">
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Client Name</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Description</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Date</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Grand Total</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {invoices.map((inv) => (
                <tr key={inv.id} className="group hover:bg-white/[0.03] transition-all duration-300">
                  <td className="px-8 py-6">
                    <span className="font-black text-white tracking-tight">{inv.clientName}</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-sm text-slate-400 font-bold line-clamp-1">{inv.description}</span>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className="text-xs text-slate-500 font-bold tracking-widest">{new Date(inv.date).toLocaleDateString('id-ID')}</span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <span className="text-base font-black text-brand-emerald tracking-tight">{formatCurrency(inv.grandTotal, settings.currency)}</span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button 
                      onClick={() => setSelectedInvoice(inv)}
                      className="text-[10px] font-black text-brand-cyan hover:text-white uppercase tracking-widest transition-colors"
                    >
                      View Preview
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {invoices.length === 0 && (
          <div className="p-20 text-center">
            <p className="text-slate-500 font-black text-xs uppercase tracking-widest">Belum ada invoice yang diterbitkan.</p>
          </div>
        )}
      </div>
    </div>
  );
}
