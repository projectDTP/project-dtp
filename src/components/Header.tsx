/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldAlert, Activity, CheckCircle2, TrendingDown } from 'lucide-react';
import { DISTRICTS_LIST } from '../data';

export default function Header() {
  // Aggregate stats across the whole republic
  const stats2024 = DISTRICTS_LIST.reduce(
    (acc, d) => ({
      accidents: acc.accidents + d.accidents2024,
      killed: acc.killed + d.killed2024,
      injured: acc.injured + d.injured2024,
    }),
    { accidents: 0, killed: 0, injured: 0 }
  );

  const stats2025 = DISTRICTS_LIST.reduce(
    (acc, d) => ({
      accidents: acc.accidents + d.accidents2025,
      killed: acc.killed + d.killed2025,
      injured: acc.injured + d.injured2025,
    }),
    { accidents: 0, killed: 0, injured: 0 }
  );

  const accChange = ((stats2025.accidents - stats2024.accidents) / stats2024.accidents) * 100;
  const killedChange = ((stats2025.killed - stats2024.killed) / stats2024.killed) * 100;

  return (
    <header className="bg-white text-slate-900 border border-slate-205 rounded-[2rem] shadow-sm p-6 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Main Titles */}
          <div className="flex items-start gap-4">
            <div className="p-3.5 bg-red-600 rounded-2xl shadow-lg shadow-red-200 text-white flex-shrink-0 animate-pulse mt-1">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-red-50 text-red-650 border border-red-100">
                  Мониторинг 2024-2025
                </span>
                <span className="text-xs text-slate-400 font-mono font-bold">РМЭ v1.2</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight mt-1 text-slate-900 uppercase">
                Безопасность Дорог
              </h1>
              <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-2xl font-medium leading-relaxed">
                Общественная платформа мониторинга ДТП, анализа аварийных участков (карта концентрации) и профилактики ПДД в Республике Марий Эл.
              </p>
            </div>
          </div>

          {/* Quick Stats Panel */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 bg-slate-50 p-5 rounded-2xl border border-slate-200/60">
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                Всего ДТП (2025)
              </div>
              <div className="text-lg sm:text-2xl font-black font-mono text-slate-900 mt-1 flex items-baseline gap-1.5">
                {stats2025.accidents}
                <span className="text-xs font-bold text-emerald-600 flex items-center">
                  <TrendingDown className="w-3.5 h-3.5 inline" /> {Math.abs(accChange).toFixed(1)}%
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono">в 2024: {stats2024.accidents}</p>
            </div>

            <div className="border-l border-slate-200 pl-4 sm:pl-6">
              <div className="text-[10px] uppercase font-bold text-slate-400">Погибло (2025)</div>
              <div className="text-lg sm:text-2xl font-black font-mono text-red-650 mt-1 flex items-baseline gap-1.5">
                {stats2025.killed}
                <span className="text-xs font-bold text-emerald-600 flex items-center">
                  <TrendingDown className="w-3.5 h-3.5 inline" /> {Math.abs(killedChange).toFixed(1)}%
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono">в 2024: {stats2024.killed}</p>
            </div>

            <div className="border-l border-slate-200 pl-4 sm:pl-6">
              <div className="text-[10px] uppercase font-bold text-slate-400">Ранены (2025)</div>
              <div className="text-lg sm:text-2xl font-black font-mono text-cyan-600 mt-1">
                {stats2025.injured}
              </div>
              <p className="text-[10px] text-slate-400 font-mono">в 2024: {stats2024.injured}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
