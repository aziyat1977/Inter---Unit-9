import React, { useState, useEffect } from 'react';
import { QuizQuestion, LevelData, QuizResult, StudentPreferences } from '../types';
import { Clock, CheckCircle, XCircle, ArrowRight, Zap, Coins, X } from 'lucide-react';
import { playSound } from '../utils/audio';

declare global {
  interface Window {
    confetti: any;
  }
}

interface StudentQuizSessionProps {
  level: LevelData;
  preferences: StudentPreferences;
  onComplete: (result: QuizResult) => void;
  onExit: () => void;
}

const StudentQuizSession: React.FC<StudentQuizSessionProps> = ({ level, preferences, onComplete, onExit }) => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(level.questions[0].timeLimit);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);
  const [sessionCoins, setSessionCoins] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);

  const { theme, mode } = preferences;
  const isDark = theme === 'dark';
  const isExtrovert = mode === 'extrovert';

  const currentQ = level.questions[currentQIndex];
  const progress = ((currentQIndex) / level.questions.length) * 100;

  useEffect(() => {
    if (isPaused || feedback) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused, feedback, currentQIndex]);

  const handleTimeOut = () => {
    setFeedback('wrong');
    setStreak(0);
    playSound('failure');
    setTimeout(nextQuestion, 2000);
  };

  const handleAnswer = (optId: string) => {
    if (feedback) return;
    
    setSelectedOption(optId);
    const isCorrect = currentQ.options.find(o => o.id === optId)?.isCorrect;

    if (isCorrect) {
      setFeedback('correct');
      const timeBonus = Math.floor(timeLeft * 10);
      const streakBonus = streak * 50;
      setScore(s => s + 100 + timeBonus + streakBonus);
      setCorrectCount(c => c + 1);
      setStreak(s => s + 1);
      setSessionCoins(c => c + 10); // 10 coins per correct answer

      playSound('success');
      setTimeout(() => playSound('coin'), 100);

      // Visuals for Extrovert Mode
      if (isExtrovert && navigator.vibrate) navigator.vibrate(50);
      if (isExtrovert && window.confetti) {
        window.confetti({
          particleCount: 30,
          spread: 50,
          origin: { y: 0.8 },
          colors: ['#14b8a6', '#f59e0b']
        });
      }

    } else {
      setFeedback('wrong');
      setStreak(0);
      playSound('failure');
      if (isExtrovert && navigator.vibrate) navigator.vibrate(200);
    }

    setTimeout(nextQuestion, 1500);
  };

  const nextQuestion = () => {
    if (currentQIndex < level.questions.length - 1) {
      const nextQ = level.questions[currentQIndex + 1];
      setCurrentQIndex(p => p + 1);
      setTimeLeft(nextQ.timeLimit);
      setFeedback(null);
      setSelectedOption(null);
    } else {
      finishLevel();
    }
  };

  const finishLevel = () => {
    const percentage = (correctCount / level.questions.length) * 100;
    let stars = 0;
    if (percentage >= 90) stars = 3;
    else if (percentage >= 70) stars = 2;
    else if (percentage >= 50) stars = 1;

    if (stars > 0) {
      playSound('levelUp');
      if (window.confetti) {
        window.confetti({
          particleCount: 150,
          spread: 100,
          origin: { y: 0.6 }
        });
      }
    }

    onComplete({
      score,
      correctCount,
      totalQuestions: level.questions.length,
      stars,
      xpEarned: score,
      coinsEarned: sessionCoins
    });
  };

  // Theme Styles
  const bgClass = isDark ? 'bg-slate-900' : 'bg-slate-100';
  const textClass = isDark ? 'text-white' : 'text-slate-900';
  const cardBg = isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white shadow-xl border border-white';

  return (
    <div className={`min-h-screen ${bgClass} ${textClass} flex flex-col items-center justify-center p-4 relative overflow-hidden transition-colors duration-500`}>
      
      {/* Background Ambience / Feedback Color */}
      <div className={`absolute inset-0 transition-opacity duration-300 ${
        feedback === 'correct' ? (isDark ? 'bg-teal-900/40' : 'bg-teal-50') : 
        feedback === 'wrong' ? (isDark ? 'bg-red-900/40' : 'bg-red-50') : 'opacity-0'
      }`} />

      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10 max-w-5xl mx-auto w-full">
        <button 
          onClick={onExit} 
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-500/10 hover:bg-slate-500/20 font-bold text-xs uppercase tracking-wider transition-colors"
        >
          <X size={14} /> Exit
        </button>
        <div className="flex items-center gap-4">
          <div className="bg-slate-800/80 backdrop-blur px-4 py-1.5 rounded-full font-bold text-amber-400 border border-slate-700/50 shadow-sm flex items-center gap-2">
            <Coins size={14} className="fill-current" /> {sessionCoins}
          </div>
          <div className="bg-slate-800/80 backdrop-blur px-5 py-1.5 rounded-full font-black text-teal-400 border border-slate-700/50 shadow-sm">
            {score} XP
          </div>
        </div>
      </div>

      {/* Streak Indicator */}
      {streak > 1 && (
        <div className={`absolute top-24 flex flex-col items-center z-20 ${isExtrovert ? 'animate-bounce' : ''}`}>
           <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-1 rounded-full font-black text-sm uppercase tracking-widest shadow-lg flex items-center gap-1.5 border-2 border-orange-300">
             <Zap size={14} className="fill-current" /> {streak} Streak
           </div>
        </div>
      )}

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-200/20">
        <div 
          className="h-full bg-gradient-to-r from-teal-400 to-blue-500 transition-all duration-300 ease-out shadow-[0_0_10px_rgba(45,212,191,0.5)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-3xl mt-12">
        
        {/* Timer Bubble */}
        <div className="flex justify-center mb-10 relative">
           <div className={`
             w-20 h-20 rounded-full flex items-center justify-center text-3xl font-black border-[6px] shadow-2xl transition-all relative z-10
             ${timeLeft < 5 ? 'border-red-500 text-red-500 scale-110 animate-pulse bg-red-50' : 'border-teal-500 text-teal-500 bg-white'}
           `}>
             {timeLeft}
           </div>
           {/* Timer shadow ring */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-2 border-white/20 animate-ping opacity-20"></div>
        </div>

        {/* Question */}
        <div className={`${cardBg} p-8 md:p-12 rounded-3xl mb-8 text-center animate-in zoom-in duration-300 shadow-2xl relative overflow-hidden`}>
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 via-blue-500 to-purple-500 opacity-50"></div>
          <h2 className="text-2xl md:text-4xl font-black leading-tight tracking-tight">{currentQ.question}</h2>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {currentQ.options.map((opt, idx) => {
            let statusClass = isDark 
               ? "bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200" 
               : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700 shadow-sm";
            
            // Highlight Logic
            if (feedback && selectedOption === opt.id) {
               if (feedback === 'correct') {
                 statusClass = "bg-teal-500 border-teal-500 text-white transform scale-[1.02] shadow-xl shadow-teal-500/30 ring-2 ring-teal-300 ring-offset-2 ring-offset-slate-900";
               }
               if (feedback === 'wrong') {
                 statusClass = "bg-red-500 border-red-500 text-white transform scale-95 opacity-80";
                 if (isExtrovert) statusClass += " animate-shake";
               }
            } else if (feedback === 'wrong' && opt.isCorrect) {
               statusClass = "bg-teal-500/20 border-teal-500/50 text-teal-400 opacity-100 ring-2 ring-teal-500/50";
            } else if (feedback) {
               statusClass += " opacity-30 grayscale";
            }

            return (
              <button
                key={opt.id}
                onClick={() => handleAnswer(opt.id)}
                disabled={!!feedback}
                className={`
                  p-6 rounded-2xl font-bold text-lg md:text-xl border-b-4 transition-all duration-200
                  ${statusClass}
                  ${!feedback && 'active:scale-95 hover:-translate-y-1'}
                `}
              >
                {opt.text}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StudentQuizSession;