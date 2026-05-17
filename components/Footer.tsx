import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 lg:mt-32">
      {/* Top Border Glass Container */}
      <div className="glass-panel border-t border-b-0 border-x-0 border-white/10 rounded-t-[3rem] pt-16 pb-8 px-8 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand-purple flex items-center justify-center font-bold text-white">A</div>
              <span className="font-bold text-xl text-white">Akuntan.</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Platform akuntansi bertenaga AI tercanggih untuk UMKM dan bisnis modern di Indonesia. Sederhanakan keuangan Anda hari ini.
            </p>
            <div className="flex gap-4">
              {[1, 2, 3].map((i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center border-white/10 hover:border-brand-cyan/50 hover:text-brand-cyan transition-all text-slate-400">
                  <div className="w-5 h-5 bg-current opacity-20 rounded-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-6">
            <h4 className="text-white font-bold tracking-tight">Produk</h4>
            <ul className="space-y-3">
              {['Fitur', 'Integrasi', 'Harga', 'Demo'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-400 hover:text-brand-cyan transition-colors text-sm">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resource Links */}
          <div className="space-y-6">
            <h4 className="text-white font-bold tracking-tight">Sumber Daya</h4>
            <ul className="space-y-3">
              {['Blog', 'Pusat Bantuan', 'Dokumentasi', 'Komunitas'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-400 hover:text-brand-purple transition-colors text-sm">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-6">
            <h4 className="text-white font-bold tracking-tight">Legal</h4>
            <ul className="space-y-3">
              {['Kebijakan Privasi', 'Syarat & Ketentuan', 'Keamanan', 'Kontak'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs">
            © {currentYear} Akuntan App. Seluruh hak cipta dilindungi undang-undang.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-white text-xs transition-colors">English</a>
            <a href="#" className="text-slate-500 hover:text-white text-xs transition-colors">Bahasa Indonesia</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
