import React from 'react';

const features = [
  {
    title: "Pelacakan Pengeluaran Real-time",
    description: "Pantau setiap transaksi bisnis Anda secara instan dengan kategori otomatis berbasis AI.",
    icon: (
      <svg className="w-8 h-8 text-brand-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    metric: "100% Instan"
  },
  {
    title: "Faktur Otomatis",
    description: "Buat dan kirim faktur profesional ke klien dalam hitungan detik. Pengingat otomatis untuk pembayaran tepat waktu.",
    icon: (
      <svg className="w-8 h-8 text-brand-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    metric: "0.5s Proses"
  },
  {
    title: "Laporan Pajak & Multi-mata Uang",
    description: "Konversi mata uang otomatis dan penyiapan laporan PPN/PPh yang akurat sesuai regulasi terkini.",
    icon: (
      <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2 2 2 0 012 2v.1a3 3 0 003 3h.5m-9-13a9 9 0 11-9 9 9 9 0 019-9z" />
      </svg>
    ),
    metric: "25+ Mata Uang"
  },
  {
    title: "Analisis Keuangan Berbasis AI",
    description: "Dapatkan wawasan mendalam tentang kesehatan keuangan Anda dan prediksi arus kas di masa depan.",
    icon: (
      <svg className="w-8 h-8 text-brand-emerald" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    metric: "AI Insights"
  }
];

export default function Features() {
  return (
    <section className="py-20 lg:py-32">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
          Fitur Canggih untuk <span className="text-gradient">Efisiensi Maksimal</span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Semua alat yang Anda butuhkan untuk mengelola keuangan bisnis dalam satu platform terintegrasi.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <div 
            key={index}
            className="glass-panel group p-8 rounded-3xl transition-all duration-500 hover:scale-[1.02] hover:bg-white/10 hover:shadow-2xl hover:shadow-brand-purple/5 border-white/10 relative overflow-hidden"
          >
            {/* Hover Glow Effect */}
            <div className="absolute -inset-1 bg-linear-to-r from-brand-cyan/20 to-brand-purple/20 blur opacity-0 group-hover:opacity-100 transition duration-500" />
            
            <div className="relative z-10 space-y-6">
              <div className="w-14 h-14 rounded-2xl glass-panel flex items-center justify-center border-white/20">
                {feature.icon}
              </div>
              
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-white leading-tight">
                  {feature.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  {feature.metric}
                </span>
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 group-hover:bg-brand-purple/20 transition-colors">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
