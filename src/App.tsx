/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import StatsTab from './components/StatsTab';
import MapTab from './components/MapTab';
import FeedbackTab from './components/FeedbackTab';
import SafetyTab from './components/SafetyTab';
import { BarChart3, Map, MessageSquare, ShieldAlert, Award } from 'lucide-react';

type TabType = 'stats' | 'map' | 'feedback' | 'safety';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('stats');
  const [passedDistrictId, setPassedDistrictId] = useState<string | null>(null);

  // Quick navigation helpers linking stats tab to interactive map
  const handleSelectDistrictOnMap = (id: string) => {
    setPassedDistrictId(id);
    setActiveTab('map');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans select-text p-3 sm:p-6 lg:p-8 gap-6 max-w-7xl mx-auto">
      {/* Header and top stats widgets */}
      <Header />

      {/* Main Container tabs selector */}
      <main className="flex-grow w-full space-y-6 flex flex-col">
        
        {/* Navigation Tabs bar - Bento Styled floating bar */}
        <div className="bg-white border border-slate-200 p-1.5 rounded-2xl flex flex-wrap gap-1.5 shadow-sm self-start">
          <button
            id="tab-stats"
            onClick={() => {
              setActiveTab('stats');
              setPassedDistrictId(null);
            }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
              activeTab === 'stats'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-950 hover:bg-slate-100/80'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Статистика и графики</span>
          </button>

          <button
            id="tab-map"
            onClick={() => setActiveTab('map')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
              activeTab === 'map'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-950 hover:bg-slate-100/80'
            }`}
          >
            <Map className="w-4 h-4" />
            <span>Интерактивная карта</span>
          </button>

          <button
            id="tab-feedback"
            onClick={() => {
              setActiveTab('feedback');
              setPassedDistrictId(null);
            }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
              activeTab === 'feedback'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-950 hover:bg-slate-100/80'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Жалобы на дороги</span>
          </button>

          <button
            id="tab-safety"
            onClick={() => {
              setActiveTab('safety');
              setPassedDistrictId(null);
            }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
              activeTab === 'safety'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-950 hover:bg-slate-100/80'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Профилактика ПДД</span>
          </button>
        </div>

        {/* Dynamic Display components based on selected tab state */}
        <div className="w-full">
          {activeTab === 'stats' && (
            <StatsTab onSelectDistrictOnMap={handleSelectDistrictOnMap} />
          )}

          {activeTab === 'map' && (
            <MapTab initialSelectedDistrictId={passedDistrictId} />
          )}

          {activeTab === 'feedback' && (
            <FeedbackTab />
          )}

          {activeTab === 'safety' && (
            <SafetyTab />
          )}
        </div>
      </main>

      {/* Styled Footer - Bento look */}
      <footer className="bg-white text-slate-550 border border-slate-200 rounded-[2rem] p-8 sm:p-10 text-center text-xs shadow-sm mt-6">
        <div className="space-y-3">
          <p className="font-bold text-slate-800">
            © {new Date().getFullYear()} Общественный союз — «Безопасные Дороги Марий Эл»
          </p>
          <p className="text-slate-550 max-w-2xl mx-auto leading-relaxed">
            Показатели за 2024-2025 годы являются достоверными сводками ГИБДД МВД по Республике Марий Эл. Информация о дефектах и концентрации носит общественный характер. Мнение администрации портала может не совпадать с оценкой органов исполнительной власти. 
          </p>
          <div className="flex justify-center gap-6 pt-2 font-mono text-[10px] text-slate-400 select-none">
            <span>Йошкар-Ола ● Волжск ● Козьмодемьянск ● Районы РМЭ</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
