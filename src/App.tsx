/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  RotateCcw, 
  BookOpen, 
  Trophy, 
  GraduationCap,
  Info,
  ArrowRight,
  Sparkles,
  Scroll,
  Wand2,
  Zap
} from 'lucide-react';
import { QUESTIONS } from './data';
import { Question, UserAnswer, Difficulty } from './types';

export default function App() {
  const [userName, setUserName] = useState<string>('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [filterDifficulty, setFilterDifficulty] = useState<Difficulty | 'All'>('All');

  const filteredQuestions = useMemo(() => {
    if (filterDifficulty === 'All') return QUESTIONS;
    return QUESTIONS.filter(q => q.difficulty === filterDifficulty);
  }, [filterDifficulty]);

  const currentQuestion = filteredQuestions[currentIndex];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim()) {
      setIsLoggedIn(true);
    }
  };

  const handleOptionSelect = (option: string) => {
    if (isSubmitted) return;
    setSelectedOption(option);
  };

  const handleSubmit = () => {
    if (!selectedOption) return;
    
    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer: selectedOption,
      isCorrect
    };

    setAnswers([...answers, newAnswer]);
    setIsSubmitted(true);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
      setShowExplanation(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setAnswers([]);
    setIsFinished(false);
    setShowExplanation(false);
  };

  const score = answers.filter(a => a.isCorrect).length;
  const progress = ((currentIndex + (isSubmitted ? 1 : 0)) / filteredQuestions.length) * 100;

  const getEncouragement = (score: number, total: number) => {
    const ratio = score / total;
    if (ratio === 1) return `Perfect, ${userName}! You're a true Wizard of Grammar! 🌟`;
    if (ratio >= 0.8) return `Excellent work, ${userName}! Your magic is strong! 🚀`;
    if (ratio >= 0.6) return `Good job, ${userName}! You're mastering the spells! 👍`;
    return `Keep practicing, ${userName}! Every great wizard starts somewhere! 💪`;
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#1a1a2e] flex items-center justify-center p-4 font-serif relative overflow-hidden">
        {/* Magic Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, 0],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -top-24 -left-24 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, -15, 0],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{ duration: 8, repeat: Infinity, delay: 1 }}
            className="absolute -bottom-24 -right-24 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl"
          />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 w-full max-w-md"
        >
          <div className="bg-[#fdf6e3] rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-8 md:p-12 border-8 border-[#3d2b1f] relative">
            {/* Decorative Corners */}
            <div className="absolute top-4 left-4 text-[#3d2b1f]"><Sparkles size={24} /></div>
            <div className="absolute top-4 right-4 text-[#3d2b1f]"><Sparkles size={24} /></div>
            <div className="absolute bottom-4 left-4 text-[#3d2b1f]"><Sparkles size={24} /></div>
            <div className="absolute bottom-4 right-4 text-[#3d2b1f]"><Sparkles size={24} /></div>

            <div className="text-center mb-8">
              <div className="inline-block p-4 bg-[#3d2b1f] rounded-full mb-4 shadow-lg">
                <Wand2 className="text-amber-400 w-10 h-10" />
              </div>
              <h1 className="text-4xl font-magic font-bold text-[#3d2b1f] mb-2 tracking-tighter">Hogwarts Grammar</h1>
              <p className="text-[#5d4037] italic font-medium">Enroll in the School of Syntax</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-[#3d2b1f] mb-2 ml-1">
                  Wizard's Name
                </label>
                <input 
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Enter your name..."
                  className="w-full bg-white/50 border-2 border-[#3d2b1f]/20 rounded-xl px-4 py-4 text-lg focus:ring-4 focus:ring-amber-500/20 focus:border-amber-700 outline-none transition-all placeholder:italic text-[#3d2b1f]"
                  required
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-[#3d2b1f] text-amber-400 rounded-xl py-4 text-xl font-magic font-bold shadow-xl hover:bg-[#4e3828] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 group"
              >
                Start Challenge
                <Zap className="group-hover:animate-pulse" size={20} />
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-[#3d2b1f]/10 text-center">
              <div className="flex items-center justify-center gap-2 text-[#5d4037] text-sm italic">
                <Scroll size={16} />
                <span>"Words are, in my not-so-humble opinion, our most inexhaustible source of magic."</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="min-h-screen bg-[#1a1a2e] flex items-center justify-center p-4 font-serif">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#fdf6e3] rounded-[2rem] border-8 border-[#3d2b1f] shadow-2xl p-8 max-w-md w-full text-center"
        >
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center border-4 border-[#3d2b1f]">
              <Trophy className="w-10 h-10 text-[#3d2b1f]" />
            </div>
          </div>
          <h2 className="text-3xl font-magic font-bold text-[#3d2b1f] mb-2">House Points Awarded!</h2>
          <p className="text-[#5d4037] italic mb-8">You've completed your magical examination.</p>
          
          <div className="bg-white/50 rounded-2xl p-6 mb-8 border-2 border-[#3d2b1f]/10">
            <div className="text-5xl font-magic font-bold text-[#3d2b1f] mb-2">
              {score}<span className="text-2xl text-[#5d4037]/50">/{filteredQuestions.length}</span>
            </div>
            <p className="text-[#3d2b1f] font-medium italic">
              {getEncouragement(score, filteredQuestions.length)}
            </p>
          </div>

          <div className="space-y-3">
            <button 
              onClick={handleRestart}
              className="w-full bg-[#3d2b1f] text-amber-400 rounded-xl py-4 font-magic font-bold flex items-center justify-center gap-2 hover:bg-[#4e3828] transition-colors shadow-lg"
            >
              <RotateCcw size={18} />
              Re-take Exam
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdf6e3] text-[#3d2b1f] font-serif selection:bg-amber-200">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b-4 border-[#3d2b1f] sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#3d2b1f] rounded-lg flex items-center justify-center shadow-lg">
              <Wand2 className="text-amber-400 w-6 h-6" />
            </div>
            <div>
              <h1 className="font-magic font-bold text-xl tracking-tight leading-none">Hogwarts Exam</h1>
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">Student: {userName}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <select 
              value={filterDifficulty}
              onChange={(e) => {
                setFilterDifficulty(e.target.value as Difficulty | 'All');
                setCurrentIndex(0);
                setAnswers([]);
                setIsSubmitted(false);
                setSelectedOption(null);
              }}
              className="text-sm bg-[#3d2b1f] text-amber-400 border-none rounded-lg px-3 py-1.5 outline-none cursor-pointer font-bold"
            >
              <option value="All">All Spells</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
            <div className="text-sm font-bold text-[#3d2b1f]/60">
              {currentIndex + 1} / {filteredQuestions.length}
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="h-2 bg-[#3d2b1f]/10 w-full overflow-hidden">
          <motion.div 
            className="h-full bg-amber-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            {/* Question Card */}
            <div className="bg-white rounded-[2.5rem] shadow-xl p-8 md:p-12 relative overflow-hidden border-4 border-[#3d2b1f]/5">
              <div className="absolute top-0 right-0 p-8">
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border-2 ${
                  currentQuestion.difficulty === 'Beginner' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                  currentQuestion.difficulty === 'Intermediate' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                  'bg-purple-50 text-purple-700 border-purple-200'
                }`}>
                  {currentQuestion.difficulty}
                </span>
              </div>

              <div className="mb-6">
                <span className="text-xs font-bold text-amber-700 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Scroll size={14} />
                  {currentQuestion.category}
                </span>
              </div>

              <h2 className="text-2xl md:text-4xl font-magic font-bold leading-relaxed text-[#3d2b1f] mb-12">
                {currentQuestion.sentence.split('____').map((part, i, arr) => (
                  <React.Fragment key={i}>
                    {part}
                    {i < arr.length - 1 && (
                      <span className={`inline-block min-w-[140px] border-b-4 mx-2 text-center transition-all duration-300 italic ${
                        isSubmitted 
                          ? (selectedOption === currentQuestion.correctAnswer ? 'text-emerald-600 border-emerald-500' : 'text-red-600 border-red-500')
                          : (selectedOption ? 'text-amber-700 border-amber-500' : 'text-gray-300 border-gray-200')
                      }`}>
                        {selectedOption || '....'}
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </h2>

              {/* Options Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.options.map((option) => {
                  const isCorrect = option === currentQuestion.correctAnswer;
                  const isSelected = option === selectedOption;
                  
                  let buttonClass = "w-full p-6 rounded-2xl text-left font-magic font-bold text-lg transition-all flex items-center justify-between border-2 ";
                  
                  if (!isSubmitted) {
                    buttonClass += isSelected 
                      ? "bg-[#3d2b1f] text-amber-400 border-[#3d2b1f] shadow-xl scale-[1.02]" 
                      : "bg-[#fdf6e3]/50 text-[#3d2b1f] border-[#3d2b1f]/10 hover:border-[#3d2b1f]/30 hover:bg-white";
                  } else {
                    if (isCorrect) {
                      buttonClass += "bg-emerald-50 text-emerald-800 border-emerald-500";
                    } else if (isSelected) {
                      buttonClass += "bg-red-50 text-red-800 border-red-500";
                    } else {
                      buttonClass += "bg-white text-gray-300 border-gray-50 opacity-50";
                    }
                  }

                  return (
                    <button
                      key={option}
                      onClick={() => handleOptionSelect(option)}
                      disabled={isSubmitted}
                      className={buttonClass}
                    >
                      <span>{option}</span>
                      {isSubmitted && isCorrect && <Sparkles size={20} className="text-emerald-500" />}
                      {isSubmitted && isSelected && !isCorrect && <Zap size={20} className="text-red-500" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {!isSubmitted ? (
                <button
                  onClick={handleSubmit}
                  disabled={!selectedOption}
                  className={`w-full md:w-auto px-16 py-5 rounded-2xl font-magic font-bold text-xl transition-all shadow-xl ${
                    selectedOption 
                      ? "bg-amber-500 text-[#3d2b1f] shadow-amber-500/20 hover:bg-amber-600 active:scale-95" 
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Cast Spell
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="w-full md:w-auto px-16 py-5 bg-[#3d2b1f] text-amber-400 rounded-2xl font-magic font-bold text-xl flex items-center justify-center gap-3 hover:bg-[#4e3828] active:scale-95 transition-all shadow-2xl shadow-gray-900/40"
                >
                  {currentIndex === filteredQuestions.length - 1 ? 'Finish Exam' : 'Next Question'}
                  <ArrowRight size={24} />
                </button>
              )}

              {isSubmitted && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`flex items-center gap-3 px-8 py-5 rounded-2xl font-magic font-bold text-lg ${
                    selectedOption === currentQuestion.correctAnswer ? 'text-emerald-700 bg-emerald-50 border-2 border-emerald-200' : 'text-red-700 bg-red-50 border-2 border-red-200'
                  }`}
                >
                  {selectedOption === currentQuestion.correctAnswer ? (
                    <>
                      <Sparkles size={24} />
                      <span>Brilliant! 10 Points to Gryffindor!</span>
                    </>
                  ) : (
                    <>
                      <Zap size={24} />
                      <span>Alas! A miscast spell.</span>
                    </>
                  )}
                </motion.div>
              )}
            </div>

            {/* Explanation Card */}
            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="overflow-hidden"
                >
                  <div className="bg-white rounded-[2.5rem] shadow-lg border-4 border-[#3d2b1f]/5 p-8 md:p-12 space-y-8 relative">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                      <Scroll size={80} />
                    </div>

                    <div className="flex items-center gap-3 text-amber-800">
                      <BookOpen size={24} />
                      <h3 className="font-magic font-bold uppercase tracking-widest text-sm">The Library of Wisdom</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="space-y-6">
                        <div>
                          <p className="text-[10px] font-bold text-amber-700 uppercase tracking-widest mb-2">Magical Rule</p>
                          <p className="text-[#3d2b1f] leading-relaxed text-lg italic">{currentQuestion.explanation.rule}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-amber-700 uppercase tracking-widest mb-2">Practical Incantation</p>
                          <p className="text-[#3d2b1f] font-magic font-bold bg-[#fdf6e3] p-5 rounded-2xl border-l-8 border-amber-500 shadow-inner">
                            "{currentQuestion.explanation.example}"
                          </p>
                        </div>
                      </div>
                      
                      <div className="bg-[#3d2b1f] rounded-[2rem] p-8 text-amber-100 shadow-2xl relative">
                        <div className="flex items-center gap-2 text-amber-400 mb-4">
                          <Info size={20} />
                          <p className="text-xs font-bold uppercase tracking-widest">Beware the Dark Arts</p>
                        </div>
                        <p className="text-sm leading-relaxed italic opacity-90">
                          {currentQuestion.explanation.commonMistake}
                        </p>
                        <div className="absolute bottom-4 right-4 opacity-20">
                          <Zap size={40} />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Info */}
      <footer className="max-w-4xl mx-auto px-4 py-12 border-t border-[#3d2b1f]/10 text-center">
        <p className="text-[10px] text-[#3d2b1f]/40 uppercase tracking-[0.4em] font-bold">
          Hogwarts School of Witchcraft and Syntax • Est. 2026
        </p>
      </footer>
    </div>
  );
}
