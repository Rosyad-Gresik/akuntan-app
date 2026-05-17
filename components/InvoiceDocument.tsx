'use client';

import React from 'react';
import { Invoice, formatCurrency, Settings } from '@/hooks/useLedger';

interface InvoiceDocumentProps {
  invoice: Invoice | null;
  settings: Settings;
}

export default function InvoiceDocument({ invoice, settings }: InvoiceDocumentProps) {
  if (!invoice) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-10 print:hidden">
        <div className="w-20 h-20 rounded-full bg-slate-800/50 border border-white/5 flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
        </div>
        <h4 className="text-white font-black uppercase tracking-widest text-sm">Belum Ada Preview</h4>
        <p className="text-slate-500 text-xs mt-2 max-w-[240px]">Lengkapi data di form sebelah untuk melihat preview invoice secara real-time.</p>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="relative group">
      {/* UI Wrapper - Visible only in app */}
      <div className="glass-panel p-10 rounded-[2.5rem] border-white/10 shadow-2xl relative overflow-hidden print:p-0 print:border-0 print:shadow-none print:bg-white print:text-black">
        
        {/* Printable Document Area */}
        <div className="relative z-10 print:bg-white print:p-12 print:text-black">
          
          {/* Official Header */}
          <div className="flex justify-between items-start mb-16">
            <div>
              <h1 className="text-4xl font-black tracking-tighter text-white mb-2 print:text-black">INVOICE</h1>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest print:text-slate-500">Ref No:</span>
                <span className="text-sm font-bold text-brand-cyan print:text-black">#{invoice.id.toString().slice(-8)}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-brand-purple to-brand-blue flex items-center justify-center font-bold text-white text-3xl mb-4 ml-auto shadow-xl print:hidden">{settings.companyName.charAt(0)}</div>
              <p className="text-white font-black text-xl print:text-black">{settings.companyName}</p>
              <p className="text-slate-400 text-xs font-medium print:text-slate-500">Jl. Teknologi No. 42, Jakarta</p>
            </div>
          </div>

          {/* Profile Matrix */}
          <div className="grid grid-cols-2 gap-12 mb-16">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 print:bg-slate-50 print:border-slate-200">
              <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Client Profile</h5>
              <p className="text-xl font-black text-white mb-1 print:text-black">{invoice.clientName}</p>
              <p className="text-sm text-slate-400 font-medium print:text-slate-500">Verified Corporate Client</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 print:bg-slate-50 print:border-slate-200 text-right">
              <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Invoice Details</h5>
              <div className="space-y-1">
                <p className="text-sm text-slate-400 font-bold print:text-slate-600">Issue Date: <span className="text-white print:text-black">{new Date(invoice.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span></p>
                <p className="text-sm text-slate-400 font-bold print:text-slate-600">Due Date: <span className="text-white print:text-black">{new Date(new Date(invoice.date).getTime() + 14 * 86400000).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span></p>
              </div>
            </div>
          </div>

          {/* Items Breakdown Table */}
          <div className="mb-16">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 print:border-slate-200">
                  <th className="py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Description</th>
                  <th className="py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Qty</th>
                  <th className="py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Unit Price</th>
                  <th className="py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 print:divide-slate-100">
                <tr>
                  <td className="py-6 pr-8">
                    <p className="text-white font-bold mb-1 print:text-black">{invoice.description}</p>
                    <p className="text-xs text-slate-500 font-medium">Standard Service Agreement</p>
                  </td>
                  <td className="py-6 text-center text-white font-bold print:text-black">{invoice.qty}</td>
                  <td className="py-6 text-right text-white font-bold print:text-black">{formatCurrency(invoice.price, settings.currency)}</td>
                  <td className="py-6 text-right text-white font-black print:text-black">{formatCurrency(invoice.subtotal, settings.currency)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Summary Column */}
          <div className="flex justify-end mb-16">
            <div className="w-full max-w-xs space-y-4">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-slate-500 uppercase tracking-widest text-[10px]">Subtotal</span>
                <span className="text-white print:text-black">{formatCurrency(invoice.subtotal, settings.currency)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold">
                <span className="text-slate-500 uppercase tracking-widest text-[10px]">PPN ({invoice.taxRate}%)</span>
                <span className="text-rose-400 print:text-slate-700">{formatCurrency(invoice.taxAmount, settings.currency)}</span>
              </div>
              <div className="pt-6 border-t border-white/10 print:border-slate-300 flex justify-between items-center">
                <span className="text-[12px] font-black text-white uppercase tracking-[0.2em] print:text-black">Grand Total</span>
                <span className="text-2xl font-black text-brand-cyan print:text-black">{formatCurrency(invoice.grandTotal, settings.currency)}</span>
              </div>
            </div>
          </div>

          {/* Footer Notes */}
          <div className="pt-12 border-t border-white/5 print:border-slate-100">
            <h6 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Notes / Payment Instructions</h6>
            <p className="text-xs text-slate-400 font-medium leading-relaxed max-w-md print:text-slate-500">
              Silahkan melakukan pembayaran via Transfer Bank ke rekening yang tertera atau hubungi {settings.email} untuk info lebih lanjut.
              Harap sertakan nomor referensi #{invoice.id.toString().slice(-8)} pada berita acara transfer.
            </p>
          </div>
        </div>

        {/* Action Button Area - Hidden when printing */}
        <div className="mt-12 flex gap-4 print:hidden">
          <button 
            onClick={handlePrint}
            className="flex-1 py-4 rounded-2xl bg-white text-brand-purple font-black text-xs uppercase tracking-[0.2em] hover:bg-brand-cyan hover:text-white transition-all shadow-xl shadow-brand-purple/10 flex items-center justify-center gap-3"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print Invoice
          </button>
          <button className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all">
            Simpan PDF
          </button>
        </div>

        {/* Decorative elements - Hidden when printing */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none print:hidden" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none print:hidden" />
      </div>
    </div>
  );
}
