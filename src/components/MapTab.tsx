/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DISTRICTS_LIST, HOTSPOTS_LIST, DistrictStats, Hotspot } from '../data';
import { MapPin, Info, ArrowUpRight, CheckCircle2, AlertTriangle, HelpCircle, HeartPulse } from 'lucide-react';

interface MapTabProps {
  initialSelectedDistrictId: string | null;
}

export default function MapTab({ initialSelectedDistrictId }: MapTabProps) {
  const [selectedDistrictId, setSelectedDistrictId] = useState<string | null>(initialSelectedDistrictId);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(null);
  const [showHotspots, setShowHotspots] = useState<boolean>(true);

  // Get current selected district
  const selectedDistrict = DISTRICTS_LIST.find((d) => d.id === selectedDistrictId) || null;

  // Get current selected hotspot
  const selectedHotspot = HOTSPOTS_LIST.find((h) => h.id === selectedHotspotId) || null;

  // Color mapper for risk level
  const getRiskColors = (risk: 'high' | 'medium' | 'low') => {
    switch (risk) {
      case 'high':
        return {
          bg: 'rgba(239, 68, 68, 0.1)',
          border: 'border-red-200',
          ring: 'ring-red-400',
          text: 'text-red-700',
          pillBg: 'bg-red-500/10 text-red-700 hover:bg-red-500/20',
        };
      case 'medium':
        return {
          bg: 'rgba(245, 158, 11, 0.1)',
          border: 'border-amber-200',
          ring: 'ring-amber-400',
          text: 'text-amber-700',
          pillBg: 'bg-amber-400/10 text-amber-700 hover:bg-amber-400/20',
        };
      case 'low':
        return {
          bg: 'rgba(16, 185, 129, 0.1)',
          border: 'border-emerald-200',
          ring: 'ring-emerald-400',
          text: 'text-emerald-700',
          pillBg: 'bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20',
        };
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Informative Intro with Typo Note */}
      <div className="bg-slate-900 text-white rounded-[2rem] p-6 sm:p-8 shadow-sm border border-slate-850">
        <h3 className="text-lg font-bold flex items-center gap-2">
          🗺️ Интерактивная Карта Концентрации ДТП
        </h3>
        <p className="text-sm text-slate-300 mt-2 leading-relaxed">
          Этот раздел наглядно демонстрирует места скопления аварий во всех районах Республики Марий Эл за 2024-2025 гг. В дорожной ПДД-терминологии места повышенного риска называют <strong>«местами концентрации ДТП»</strong> (также в шутку этот раздел часто называют <strong>«контрацепцией ДТП»</strong> — как средство жесткого предохранения от происшествий благодаря знанию зон риска!).
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-red-500 inline-block pointer-events-none" />
            Высокая плотность
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-amber-500 inline-block pointer-events-none" />
            Средняя плотность
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 inline-block pointer-events-none" />
            Безопасная зона
          </div>
          <div className="flex items-center gap-1.5 ml-auto">
            <button
              onClick={() => setShowHotspots(!showHotspots)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                showHotspots ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 border border-slate-700'
              }`}
            >
              {showHotspots ? 'Показаны маркеры ДТП (Черные точки) ●' : 'Показать маркеры ДТП'}
            </button>
          </div>
        </div>
      </div>

      {/* Map + Detail Container */}
      <div className="grid grid-cols-1 lg:grid-cols-21 gap-8 items-start">
        {/* SVG Interactive Map (Span 12) */}
        <div className="lg:col-span-12 bg-white rounded-[2rem] p-6 sm:p-8 shadow-sm border border-slate-200/80 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-4 border-b border-slate-50 pb-3">
            <h4 className="font-bold text-slate-800 text-sm">Векторная модель Республики Марий Эл:</h4>
            <span className="text-[10px] text-slate-400 font-mono">Масштаб 1 : 450 000</span>
          </div>

          {/* Map canvas */}
          <div className="relative w-full aspect-[2/1] bg-slate-50 rounded-xl overflow-hidden shadow-inner border border-slate-200/40">
            {/* SVG Interactive Districts Map */}
            <svg
              viewBox="0 0 800 400"
              className="w-full h-full select-none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Background river Volga representation */}
              <path
                d="M 120,320 C 180,310 240,290 320,300 C 400,310 460,340 500,330 C 580,310 650,330 780,340"
                fill="none"
                stroke="#93c5fd"
                strokeWidth="12"
                strokeLinecap="round"
                className="opacity-40 animate-pulse duration-[4000ms]"
              />

              {/* Districts represented as polished geometric shapes with hover reactions */}
              {DISTRICTS_LIST.map((dist) => {
                const colors = getRiskColors(dist.riskLevel);
                const isSelected = selectedDistrictId === dist.id;

                // Simple horizontal placement and shape based on geographic coordinates
                // Using ellipses and rectangles with SVG groups for smooth loading in all environments
                return (
                  <g
                    key={dist.id}
                    className="cursor-pointer focus:outline-none"
                    onClick={() => {
                      setSelectedDistrictId(dist.id);
                      setSelectedHotspotId(null); // Clear hotspot detail on district selection
                    }}
                  >
                    {/* Visual Hover Bound */}
                    <ellipse
                      cx={`${dist.coordinates.x}%`}
                      cy={`${dist.coordinates.y}%`}
                      rx={dist.id === 'yoshkar-ola' ? '18' : '45'}
                      ry={dist.id === 'yoshkar-ola' ? '18' : '35'}
                      className={`transition-all duration-300 ${
                        isSelected
                          ? 'fill-slate-800/10 stroke-slate-800 stroke-2 ring-4'
                          : 'fill-slate-100/50 hover:fill-slate-200 hover:ring-2 stroke-slate-350 hover:stroke-slate-500'
                      }`}
                      style={{
                        strokeDasharray: isSelected ? '0' : '3,3',
                      }}
                    />

                    {/* Centered Indicator Dot with correct color matching risk */}
                    <circle
                      cx={`${dist.coordinates.x}%`}
                      cy={`${dist.coordinates.y}%`}
                      r={dist.id === 'yoshkar-ola' ? '6' : '10'}
                      className={`transition-all ${
                        dist.riskLevel === 'high'
                          ? 'fill-rose-500 animate-pulse'
                          : dist.riskLevel === 'medium'
                          ? 'fill-amber-500'
                          : 'fill-emerald-500'
                      }`}
                    />

                    {/* District Short Label */}
                    <text
                      x={`${dist.coordinates.x}%`}
                      y={`${dist.coordinates.y + 6}%`}
                      textAnchor="middle"
                      className="font-mono text-[9px] font-bold fill-slate-700 pointer-events-none"
                    >
                      {dist.name.replace(' район', '').replace(' городского округа', '').slice(0, 8)}..
                    </text>
                  </g>
                );
              })}

              {/* Pulsing Hotspot Radar points overlaid on the districts */}
              {showHotspots &&
                HOTSPOTS_LIST.map((hot) => {
                  const dist = DISTRICTS_LIST.find((d) => d.id === hot.districtId);
                  if (!dist) return null;

                  // Shift coordinate slightly so it contrasts nicely with general district dots
                  const xCoord = dist.coordinates.x + (hot.id === 'h1' ? -2 : hot.id === 'h3' ? 1 : 2);
                  const yCoord = dist.coordinates.y + (hot.id === 'h1' ? 3 : hot.id === 'h3' ? -3 : -2);
                  const isHotspotSelected = selectedHotspotId === hot.id;

                  return (
                    <g
                      key={hot.id}
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedHotspotId(hot.id);
                        setSelectedDistrictId(hot.districtId);
                      }}
                    >
                      {/* Pulse Circle */}
                      <circle
                        cx={`${xCoord}%`}
                        cy={`${yCoord}%`}
                        r="14"
                        className={`fill-red-500/20 stroke-red-650 animate-ping duration-[2000ms] ${
                          isHotspotSelected ? 'opacity-100' : 'opacity-70'
                        }`}
                      />

                      {/* Radar Spot */}
                      <path
                        d={`M ${xCoord}%, ${yCoord}%`}
                        className="stroke-red-600 fill-red-600"
                      />
                      <circle
                        cx={`${xCoord}%`}
                        cy={`${yCoord}%`}
                        r="6"
                        className={`stroke-white stroke-2 ${
                          isHotspotSelected ? 'fill-red-700' : 'fill-rose-500'
                        }`}
                      />
                    </g>
                  );
                })}
            </svg>

            {/* Float Instructions */}
            <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm shadow border border-slate-200/50 p-2.5 rounded-lg text-[10px] text-slate-500 pointer-events-none">
              <span className="font-bold text-slate-800 uppercase block mb-1">Как пользоваться:</span>
              • Нажимайте на пунктирные зоны для детальной стат-сводки района.<br />
              • Нажимайте на мерцающие <span className="font-bold text-red-600">красные радары</span> для анализа опасных точек.
            </div>
          </div>
        </div>

        {/* Dynamic Details Dashboard (Span 9) */}
        <div className="lg:col-span-9 space-y-6">
          {/* 1. Hotspot Detail Highlight */}
          {selectedHotspot ? (
            <div className="bg-red-50/65 border border-red-250 rounded-[2rem] p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2 text-red-700 font-bold text-xs uppercase tracking-wider mb-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span>Опасный участок (Черная точка ДТП)</span>
              </div>

              <h4 className="text-lg font-bold text-slate-900 leading-tight">
                {selectedHotspot.title}
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Адресный ориентир: {selectedHotspot.address}
              </p>

              <div className="grid grid-cols-2 gap-4 mt-4 bg-white p-3.5 rounded-xl border border-red-105/60">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">Инцидентов (2024-25)</span>
                  <span className="text-2xl font-black text-red-600 font-mono">
                    {selectedHotspot.accidentsCount}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">Статус участка</span>
                  <span
                    className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold mt-1 ${
                      selectedHotspot.status === 'active'
                        ? 'bg-rose-100 text-rose-700'
                        : selectedHotspot.status === 'under_repair'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-emerald-105 text-emerald-800'
                    }`}
                  >
                    {selectedHotspot.status === 'active'
                      ? '● Требует мер'
                      : selectedHotspot.status === 'under_repair'
                      ? '● Идут работы'
                      : '✓ Ликвидирован'}
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <h5 className="text-[11px] font-bold text-slate-700 uppercase">Основная причина высокой аварийности:</h5>
                <p className="text-xs text-slate-600 bg-white/70 p-3 rounded-lg border border-red-100/50 mt-1 leading-relaxed">
                  {selectedHotspot.cause}
                </p>
              </div>

              <div className="mt-4">
                <h5 className="text-[11px] font-bold text-slate-700 uppercase">Предпринятые и плановые меры:</h5>
                <ul className="text-xs text-slate-600 space-y-1.5 mt-1.5 list-disc list-inside">
                  {selectedHotspot.solutions.map((sol, index) => (
                    <li key={index} className="leading-relaxed">
                      {sol}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-red-100 flex items-center justify-between">
                <button
                  onClick={() => setSelectedHotspotId(null)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-850 text-white rounded-lg text-xs font-semibold cursor-pointer"
                >
                  Вернуться к району
                </button>
              </div>
            </div>
          ) : /* 2. District General Detail */
          selectedDistrict ? (
            <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-50 pb-4">
                <div>
                  <h4 className="text-lg font-bold text-slate-900">{selectedDistrict.name}</h4>
                  <p className="text-xs text-slate-400">Центральные органы: г. {selectedDistrict.center}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                    selectedDistrict.riskLevel === 'high'
                      ? 'bg-rose-50 text-rose-600 border border-rose-100'
                      : selectedDistrict.riskLevel === 'medium'
                      ? 'bg-amber-50 text-amber-600 border border-amber-100'
                      : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                  }`}
                >
                  Риск: {selectedDistrict.riskLevel === 'high' ? 'Высокий' : selectedDistrict.riskLevel === 'medium' ? 'Средний' : 'Низкий'}
                </span>
              </div>

              {/* Accidents comparison timeline grid */}
              <div>
                <h5 className="text-xs font-bold text-slate-400 uppercase mb-3 font-mono">Анализ динамики (2024 vs 2025):</h5>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-slate-50 p-3 rounded-xl text-center">
                    <span className="text-[10px] text-slate-400 uppercase block">Всего ДТП</span>
                    <span className="text-xl font-bold font-mono text-slate-800 block mt-1">
                      {selectedDistrict.accidents2024} → {selectedDistrict.accidents2025}
                    </span>
                    <span className={`text-[10px] font-bold ${selectedDistrict.accidents2025 <= selectedDistrict.accidents2024 ? 'text-emerald-600' : 'text-red-650'}`}>
                      {selectedDistrict.accidents2025 <= selectedDistrict.accidents2024 ? 'Улучшение' : 'Рост'}
                    </span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl text-center">
                    <span className="text-[10px] text-slate-400 uppercase block">Погибло</span>
                    <span className="text-xl font-bold font-mono text-red-600 block mt-1">
                      {selectedDistrict.killed2024} → {selectedDistrict.killed2025}
                    </span>
                    <span className="text-[10px] text-slate-400">Граждан</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl text-center">
                    <span className="text-[10px] text-slate-400 uppercase block">Ранено</span>
                    <span className="text-xl font-bold font-mono text-cyan-600 block mt-1">
                      {selectedDistrict.injured2024} → {selectedDistrict.injured2025}
                    </span>
                    <span className="text-[10px] text-slate-400">Граждан</span>
                  </div>
                </div>
              </div>

              {/* Factors */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="text-xs font-bold text-slate-500 block uppercase mb-1">Факторы уязвимости участка:</span>
                <p className="text-sm text-slate-700 font-medium">
                  {selectedDistrict.mainCause}
                </p>
              </div>

              {/* Specific local hotspots (if any) */}
              <div>
                <h5 className="text-xs font-bold text-slate-500 uppercase mb-3">Очаги концентрации ДТП в этом районе:</h5>
                <div className="space-y-2.5">
                  {HOTSPOTS_LIST.filter((h) => h.districtId === selectedDistrict.id).length === 0 ? (
                    <p className="text-xs text-slate-400 italic">
                      В этом периоде крупных очагов концентрации ДТП федерального значения не зафиксировано.
                    </p>
                  ) : (
                    HOTSPOTS_LIST.filter((h) => h.districtId === selectedDistrict.id).map((h) => (
                      <div
                        key={h.id}
                        onClick={() => setSelectedHotspotId(h.id)}
                        className="p-3 bg-red-50/50 hover:bg-red-50 hover:border-red-200 border border-slate-100 rounded-xl cursor-pointer transition-all flex items-center justify-between"
                      >
                        <div>
                          <h6 className="text-xs font-bold text-slate-800">{h.title}</h6>
                          <p className="text-[10px] text-slate-500">Зарегистрировано {h.accidentsCount} инцидентов</p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-red-400" />
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 border border-slate-200 rounded-[2rem] p-8 sm:p-10 shadow-sm flex flex-col items-center justify-center text-center py-16">
              <MapPin className="w-12 h-12 text-slate-450 animate-bounce" />
              <h4 className="font-bold text-slate-800 mt-4 text-sm uppercase tracking-wide">
                Карта готова к взаимодействию
              </h4>
              <p className="text-xs text-slate-500 max-w-sm mt-2 leading-relaxed">
                Нажмите на любую область интерактивной карты или выберите маркер очага ДТП слева, чтобы открыть сводную аналитику рисков дорожной безопасности.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
