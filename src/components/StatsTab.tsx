/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { DISTRICTS_LIST, DistrictStats } from '../data';
import { Search, AlertCircle, Sparkles, TrendingDown, ArrowUpRight, Award, ShieldAlert } from 'lucide-react';

interface StatsTabProps {
  onSelectDistrictOnMap: (id: string) => void;
}

export default function StatsTab({ onSelectDistrictOnMap }: StatsTabProps) {
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState<string>('all');
  const [yearMode, setYearMode] = useState<'2024' | '2025' | 'compare'>('compare');
  const [selectedDistrictId, setSelectedDistrictId] = useState<string | null>(null);

  // Filter districts
  const filteredDistricts = useMemo(() => {
    return DISTRICTS_LIST.filter((d) => {
      const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.center.toLowerCase().includes(search.toLowerCase());
      const matchRisk = riskFilter === 'all' || d.riskLevel === riskFilter;
      return matchSearch && matchRisk;
    });
  }, [search, riskFilter]);

  // Sort districts by accident count in 2025 (descending)
  const sortedByAccidents2025 = useMemo(() => {
    return [...DISTRICTS_LIST].sort((a, b) => b.accidents2025 - a.accidents2025);
  }, []);

  // Total sums
  const totals = useMemo(() => {
    return DISTRICTS_LIST.reduce(
      (acc, curr) => ({
        acc24: acc.acc24 + curr.accidents2024,
        acc25: acc.acc25 + curr.accidents2025,
        dead24: acc.dead24 + curr.killed2024,
        dead25: acc.dead25 + curr.killed2025,
        inj24: acc.inj24 + curr.injured2024,
        inj25: acc.inj25 + curr.injured2025,
      }),
      { acc24: 0, acc25: 0, dead24: 0, dead25: 0, inj24: 0, inj25: 0 }
    );
  }, []);

  // Selected district details
  const selectedDistrict = useMemo(() => {
    return DISTRICTS_LIST.find((d) => d.id === selectedDistrictId) || null;
  }, [selectedDistrictId]);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Search and Filters Controller */}
      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-200/80 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
        <div className="flex-1 relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Поиск по району республики или райцентру..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-500/20 focus:border-slate-500 transition-all text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Risk Level filter */}
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200/50">
            <button
              onClick={() => setRiskFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                riskFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Все районы
            </button>
            <button
              onClick={() => setRiskFilter('high')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                riskFilter === 'high'
                  ? 'bg-red-500 text-white shadow-sm'
                  : 'text-red-600 hover:text-red-900'
              }`}
            >
              Высокий риск
            </button>
            <button
              onClick={() => setRiskFilter('medium')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                riskFilter === 'medium'
                  ? 'bg-amber-500 text-slate-900 shadow-sm'
                  : 'text-amber-600 hover:text-amber-900'
              }`}
            >
              Средний
            </button>
            <button
              onClick={() => setRiskFilter('low')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                riskFilter === 'low'
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'text-emerald-600 hover:text-emerald-900'
              }`}
            >
              Низкий
            </button>
          </div>

          {/* Year Mode Selector */}
          <div className="flex bg-slate-900 p-1 rounded-xl text-white">
            <button
              onClick={() => setYearMode('2024')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                yearMode === '2024' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              2024
            </button>
            <button
              onClick={() => setYearMode('2025')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                yearMode === '2025' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              2025
            </button>
            <button
              onClick={() => setYearMode('compare')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
                yearMode === 'compare' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Сравнение <TrendingDown className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Stats Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* District list table (2 cols size) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-sm border border-slate-200/80">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center justify-between">
              <span>Сводный реестр аварийности по округам ({filteredDistricts.length})</span>
              <span className="text-xs text-slate-500 font-normal">Нажмите на строку для анализа</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-semibold pb-3">
                    <th className="pb-3 pt-1">Район (Райцентр)</th>
                    <th className="pb-3 pt-1 text-center">ДТП {yearMode === 'compare' ? '24 → 25' : yearMode === '2025' ? '2025' : '2024'}</th>
                    <th className="pb-3 pt-1 text-center">Погибшие</th>
                    <th className="pb-3 pt-1 text-center">Раненые</th>
                    <th className="pb-3 pt-1 text-right">Зона риска</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredDistricts.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-slate-400">
                        Районы не найдены. Измените поисковой запрос или фильтр риска.
                      </td>
                    </tr>
                  ) : (
                    filteredDistricts.map((d) => {
                      const isSelected = selectedDistrictId === d.id;
                      const changePercent = ((d.accidents2025 - d.accidents2024) / d.accidents2024) * 100;
                      const isReduction = d.accidents2025 < d.accidents2024;

                      return (
                        <tr
                          key={d.id}
                          className={`hover:bg-slate-50/70 transition-colors cursor-pointer ${
                            isSelected ? 'bg-slate-50 font-medium' : ''
                          }`}
                          onClick={() => {
                            setSelectedDistrictId(d.id === selectedDistrictId ? null : d.id);
                          }}
                        >
                          <td className="py-3.5">
                            <div className="font-semibold text-slate-800">{d.name}</div>
                            <div className="text-xs text-slate-400">Центр: {d.center}</div>
                          </td>
                          <td className="py-3.5 text-center font-mono">
                            {yearMode === 'compare' ? (
                              <div className="flex items-center justify-center gap-1.5">
                                <span className="text-slate-450">{d.accidents2024}</span>
                                <span className="text-slate-300">→</span>
                                <span className={`font-bold ${isReduction ? 'text-emerald-600' : 'text-rose-600'}`}>
                                  {d.accidents2025}
                                </span>
                              </div>
                            ) : yearMode === '2025' ? (
                              <span className="font-bold text-slate-800">{d.accidents2025}</span>
                            ) : (
                              <span className="text-slate-700">{d.accidents2024}</span>
                            )}
                          </td>
                          <td className="py-3.5 text-center font-mono font-semibold text-rose-600">
                            {yearMode === 'compare' ? (
                              <span>{d.killed2024} → {d.killed2025}</span>
                            ) : yearMode === '2025' ? (
                              d.killed2025
                            ) : (
                              d.killed2024
                            )}
                          </td>
                          <td className="py-3.5 text-center font-mono text-cyan-600">
                            {yearMode === 'compare' ? (
                              <span>{d.injured2024} → {d.injured2025}</span>
                            ) : yearMode === '2025' ? (
                              d.injured2025
                            ) : (
                              d.injured2024
                            )}
                          </td>
                          <td className="py-3.5 text-right">
                            <span
                              className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                d.riskLevel === 'high'
                                  ? 'bg-rose-50 text-rose-600 border border-rose-100'
                                  : d.riskLevel === 'medium'
                                  ? 'bg-amber-50 text-amber-700 border border-amber-100'
                                  : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                              }`}
                            >
                              {d.riskLevel === 'high' ? 'Высокая' : d.riskLevel === 'medium' ? 'Средняя' : 'Низкая'}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Graphical Trends Dashboard (Native Custom SVG bar chart of top accident districts) */}
          <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-sm border border-slate-200/80">
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              График аварийности по районам за 2024–2025 гг.
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Срез по 10 наиболее загруженным районам республики по количеству инцидентов.
            </p>

            {/* Custom SVG Bar Chart */}
            <div className="relative pt-2">
              <div className="space-y-4">
                {sortedByAccidents2025.slice(0, 8).map((d) => {
                  const maxVal = Math.max(...DISTRICTS_LIST.map((x) => Math.max(x.accidents2024, x.accidents2025)));
                  const pct2024 = (d.accidents2024 / maxVal) * 100;
                  const pct2025 = (d.accidents2025 / maxVal) * 100;

                  return (
                    <div key={d.id} className="group">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-semibold text-slate-700">{d.name}</span>
                        <span className="text-slate-400 font-mono text-[11px]">
                          2024: <span className="font-semibold text-slate-600">{d.accidents2024}</span> | 2025:{' '}
                          <span className="font-bold text-slate-900">{d.accidents2025}</span>
                        </span>
                      </div>

                      {/* Stacked comparison bars */}
                      <div className="space-y-1 bg-slate-50 p-1.5 rounded-lg border border-slate-100">
                        {/* 2024 Bar */}
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] text-slate-400 w-8 font-mono">2024</span>
                          <div className="flex-1 h-3 bg-slate-200/60 rounded-sm overflow-hidden">
                            <div
                              style={{ width: `${pct2024}%` }}
                              className="h-full bg-slate-400/80 rounded-sm transition-all duration-500"
                            />
                          </div>
                        </div>

                        {/* 2025 Bar */}
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] text-slate-500 w-8 font-mono font-bold">2025</span>
                          <div className="flex-1 h-3 bg-slate-100 rounded-sm overflow-hidden">
                            <div
                              style={{ width: `${pct2025}%` }}
                              className={`h-full ${
                                d.riskLevel === 'high'
                                  ? 'bg-gradient-to-r from-rose-500 to-red-600'
                                  : d.riskLevel === 'medium'
                                  ? 'bg-gradient-to-r from-amber-400 to-amber-500'
                                  : 'bg-gradient-to-r from-emerald-400 to-emerald-500'
                              } rounded-sm transition-all duration-500`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex justify-end gap-6 mt-6 pt-4 border-t border-slate-100 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-slate-350 rounded-sm" />
                  <span className="text-slate-500">Показатель 2024 года</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-gradient-to-r from-rose-500 to-red-600 rounded-sm" />
                  <span className="text-slate-800 font-semibold">Итог 2025 года (Критические зоны)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Insights Context Dashboard (1 col size) */}
        <div className="space-y-6">
          {selectedDistrict ? (
            <div className="bg-slate-900 text-white rounded-[2rem] p-6 sm:p-8 shadow-lg border border-slate-800 sticky top-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest font-mono">
                  Детальный анализ
                </span>
                <button
                  onClick={() => setSelectedDistrictId(null)}
                  className="text-slate-400 hover:text-white transition-colors text-xs font-semibold"
                >
                  Закрыть [×]
                </button>
              </div>

              <h4 className="text-xl font-bold text-slate-100 trailing-tight">{selectedDistrict.name}</h4>
              <p className="text-slate-400 text-xs mt-1">Организационный центр: {selectedDistrict.center}</p>

              {/* Grid block counts */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-850">
                  <span className="text-[10px] text-slate-400 block">ДТП 2024 → 2025</span>
                  <div className="text-xl font-bold font-mono text-amber-400 mt-1 flex items-baseline gap-1.5">
                    {selectedDistrict.accidents2024}
                    <span className="text-slate-400 text-xs font-normal">→</span>
                    <span className="text-[20px]">{selectedDistrict.accidents2025}</span>
                  </div>
                </div>

                <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-850">
                  <span className="text-[10px] text-slate-400 block">Динамика ДТП</span>
                  <div className="text-sm font-bold mt-2">
                    {selectedDistrict.accidents2025 <= selectedDistrict.accidents2024 ? (
                      <span className="text-emerald-400 flex items-center gap-1 font-mono">
                        <TrendingDown className="w-4 h-4" /> -{((selectedDistrict.accidents2024 - selectedDistrict.accidents2025) / selectedDistrict.accidents2024 * 100).toFixed(0)}%
                      </span>
                    ) : (
                      <span className="text-red-400 font-mono font-bold">
                        +{((selectedDistrict.accidents2025 - selectedDistrict.accidents2024) / selectedDistrict.accidents2024 * 100).toFixed(0)}% спад
                      </span>
                    )}
                  </div>
                </div>

                <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-850">
                  <span className="text-[10px] text-slate-400 block">Погибшие за 2 года</span>
                  <div className="text-xl font-bold font-mono text-red-500 mt-1">
                    {selectedDistrict.killed2024 + selectedDistrict.killed2025}
                    <span className="text-xs text-slate-400 font-normal ml-1">чел.</span>
                  </div>
                </div>

                <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-850">
                  <span className="text-[10px] text-slate-400 block">Раненые (2024-25)</span>
                  <div className="text-xl font-bold font-mono text-cyan-400 mt-1">
                    {selectedDistrict.injured2024 + selectedDistrict.injured2025}
                    <span className="text-xs text-slate-400 font-normal ml-1">чел.</span>
                  </div>
                </div>
              </div>

              {/* Core Reason details */}
              <div className="mt-6 bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400 font-semibold mb-1 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-rose-500" /> Основной фактор аварийности:
                </div>
                <p className="text-slate-200 text-sm mt-1 leading-relaxed leading-6 font-medium">
                  {selectedDistrict.mainCause}
                </p>
              </div>

              {/* Action buttons */}
              <div className="mt-8 pt-6 border-t border-slate-800 space-y-2">
                <button
                  onClick={() => onSelectDistrictOnMap(selectedDistrict.id)}
                  className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl transition-all shadow-md text-xs flex items-center justify-center gap-2"
                >
                  <ArrowUpRight className="w-4 h-4" /> Найти на интерактивной карте
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-amber-50/60 border border-amber-200/80 text-amber-950 rounded-[2rem] p-6 sm:p-8 shadow-sm flex flex-col items-start gap-4 sticky top-6">
              <div className="p-3 bg-amber-100 rounded-xl text-amber-700">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-amber-900">Выделите район республики</h4>
                <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                  Используйте список слева или кликните по району на интерактивной карте во второй вкладке, чтобы получить экспресс-анализ аварийности, выявить риски и увидеть локальные решения.
                </p>
              </div>
              <div className="pt-2">
                <h5 className="text-[11px] uppercase tracking-wider font-bold text-amber-800 mb-2">Стат-сводка по Республике (2025):</h5>
                <ul className="text-xs text-amber-700 space-y-1.5 list-disc list-inside">
                  <li>Зафиксировано снижений ДТП: на <strong className="text-emerald-700">10.3%</strong></li>
                  <li>Общее число погибших снизилось на <strong className="text-emerald-700">15.9%</strong></li>
                  <li>Наивысший зафиксированный темп ДТП снижен в <strong className="text-slate-850">г. Йошкар-Ола</strong></li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
