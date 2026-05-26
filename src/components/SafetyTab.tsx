/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SAFETY_GUIDES, SafetyGuide } from '../data';
import { Shield, CheckCircle2, AlertTriangle, Snowflake, Activity, Award, HelpCircle, AlertOctagon, RotateCcw } from 'lucide-react';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Какое правило является наиболее критичным при вождении по Кокшайскому тракту Марий Эл в сумерках или ночью?',
    options: [
      'Включать только габаритные огни во избежание ослепления встречного потока.',
      'Быть готовым к экстренному торможению из-за возможного неожиданного выхода крупных диких животных (лосей, кабанов) на дорогу.',
      'Двигаться исключительно по обочине из-за лучшей видимости дорожной разметки.',
      'Разгоняться выше 110 км/ч, чтобы быстрее покинуть неосвещенную лесную зону.'
    ],
    correctIdx: 1,
    explanation: 'Лесные перегоны в Марий Эл (особенно Кокшайский тракт и трасса «Вятка») проходят через биосферные заповедники с интенсивной миграцией лосей. Столкновения с лосями смертельно опасны, поэтому ночью крайне важно держать умеренную скорость и повышенное внимание.'
  },
  {
    id: 2,
    question: 'Где, согласно ПДД РФ, пешеход обязан в обязательном порядке носить световозвращающие элементы (фликеры) в темное время суток?',
    options: [
      'Только при переходе регулируемых светофором перекрестков в спальных районах Йошкар-Олы.',
      'На любых улицах города с искусственным освещением.',
      'При движении по обочинам или краю проезжей части вне населенных пунктов.',
      'Световозвращающие элементы носить не обязательно, это исключительно рекомендация.'
    ],
    correctIdx: 2,
    explanation: 'Согласно разделу 4.1 ПДД РФ, при переходе дороги и движении по обочинам или краю проезжей части в темное время суток вне населенных пунктов пешеходы ОБЯЗАНЫ иметь при себе предметы со световозвращающими элементами.'
  },
  {
    id: 3,
    question: 'Что в первую очередь необходимо предпринять водителю при попадании автомобиля в глубокую ледяную колею на загородной дороге зимой?',
    options: [
      'Резко крутануть руль в противоположную сторону с одновременным сокрушительным торможением в пол.',
      'Удерживая руль прямо и крепко, плавно снизить скорость, отпустив педаль газа; выходить из колеи только на минимальной скорости без резких маневров.',
      'Переключить коробку передач на нейтральную передачу и затянуть стояночный ручной тормоз.',
      'Ускориться, чтобы центробежная сила сама выбросила машину из колеи.'
    ],
    correctIdx: 1,
    explanation: 'Самая частая ошибка водителей при ледяной колее — резкая попытка выбраться на скорости с газом, что приводит к развороту машины вокруг оси и вылету на встречную полосу. Нужно снижать скорость внутри колеи плавно и выравниваться.'
  },
  {
    id: 4,
    question: 'С какого возраста разрешается перевозить детей на переднем сиденье легкового автомобиля без детского автокресла при условии использования штатного ремня безопасности?',
    options: [
      'С 7 лет.',
      'С 12 лет (а точнее — по достижении возраста 11 лет включительно).',
      'Ограничений по возрасту нет, важен исключительно рост выше 120 см.',
      'С 5 лет, если ребенок крупного телосложения.'
    ],
    correctIdx: 1,
    explanation: 'На переднем сиденье легкового автомобиля ребенок до 11 лет включительно (то есть до достижения 12-летнего возраста) может ехать только в сертифицированном детском кресле. С 12 лет допускается штатный ремень.'
  },
  {
    id: 5,
    question: 'Какое безопасное расстояние (дистанция в секундах) рекомендуется поддерживать на трассе Йошкар-Ола — Козьмодемьянск при ухудшении погоды (сильный дождь, туман со стороны Волги)?',
    options: [
      'Примерно 0.5 секунды (вплотную к бамперу лидера, чтобы видеть его стоп-сигналы).',
      'Не менее 4-5 секунд (для обеспечения достаточного остановочного пути при мокром дорожном полотне).',
      'Размер ровно в одну длину корпуса машины вне зависимости от скорости.',
      'Рекомендаций по секундам не существует, ориентируйтесь по комфорту.'
    ],
    correctIdx: 1,
    explanation: 'В сухую погоду безопасной считается дистанция в 2 секунды. При осадках, тумане и мокром асфальте дистанцию нужно увеличивать минимум в два раза (до 4-5 секунд), так как тормозной путь машины удваивается, а видимость снижается.'
  }
];

export default function SafetyTab() {
  const [selectedCategory, setSelectedCategory] = useState<SafetyGuide['category']>('drivers');

  // Quiz states
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Filter guides by selected category
  const filteredGuides = SAFETY_GUIDES.filter((g) => g.category === selectedCategory);

  const getCategoryIcon = (cat: SafetyGuide['category']) => {
    switch (cat) {
      case 'drivers':
        return <Shield className="w-5 h-5 text-amber-500" />;
      case 'winter_driving':
        return <Snowflake className="w-5 h-5 text-blue-500" />;
      case 'pedestrians':
        return <Activity className="w-5 h-5 text-emerald-500" />;
      case 'children':
        return <Award className="w-5 h-5 text-purple-500" />;
      default:
        return <Shield className="w-5 h-5" />;
    }
  };

  const getCategoryLabel = (cat: SafetyGuide['category']) => {
    switch (cat) {
      case 'drivers':
        return 'Водителям';
      case 'winter_driving':
        return 'Зимний период';
      case 'pedestrians':
        return 'Пешеходам';
      case 'children':
        return 'Дети в авто';
      default:
        return 'Общие советы';
    }
  };

  // Submit Answer Action
  const handleAnswerSubmit = () => {
    if (selectedOptionIdx === null) return;
    const isCorrect = selectedOptionIdx === QUIZ_QUESTIONS[currentQuestionIdx].correctIdx;
    if (isCorrect) {
      setScore(score + 1);
    }
    setIsSubmitted(true);
  };

  // Next Question Action
  const handleNextQuestion = () => {
    setSelectedOptionIdx(null);
    setIsSubmitted(false);
    if (currentQuestionIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      setQuizFinished(true);
    }
  };

  // Restart Quiz Action
  const handleRestartQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedOptionIdx(null);
    setIsSubmitted(false);
    setScore(0);
    setQuizFinished(false);
  };

  const activeQuestion = QUIZ_QUESTIONS[currentQuestionIdx];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Visual Header Grid Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        
        {/* Category advice rules display */}
        <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-sm border border-slate-200/80 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              🛡️ Памятки по Дорожной Безопасности
            </h3>
            
            {/* Category toggle tabs selector */}
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200/50">
              {(['drivers', 'winter_driving', 'pedestrians', 'children'] as SafetyGuide['category'][]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`flex-1 py-2 text-center rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {getCategoryLabel(cat)}
                </button>
              ))}
            </div>

            {/* Render selected guide list rules */}
            <div className="space-y-4 pt-2">
              {filteredGuides.map((guide) => (
                <div key={guide.id} className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-slate-50 rounded-lg border border-slate-150">
                      {getCategoryIcon(guide.category)}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-800 leading-tight">
                        {guide.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-tight">
                        {guide.shortDesc}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2 mt-4 text-xs text-slate-600 bg-slate-50 p-4 border border-slate-100/60 rounded-xl leading-relaxed">
                    {guide.rules.map((rule, index) => (
                      <li key={index} className="flex gap-2">
                        <span className="font-bold text-slate-500 text-[11px]">{index + 1}.</span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-slate-50 mt-6 text-xs text-slate-450 italic flex items-center gap-1.5 justify-center">
            <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" /> Плита дорожной профилактики составлена совместно с УГИБДД МВД по Республике Марий Эл.
          </div>
        </div>

        {/* Interactive Interactive Safety Quiz Test (Span 1) */}
        <div className="bg-slate-900 border border-slate-850 text-white rounded-[2rem] p-6 sm:p-8 shadow-lg flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-black uppercase text-amber-400 tracking-wider font-mono flex items-center gap-2">
                <HelpCircle className="w-4 h-4" /> Интерактивный ПДД-Экспресс
              </span>
              <span className="text-xs font-mono text-slate-400">
                {quizFinished ? 'Тест окончен' : `Вопрос ${currentQuestionIdx + 1} из ${QUIZ_QUESTIONS.length}`}
              </span>
            </div>

            {quizFinished ? (
              /* Scoring display layout */
              <div className="p-8 text-center space-y-4 py-12">
                <div className="w-16 h-16 rounded-full bg-amber-500/10 border-2 border-amber-500/30 flex items-center justify-center mx-auto text-amber-500 animate-bounce">
                  <Award className="w-9 h-9" />
                </div>
                <h4 className="text-lg font-bold">Ваш результат: {score} / {QUIZ_QUESTIONS.length}</h4>
                <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
                  {score === QUIZ_QUESTIONS.length
                    ? 'Потрясающе! Вы — образцовый знаток правил безопасности и прекрасно ориентируетесь на дорогах республики. Рекомендуем поделиться сайтом с друзьями!'
                    : score >= 3
                    ? 'Хороший результат! Вы знаете ключевые правила и риски дорог, однако повторение некоторых нюансов зимнего вождения пойдет на пользу.'
                    : 'Рекомендуем подробнее ознакомиться с памятками по безопасности слева. Знание особенностей дорог Марий Эл убережет вас от ДТП!'}
                </p>

                <button
                  onClick={handleRestartQuiz}
                  className="px-5 py-2.5 bg-white hover:bg-slate-100 text-slate-950 rounded-xl font-bold transition-all text-xs flex items-center gap-2 mx-auto shadow-sm cursor-pointer mt-6"
                >
                  <RotateCcw className="w-4 h-4" /> Пройти тест заново
                </button>
              </div>
            ) : (
              /* Active Question Panel */
              <div className="space-y-4">
                <h4 className="text-sm sm:text-base font-bold text-slate-100 leading-relaxed">
                  {activeQuestion.question}
                </h4>

                <div className="space-y-2.5 pt-2">
                  {activeQuestion.options.map((option, idx) => {
                    // Check selections and states
                    const isSelected = selectedOptionIdx === idx;
                    const isCorrectOption = idx === activeQuestion.correctIdx;
                    
                    let bgClass = 'bg-slate-950/80 border-slate-800 hover:border-slate-700';
                    if (isSelected) bgClass = 'bg-amber-500/10 border-amber-500 text-amber-400';
                    if (isSubmitted) {
                      if (isCorrectOption) {
                        bgClass = 'bg-emerald-500/15 border-emerald-500 text-emerald-350 font-medium';
                      } else if (isSelected) {
                        bgClass = 'bg-rose-500/15 border-rose-500 text-rose-350';
                      } else {
                        bgClass = 'bg-slate-950/40 border-slate-800 opacity-60';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={isSubmitted}
                        onClick={() => setSelectedOptionIdx(idx)}
                        className={`w-full p-3.5 rounded-xl border text-left text-xs transition-all flex items-start gap-2.5 ${bgClass} ${!isSubmitted ? 'cursor-pointer' : ''}`}
                      >
                        <span className="font-mono text-[10px] uppercase font-bold text-slate-500 pt-0.5">
                          {String.fromCharCode(65 + idx)})
                        </span>
                        <span className="leading-relaxed">{option}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Question Explanation details */}
                {isSubmitted && (
                  <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl text-xs space-y-1">
                    <div className="font-bold flex items-center gap-1.5 text-amber-400">
                      <AlertOctagon className="w-4 h-4" /> Анализ и обоснование:
                    </div>
                    <p className="text-slate-300 leading-relaxed leading-5">
                      {activeQuestion.explanation}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {!quizFinished && (
            <div className="pt-6 border-t border-slate-800 mt-6 flex justify-end">
              {!isSubmitted ? (
                <button
                  disabled={selectedOptionIdx === null}
                  onClick={handleAnswerSubmit}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    selectedOptionIdx !== null
                      ? 'bg-amber-500 text-slate-950 hover:bg-amber-600 shadow-lg shadow-amber-900/10 cursor-pointer'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  Проверить ответ
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="px-5 py-2.5 bg-white hover:bg-slate-105 text-slate-950 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow cursor-pointer"
                >
                  {currentQuestionIdx + 1 === QUIZ_QUESTIONS.length ? 'Завершить тест' : 'Следующий вопрос ✓'}
                </button>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
