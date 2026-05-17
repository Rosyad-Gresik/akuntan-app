'use client';

import React, { useState } from 'react';
import { Settings } from '@/hooks/useLedger';

interface SettingsPanelProps {
  settings: Settings;
  onUpdateSettings: (settings: Settings) => void;
}

export default function SettingsPanel({ settings, onUpdateSettings }: SettingsPanelProps) {
  const [formData, setFormData] = useState<Settings>(settings);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simulate slight delay for "premium" feel
    setTimeout(() => {
      onUpdateSettings(formData);
      setIsSaving(false);
      alert('Konfigurasi berhasil disimpan!');
    }, 600);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-1">
        <h3 className="text-2xl font-black text-white tracking-tight">Pengaturan Platform</h3>
        <p className="text-slate-400 text-sm font-medium">Kelola identitas bisnis dan konfigurasi finansial global Anda.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Business Profile Section */}
        <div className="glass-panel p-8 rounded-[2.5rem] border-white/10 shadow-2xl space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-brand-purple/20 flex items-center justify-center text-brand-purple">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h4 className="text-sm font-black text-white uppercase tracking-[0.2em]">Profil Bisnis</h4>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Nama Perusahaan / User</label>
              <input 
                type="text"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="glass-input w-full font-bold"
                placeholder="Nama Bisnis Anda"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Email Finansial</label>
              <input 
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="glass-input w-full font-bold"
                placeholder="finance@company.com"
              />
            </div>
          </div>
        </div>

        {/* Financial Configuration Section */}
        <div className="glass-panel p-8 rounded-[2.5rem] border-white/10 shadow-2xl space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-brand-blue/20 flex items-center justify-center text-brand-blue">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="text-sm font-black text-white uppercase tracking-[0.2em]">Konfigurasi Global</h4>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Mata Uang (Currency)</label>
              <div className="flex gap-3">
                {(['IDR', 'USD'] as const).map((curr) => (
                  <button
                    key={curr}
                    type="button"
                    onClick={() => setFormData({ ...formData, currency: curr })}
                    className={`
                      flex-1 py-4 rounded-2xl glass-panel border-white/5 transition-all duration-300 flex items-center justify-center gap-3
                      ${formData.currency === curr ? 'bg-white/10 text-white border-white/20 shadow-inner' : 'text-slate-500 hover:text-slate-300'}
                    `}
                  >
                    <span className="font-black text-sm">{curr === 'IDR' ? 'Rp (IDR)' : '$ (USD)'}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Default PPN / Tax (%)</label>
              <div className="relative">
                <input 
                  type="number"
                  value={formData.globalTaxRate}
                  onChange={(e) => setFormData({ ...formData, globalTaxRate: parseFloat(e.target.value) || 0 })}
                  className="glass-input w-full font-black pr-12"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">%</span>
              </div>
              <p className="text-[9px] text-slate-500 font-medium px-1">Nilai ini akan otomatis diterapkan pada setiap invoice baru.</p>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="lg:col-span-2 flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className={`
              px-12 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] transition-all duration-500 relative group
              ${isSaving ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-white text-brand-purple hover:shadow-[0_0_40px_rgba(99,102,241,0.4)] hover:scale-105'}
            `}
          >
            <span className="relative z-10">{isSaving ? 'Menyimpan...' : 'Simpan Konfigurasi'}</span>
            {!isSaving && (
              <div className="absolute inset-0 rounded-[2rem] bg-linear-to-r from-brand-purple/20 to-brand-blue/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            )}
          </button>
        </div>
      </form>

      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-purple/5 rounded-full blur-[150px] pointer-events-none" />
    </div>
  );
}
