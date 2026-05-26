/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { DISTRICTS_LIST, PRESET_COMPLAINTS, Complaint } from '../data';
import { Send, ThumbsUp, AlertCircle, Plus, Search, Filter, CheckCircle2, MapPin } from 'lucide-react';

export default function FeedbackTab() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  
  // Form states
  const [showForm, setShowForm] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [districtId, setDistrictId] = useState('yoshkar-ola');
  const [location, setLocation] = useState('');
  const [hazardType, setHazardType] = useState<Complaint['hazardType']>('road_damage');
  const [description, setDescription] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  // Filters & sorting
  const [search, setSearch] = useState('');
  const [filterDistrict, setFilterDistrict] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState<'likes' | 'date'>('likes');

  // Load complaints relative to localStorage
  useEffect(() => {
    const saved = localStorage.getItem('mari_el_road_complaints');
    if (saved) {
      try {
        setComplaints(JSON.parse(saved));
      } catch (e) {
        setComplaints(PRESET_COMPLAINTS);
      }
    } else {
      setComplaints(PRESET_COMPLAINTS);
      localStorage.setItem('mari_el_road_complaints', JSON.stringify(PRESET_COMPLAINTS));
    }
  }, []);

  // Save changes
  const updateLocalStorage = (updated: Complaint[]) => {
    setComplaints(updated);
    localStorage.setItem('mari_el_road_complaints', JSON.stringify(updated));
  };

  // Upvote/Like a complaint
  const handleLike = (id: string) => {
    const updated = complaints.map((c) => {
      if (c.id === id) {
        return { ...c, likesCount: c.likesCount + 1 };
      }
      return c;
    });
    updateLocalStorage(updated);
  };

  // Submit Feedback Form logical handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !userEmail || !location || !description) {
      alert('Пожалуйста, заполните все поля формы.');
      return;
    }

    const newComplaint: Complaint = {
      id: 'custom-' + Date.now(),
      userName,
      userEmail,
      districtId,
      location,
      hazardType,
      description,
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
      likesCount: 1,
    };

    const updated = [newComplaint, ...complaints];
    updateLocalStorage(updated);

    // Reset form
    setUserName('');
    setUserEmail('');
    setLocation('');
    setDescription('');
    setFormSuccess(true);
    setTimeout(() => {
      setFormSuccess(false);
      setShowForm(false);
    }, 2500);
  };

  // Get human hazard labels in Russian
  const getHazardLabel = (type: Complaint['hazardType']) => {
    switch (type) {
      case 'road_damage':
        return 'Повреждение дорожного полотна (ямы, колея)';
      case 'no_lighting':
        return 'Отсутствие ночного уличного освещения';
      case 'no_signals':
        return 'Неисправный светофор или деформированные знаки';
      case 'no_crossing':
        return 'Необходим пешеходный переход или разметка';
      case 'ice_snow':
        return 'Неубранный лед или снежные заносы';
      case 'other':
        return 'Другой дефект или фактор риска';
    }
  };

  const getHazardBadgeColor = (type: Complaint['hazardType']) => {
    switch (type) {
      case 'road_damage':
        return 'bg-amber-50 text-amber-900 border border-amber-200';
      case 'no_lighting':
        return 'bg-indigo-50 text-indigo-900 border border-indigo-200';
      case 'no_signals':
        return 'bg-purple-50 text-purple-950 border border-purple-200';
      case 'no_crossing':
        return 'bg-cyan-50 text-cyan-900 border border-cyan-100';
      case 'ice_snow':
        return 'bg-blue-50 text-blue-900 border border-blue-200';
      case 'other':
        return 'bg-slate-50 text-slate-805 border border-slate-205';
    }
  };

  // Filter complaints based on search input & states
  const processedComplaints = useMemo(() => {
    let result = complaints.filter((c) => {
      const matchSearch =
        c.location.toLowerCase().includes(search.toLowerCase()) ||
        c.description.toLowerCase().includes(search.toLowerCase()) ||
        c.userName.toLowerCase().includes(search.toLowerCase());
      const matchDistrict = filterDistrict === 'all' || c.districtId === filterDistrict;
      const matchType = filterType === 'all' || c.hazardType === filterType;
      return matchSearch && matchDistrict && matchType;
    });

    if (sortBy === 'likes') {
      result.sort((a, b) => b.likesCount - a.likesCount);
    } else {
      result.sort((a, b) => b.date.localeCompare(a.date));
    }
    return result;
  }, [complaints, search, filterDistrict, filterType, sortBy]);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Introduction Card */}
      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-200/85 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1 max-w-2xl">
          <h3 className="text-xl font-bold text-slate-950">
            Общественный Реестр Опасных Участков Дорог
          </h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Видите опасную яму, перегоревший светофор или неосвещенную обочину на дорогах Марий Эл? Подайте жалобу. Мы систематизируем обращения и направляем их в ведомственные министерства для оперативного реагирования.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="px-5 py-3 bg-slate-900 hover:bg-slate-850 text-white rounded-xl font-bold transition-all text-sm flex-shrink-0 flex items-center gap-2 shadow-md cursor-pointer"
        >
          <Plus className="w-5 h-5" /> {showForm ? 'Закрыть анкету' : 'Оформить жалобу'}
        </button>
      </div>

      {/* Complaint submit Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-md space-y-6">
          <div className="pb-3 border-b border-slate-100">
            <h4 className="text-lg font-bold text-slate-900">
              Подача жалобы на дорожные условия
            </h4>
            <p className="text-xs text-slate-500">
              Ваш e-mail не будет передан третьим лицам и используется только для верификации.
            </p>
          </div>

          {formSuccess ? (
            <div className="p-8 text-center bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h5 className="font-bold text-emerald-900">Жалоба успешно зарегистрирована!</h5>
              <p className="text-xs text-emerald-700 max-w-sm mx-auto">
                Ей присвоен статус «Проверка модератором». Она будет выслана в Центр организации дорожного движения Республики Марий Эл.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                    Ваше ФИО / Имя
                  </label>
                  <input
                    type="text"
                    required
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Алексей Иванов"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-500/10"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                    Контактный Email
                  </label>
                  <input
                    type="email"
                    required
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    placeholder="somebody@mail.ru"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-500/10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                    Район Марий Эл
                  </label>
                  <select
                    value={districtId}
                    onChange={(e) => setDistrictId(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-500/10"
                  >
                    {DISTRICTS_LIST.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                    Тип угрозы безопасности
                  </label>
                  <select
                    value={hazardType}
                    onChange={(e) => setHazardType(e.target.value as Complaint['hazardType'])}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-500/10"
                  >
                    <option value="road_damage">Ямы, колея, повреждение асфальта</option>
                    <option value="no_lighting">Отсутствует уличное/трассовое освещение</option>
                    <option value="no_signals">Неисправный светофор или скрытый знак</option>
                    <option value="no_crossing">Отсутствует знак или разметка пешеходной зебры</option>
                    <option value="ice_snow">Гололедица, сильная снежная невспаханная колея</option>
                    <option value="other">Другое дорожное нарушение</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                  Точный адрес / привязка к автодороге
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Например: Оршанка, ул. Советская у школы, или трасса Р-176 км 45"
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-500/10"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                  Детальное описание проблемы
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Опишите, какие опасные ситуации происходят здесь..."
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-500/10 inline-block align-top"
                />
              </div>

              <div className="flex justify-end pt-3">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all text-xs flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" /> Отправить обращение в ГИБДД
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Browsing complaints list with filters */}
      <div className="space-y-4">
        <div className="bg-slate-50 p-4 rounded-[1.5rem] border border-slate-200 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4.5 h-4.5" />
            <input
              type="text"
              placeholder="Поиск по тексту жалоб или автору..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-500/10 focus:border-slate-500 transition-all"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Filter by district */}
            <select
              value={filterDistrict}
              onChange={(e) => setFilterDistrict(e.target.value)}
              className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:outline-none"
            >
              <option value="all">Все районы РФ</option>
              {DISTRICTS_LIST.map((dist) => (
                <option key={dist.id} value={dist.id}>
                  {dist.name.replace(' (городской округ)', '').slice(0, 15)}..
                </option>
              ))}
            </select>

            {/* Filter by hazard style */}
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:outline-none"
            >
              <option value="all">Все дефекты</option>
              <option value="road_damage">Ямы и колея</option>
              <option value="no_lighting">Свет и фары</option>
              <option value="no_signals">Светофоры, знаки</option>
              <option value="no_crossing">Пешеходные зебры</option>
              <option value="ice_snow">Гололед, снег</option>
              <option value="other">Другое</option>
            </select>

            {/* Sort Order Toggle */}
            <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-slate-200/80">
              <button
                onClick={() => setSortBy('likes')}
                className={`px-3 py-1.5 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                  sortBy === 'likes' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Важные (Лайки)
              </button>
              <button
                onClick={() => setSortBy('date')}
                className={`px-3 py-1.5 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                  sortBy === 'date' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                По дате
              </button>
            </div>
          </div>
        </div>

        {/* Complaints feeds cards list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processedComplaints.length === 0 ? (
            <div className="col-span-full bg-white p-12 text-center rounded-2xl border border-slate-100 text-slate-400">
              По установленным фильтрам жалоб не найдено. Вы можете подать первую жалобу на этот участок!
            </div>
          ) : (
            processedComplaints.map((comp) => {
              const districtObj = DISTRICTS_LIST.find((d) => d.id === comp.districtId);

              return (
                <div
                  key={comp.id}
                  className="bg-white rounded-[1.5rem] p-6 border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-300"
                >
                  <div className="space-y-3">
                    {/* Header line */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-extrabold max-w-[85%] truncate uppercase ${getHazardBadgeColor(
                          comp.hazardType
                        )}`}
                      >
                        {comp.hazardType === 'road_damage'
                          ? 'ЯМА/КОЛЕЯ'
                          : comp.hazardType === 'no_lighting'
                          ? 'НЕТ СВЕТА'
                          : comp.hazardType === 'no_signals'
                          ? 'СВЕТОФОР'
                          : comp.hazardType === 'no_crossing'
                          ? 'ЗЕБРА'
                          : comp.hazardType === 'ice_snow'
                          ? 'СНЕГ/ЛЕД'
                          : 'ДРУГОЕ'}
                      </span>

                      <span
                        className={`text-[9px] font-black uppercase tracking-wider ${
                          comp.status === 'resolved'
                            ? 'text-emerald-600 bg-emerald-50 px-2 rounded-full border border-emerald-100'
                            : comp.status === 'taking_action'
                            ? 'text-amber-600 bg-amber-50 px-2 rounded-full border border-amber-100'
                            : 'text-slate-500 bg-slate-100 px-2 rounded-full'
                        }`}
                      >
                        {comp.status === 'resolved'
                          ? 'Устранено'
                          : comp.status === 'taking_action'
                          ? 'В работе'
                          : 'Ожидает'}
                      </span>
                    </div>

                    {/* Address place */}
                    <div className="flex items-start gap-1 text-slate-405">
                      <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-slate-800 text-xs">
                          {districtObj ? districtObj.name.replace(' (городской округ)', '') : 'Марий Эл'}
                        </div>
                        <div className="text-[10px] text-slate-500 leading-tight">
                          {comp.location}
                        </div>
                      </div>
                    </div>

                    {/* Explanation */}
                    <p className="text-xs text-slate-650 leading-relaxed font-normal italic py-1 border-t border-slate-50 mt-1 lines-clamp-3">
                      «{comp.description}»
                    </p>
                  </div>

                  {/* Foot bar */}
                  <div className="mt-5 pt-3 border-t border-slate-50 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <div>
                      <div className="text-slate-700 font-bold font-sans">{comp.userName}</div>
                      <div>Дата: {comp.date}</div>
                    </div>

                    {/* Like vote count button */}
                    <button
                      onClick={() => handleLike(comp.id)}
                      className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 rounded-lg font-bold flex items-center gap-1.5 transition-all shadow-inner select-none cursor-pointer"
                    >
                      <ThumbsUp className="w-3.5 h-3.5 text-slate-500" />
                      <span>{comp.likesCount}</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
