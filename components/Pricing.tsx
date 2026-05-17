import React from 'react';

const tiers = [
  {
    name: "Starter",
    price: "499k",
    description: "Cocok untuk UMKM dan bisnis rintisan.",
    features: [
      "Pelacakan Pengeluaran Dasar",
      "50 Faktur per Bulan",
      "Laporan Laba Rugi",
      "1 User Akses"
    ],
    buttonText: "Mulai Sekarang",
    highlighted: false
  },
  {
    name: "Pro",
    price: "1.2jt",
    description: "Solusi lengkap untuk bisnis yang berkembang.",
    features: [
      "Semua fitur Starter",
      "Faktur Tanpa Batas",
      "Analisis AI & Prediksi Kas",
      "Multi-mata Uang & Pajak",
      "5 User Akses"
    ],
    buttonText: "Uji Coba Gratis",
    highlighted: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Kustomisasi penuh untuk korporasi besar.",
    features: [
      "Semua fitur Pro",
      "Integrasi API Kustom",
      "Account Manager Khusus",
      "SLA 99.9% Uptime",
      "User Tanpa Batas"
    ],
    buttonText: "Hubungi Kami",
    highlighted: false
  }
];

export default function Pricing() {
  return (
    <section className="py-20 lg:py-32">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
          Pilih Paket yang <span className="text-gradient">Tepat untuk Bisnis Anda</span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Mulai dengan gratis dan tingkatkan seiring pertumbuhan bisnis Anda. Tidak ada biaya tersembunyi.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {tiers.map((tier, index) => (
          <div 
            key={index}
            className={`
              glass-panel relative flex flex-col p-8 rounded-[2.5rem] transition-all duration-500
              ${tier.highlighted ? 'scale-105 bg-white/10 border-brand-purple/50 shadow-2xl shadow-brand-purple/20 z-10' : 'border-white/10 hover:bg-white/5'}
            `}
          >
            {tier.highlighted && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-brand-purple text-white text-xs font-bold uppercase tracking-widest shadow-lg">
                Paling Populer
              </div>
            )}

            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl lg:text-5xl font-black text-white">{tier.price}</span>
                {tier.price !== 'Custom' && <span className="text-slate-500 font-medium">/bulan</span>}
              </div>
              <p className="text-slate-400 text-sm mt-4">{tier.description}</p>
            </div>

            <ul className="flex-1 space-y-4 mb-8">
              {tier.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 rounded-full glass-panel flex items-center justify-center border-brand-cyan/30 text-brand-cyan">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-slate-300 text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <button className={`
              w-full py-4 rounded-2xl font-bold transition-all transform hover:scale-[1.02]
              ${tier.highlighted 
                ? 'bg-linear-to-r from-brand-purple to-brand-blue text-white shadow-lg shadow-brand-purple/25' 
                : 'glass-panel border-white/20 text-white hover:bg-white/10'}
            `}>
              {tier.buttonText}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
