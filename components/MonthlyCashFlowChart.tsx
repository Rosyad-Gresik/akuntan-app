'use client';

import React from 'react';
import { Transaction, formatIDR } from '@/hooks/useLedger';

interface MonthlyCashFlowChartProps {
  transactions: Transaction[];
}

export default function MonthlyCashFlowChart({ transactions }: MonthlyCashFlowChartProps) {
  // Mock data for the chart to show monthly trends (In a real app, this would be computed from transactions)
  const chartData = [
    { month: 'Jan', value: 65, color: 'brand-purple' },
    { month: 'Feb', value: 45, color: 'brand-blue' },
    { month: 'Mar', value: 85, color: 'brand-cyan' },
    { month: 'Apr', value: 35, color: 'brand-purple' },
    { month: 'May', value: 75, color: 'brand-blue' },
    { month: 'Jun', value: 95, color: 'brand-cyan' },
    { month: 'Jul', value: 60, color: 'brand-purple' },
    { month: 'Aug', value: 80, color: 'brand-blue' },
    { month: 'Sep', value: 50, color: 'brand-cyan' },
    { month: 'Oct', value: 70, color: 'brand-purple' },
    { month: 'Nov', value: 90, color: 'brand-blue' },
    { month: 'Dec', value: 100, color: 'brand-cyan' },
  ];

  return (
    <div className="glass-panel p-8 rounded-[2.5rem] border-white/10 shadow-2xl relative overflow-hidden group">
      <div className="relative z-10">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight">Analisis Arus Kas Tahunan</h3>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Estimasi Pertumbuhan Bisnis</p>
          </div>
          <div className="flex gap-2">
            {['1Y', '6M', '3M'].map((t) => (
              <button 
                key={t} 
                className={`px-4 py-2 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all border ${t === '1Y' ? 'bg-white/10 border-white/20 text-white' : 'border-white/5 text-slate-500 hover:text-white hover:bg-white/5'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="h-64 flex items-end justify-between gap-3 px-2">
          {chartData.map((data, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-4 group/bar">
              <div className="relative w-full">
                {/* Tooltip */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white text-slate-900 px-3 py-1 rounded-lg text-[10px] font-black opacity-0 group-hover/bar:opacity-100 transition-all duration-300 pointer-events-none shadow-xl transform translate-y-2 group-hover/bar:translate-y-0">
                  {data.value}%
                </div>
                
                {/* Bar */}
                <div className="w-full bg-white/[0.02] rounded-t-xl overflow-hidden h-64 flex items-end border border-white/5 group-hover/bar:border-white/10 transition-colors">
                  <div 
                    className={`
                      w-full transition-all duration-1000 ease-out delay-[${i * 50}ms]
                      ${data.color === 'brand-purple' ? 'bg-linear-to-t from-brand-purple/20 to-brand-purple' : 
                        data.color === 'brand-blue' ? 'bg-linear-to-t from-brand-blue/20 to-brand-blue' : 
                        'bg-linear-to-t from-brand-cyan/20 to-brand-cyan'}
                    `}
                    style={{ height: `${data.value}%` }}
                  />
                </div>
              </div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover/bar:text-white transition-colors">
                {data.month}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Background Decor */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-brand-purple/10 transition-colors duration-700" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-brand-cyan/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-brand-cyan/10 transition-colors duration-700" />
    </div>
  );
}
