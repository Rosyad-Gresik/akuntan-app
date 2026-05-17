'use client';

import React, { useState } from 'react';

const transactions = [
  { id: 1, name: "Amazon Web Services", category: "SaaS Subscription", date: "12 May 2024", amount: -1250000, type: "expense" },
  { id: 2, name: "Client Payment - Project X", category: "Invoicing", date: "11 May 2024", amount: 45000000, type: "income" },
  { id: 3, name: "Office Rent - May", category: "Fixed Cost", date: "10 May 2024", amount: -15000000, type: "expense" },
  { id: 4, name: "Starbucks Coffee", category: "Food & Beverage", date: "10 May 2024", amount: -85000, type: "expense" },
  { id: 5, name: "Google Workspace", category: "SaaS Subscription", date: "09 May 2024", amount: -450000, type: "expense" },
];

export default function DashboardPreview() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <section className="py-20 lg:py-32 overflow-hidden">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
          Dasbor Keuangan <span className="text-gradient">All-in-One</span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Kelola seluruh ekosistem keuangan bisnis Anda dengan antarmuka yang intuitif dan modern.
        </p>
      </div>

      {/* Main Dashboard Container */}
      <div className="glass-panel rounded-[2.5rem] overflow-hidden border-white/10 shadow-2xl relative min-h-[600px] flex flex-col md:flex-row">
        
        {/* Sidebar */}
        <aside className={`
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:translate-x-0 transition-transform duration-300
          fixed md:relative z-50 md:z-auto
          w-64 h-full glass-panel border-r border-white/10 p-8 flex flex-col gap-8
        `}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-purple flex items-center justify-center font-bold text-white">A</div>
            <span className="font-bold text-xl text-white">Akuntan.</span>
          </div>

          <nav className="flex-1 space-y-2">
            {['Dashboard', 'Transactions', 'Invoices', 'Reports', 'Settings'].map((item, i) => (
              <a key={i} href="#" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${i === 0 ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                <div className="w-5 h-5 rounded bg-white/5" />
                {item}
              </a>
            ))}
          </nav>

          <div className="p-4 rounded-2xl bg-brand-purple/10 border border-brand-purple/20">
            <p className="text-xs text-brand-purple font-bold uppercase mb-1">Pro Plan</p>
            <p className="text-xs text-slate-400">Tingkatkan untuk fitur AI tanpa batas.</p>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-6 md:p-10 space-y-8 overflow-y-auto">
          {/* Top Bar */}
          <div className="flex justify-between items-center">
            <div className="md:hidden">
              <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 glass-panel rounded-lg text-white">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              </button>
            </div>
            <div className="hidden md:block">
              <h3 className="text-2xl font-bold text-white">Selamat Datang, Budi!</h3>
              <p className="text-slate-400">Inilah ringkasan keuangan Anda bulan ini.</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="w-10 h-10 rounded-full glass-panel border-white/20 flex items-center justify-center text-white relative">
                <div className="absolute top-2 right-2 w-2 h-2 bg-brand-purple rounded-full" />
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10" />
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "Total Saldo", value: "Rp 128.450.000", change: "+12.5%", color: "brand-purple" },
              { label: "Total Pemasukan", value: "Rp 85.200.000", change: "+8.2%", color: "brand-emerald" },
              { label: "Total Pengeluaran", value: "Rp 24.350.000", change: "-2.4%", color: "brand-purple" }
            ].map((stat, i) => (
              <div key={i} className="glass-panel p-6 rounded-3xl border-white/10">
                <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                <div className="flex items-end justify-between mt-2">
                  <h4 className="text-xl lg:text-2xl font-bold text-white tracking-tight">{stat.value}</h4>
                  <span className={`text-xs font-bold ${stat.change.startsWith('+') ? 'text-brand-emerald' : 'text-rose-400'}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Charts & Transactions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Chart Area */}
            <div className="lg:col-span-2 glass-panel p-8 rounded-3xl border-white/10">
              <div className="flex justify-between items-center mb-8">
                <h4 className="text-lg font-bold text-white">Arus Kas Bulanan</h4>
                <div className="flex gap-2">
                  {['1M', '3M', '6M'].map(t => (
                    <button key={t} className={`px-3 py-1 rounded-lg text-xs font-bold ${t === '1M' ? 'bg-brand-purple text-white' : 'glass-panel text-slate-400'}`}>{t}</button>
                  ))}
                </div>
              </div>
              <div className="h-64 flex items-end gap-3">
                {[30, 45, 60, 40, 75, 50, 90, 65, 80, 55, 70, 85].map((h, i) => (
                  <div key={i} className="flex-1 group relative">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-white text-slate-900 text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      {h}%
                    </div>
                    <div className="w-full bg-white/5 rounded-t-lg overflow-hidden h-64 flex items-end">
                      <div 
                        className="w-full bg-linear-to-t from-brand-purple/20 to-brand-purple transition-all duration-500" 
                        style={{ height: `${h}%` }} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="glass-panel p-8 rounded-3xl border-white/10">
              <h4 className="text-lg font-bold text-white mb-6">Transaksi Terakhir</h4>
              <div className="space-y-6">
                {transactions.slice(0, 4).map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 ${tx.type === 'income' ? 'bg-brand-emerald/10 text-brand-emerald' : 'bg-brand-purple/10 text-brand-purple'}`}>
                        <div className="w-5 h-5 rounded-sm bg-current opacity-20" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white group-hover:text-brand-cyan transition-colors">{tx.name}</p>
                        <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">{tx.category}</p>
                      </div>
                    </div>
                    <p className={`text-sm font-bold ${tx.type === 'income' ? 'text-brand-emerald' : 'text-white'}`}>
                      {tx.type === 'income' ? '+' : '-'}{Math.abs(tx.amount).toLocaleString('id-ID')}
                    </p>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-3 rounded-2xl glass-panel text-slate-400 text-sm font-bold hover:text-white transition-colors">
                Lihat Semua
              </button>
            </div>
          </div>
        </main>
      </div>
    </section>
  );
}
