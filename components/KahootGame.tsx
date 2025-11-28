import React, { useState, useEffect } from 'react';
import { QuizQuestion, KahootQuizSet } from '../types';
import { KAHOOT_SETS } from '../quizContent';
import { Triangle, Circle, Square, Diamond, Trophy, Timer, Zap, Grid, Play, Check, CheckCircle } from 'lucide-react';
import { playSound } from '../utils/audio';

interface KahootGameProps {
  onExit: () => void;
}

const KahootGame: React.FC<KahootGameProps> = ({ onExit }) => {
  const [gameState, setGameState] = useState<'lobby' | 'playing' | 'feedback' | 'end'>('lobby');
  const [selectedQuizId, setSelectedQuizId] = useState<string | null>(null);
  const [currentQuiz, setCurrentQuiz] = useState<KahootQuizSet | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [nickname, setNickname] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [lastPoints, setLastPoints] = useState(0);

  const currentQuestion = currentQuiz ? currentQuiz.questions[currentQuestionIndex] : null;
  const isDoublePoints = currentQuestion?.pointsMultiplier === 2;

  // Timer Effect
  useEffect(() => {
    let timer: number;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
        if (timeLeft <= 5) playSound('click'); 
      }, 1000);
    } else if (gameState === 'playing' && timeLeft === 0) {
      handleAnswerTimeOut();
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  const startGame = () => {
    if (!nickname.trim() || !selectedQuizId) return;
    const quiz = KAHOOT_SETS.find(q => q.id === selectedQuizId);
    if (quiz) {
      setCurrentQuiz(quiz);
      setScore(0);
      setCurrentQuestionIndex(0);
      loadQuestion(quiz, 0);
      playSound('success');
    }
  };

  const loadQuestion = (quiz: KahootQuizSet, index: number) => {
    if (index >= quiz.questions.length) {
      playSound('levelUp');
      setGameState('end');
      if (window.confetti) {
        window.confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
      }
      return;
    }
    setSelectedOption(null);
    setCurrentQuestionIndex(index);
    setTimeLeft(quiz.questions[index].timeLimit);
    setGameState('playing');
  };

  const handleAnswer = (optionId: string) => {
    if (gameState !== 'playing' || !currentQuestion) return;
    setSelectedOption(optionId);
    setGameState('feedback');

    const isCorrect = currentQuestion.options.find(opt => opt.id === optionId)?.isCorrect;
    if (isCorrect) {
      // Base: 1000. Time Bonus: up to 1000. Multiplier: x1 or x2
      const base = 1000;
      const timeBonus = Math.floor((timeLeft / currentQuestion.timeLimit) * 1000);
      const mult = currentQuestion.pointsMultiplier || 1;
      const points = (base + timeBonus) * mult;
      
      setLastPoints(points);
      setScore(prev => prev + points);
      playSound('success');
    } else {
      setLastPoints(0);
      playSound('failure');
    }
  };

  const handleAnswerTimeOut = () => {
    setSelectedOption(null);
    setLastPoints(0);
    setGameState('feedback');
    playSound('failure');
  };

  const nextQuestion = () => {
    if (currentQuiz) {
      loadQuestion(currentQuiz, currentQuestionIndex + 1);
    }
  };

  // Shapes & Colors
  const getShape = (index: number) => {
    switch (index) {
      case 0: return <Triangle className="fill-current w-8 h-8 md:w-12 md:h-12" />;
      case 1: return <Diamond className="fill-current w-8 h-8 md:w-12 md:h-12" />;
      case 2: return <Circle className="fill-current w-8 h-8 md:w-12 md:h-12" />;
      case 3: return <Square className="fill-current w-8 h-8 md:w-12 md:h-12" />;
      default: return null;
    }
  };

  const getColor = (index: number) => {
    switch (index) {
      case 0: return 'bg-[#FF3355] hover:bg-[#E62E4D] shadow-[0_6px_0_#BF2239]';
      case 1: return 'bg-[#45A3E5] hover:bg-[#3E92CD] shadow-[0_6px_0_#2D6DA8]';
      case 2: return 'bg-[#FFC00A] hover:bg-[#E5AC09] shadow-[0_6px_0_#BF9007]';
      case 3: return 'bg-[#66BF39] hover:bg-[#5CAB33] shadow-[0_6px_0_#4D8F2A]';
      default: return 'bg-gray-500';
    }
  };

  // --- RENDER STATES ---

  if (gameState === 'lobby') {
    return (
      <div className="min-h-screen bg-[#46178F] flex flex-col items-center p-4 text-white overflow-y-auto">
        <div className="w-full max-w-6xl space-y-8 py-8 animate-in fade-in slide-in-from-bottom-8 duration-500">
          <div className="text-center space-y-2">
            <h1 className="text-6xl font-black tracking-tight drop-shadow-[0_4px_0_rgba(0,0,0,0.5)] italic">KAHOOT! <span className="text-4xl not-italic font-bold opacity-80">MODE</span></h1>
            <p className="text-purple-200 text-xl font-medium">Choose your challenge</p>
          </div>

          <div className="bg-white text-gray-900 p-8 rounded-3xl shadow-2xl max-w-xl mx-auto transform hover:-translate-y-1 transition-transform duration-300">
            <label className="block text-sm font-black uppercase tracking-wide text-gray-400 mb-2">Enter Nickname</label>
            <input 
              type="text" 
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="w-full px-4 py-4 rounded-xl border-b-4 border-gray-300 focus:border-[#46178F] outline-none text-2xl font-black bg-gray-50 transition-colors"
              placeholder="e.g. Master Mind"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {KAHOOT_SETS.map((quiz) => (
              <button
                key={quiz.id}
                onClick={() => { setSelectedQuizId(quiz.id); playSound('click'); }}
                className={`
                  p-6 rounded-2xl border-b-8 text-left transition-all relative overflow-hidden group h-full flex flex-col
                  ${selectedQuizId === quiz.id 
                    ? 'bg-[#864CBF] border-[#653394] text-white shadow-xl scale-105 z-10' 
                    : 'bg-white border-gray-200 hover:border-purple-200 text-gray-800 hover:-translate-y-1'
                  }
                `}
              >
                {selectedQuizId === quiz.id && <div className="absolute top-3 right-3 bg-green-400 text-white rounded-full p-1 shadow-sm"><Check size={16} strokeWidth={4} /></div>}
                
                <div className="mb-auto">
                  <h3 className="font-black text-xl mb-2 leading-tight">{quiz.title}</h3>
                  <p className={`text-sm font-medium ${selectedQuizId === quiz.id ? 'text-purple-200' : 'text-gray-500'}`}>{quiz.description}</p>
                </div>
                
                <div className={`mt-4 pt-4 border-t flex items-center gap-2 text-xs font-black uppercase tracking-wider ${selectedQuizId === quiz.id ? 'border-purple-500/30' : 'border-gray-100'}`}>
                   <Grid size={14} /> {quiz.questions.length} Questions
                </div>
              </button>
            ))}
          </div>

          <div className="fixed bottom-0 left-0 right-0 p-4 bg-[#25076B]/90 backdrop-blur-lg border-t border-[#46178F] flex justify-center gap-4 z-50 shadow-2xl">
             <button onClick={onExit} className="px-8 py-3 rounded-full font-bold text-white hover:bg-white/10 transition-colors">
               Cancel
             </button>
             <button 
              onClick={startGame}
              disabled={!nickname || !selectedQuizId}
              className={`
                px-16 py-4 rounded-full font-black text-2xl shadow-[0_6px_0_rgba(0,0,0,0.2)] transition-all transform active:translate-y-1 active:shadow-none
                ${nickname && selectedQuizId 
                  ? 'bg-[#26890C] hover:bg-[#1E6B0A] text-white hover:scale-105' 
                  : 'bg-gray-500 text-gray-300 cursor-not-allowed'
                }
              `}
             >
               Start Game
             </button>
          </div>
          <div className="h-24"></div> {/* Spacer */}
        </div>
      </div>
    );
  }

  if (gameState === 'end') {
    return (
      <div className="min-h-screen bg-[#46178F] flex flex-col items-center justify-center p-4 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 animate-pulse"></div>
        <div className="text-center space-y-8 animate-bounce-in z-10 relative">
          <Trophy size={120} className="mx-auto text-yellow-400 drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] rotate-[-10deg]" />
          <h1 className="text-7xl font-black italic drop-shadow-md">PODIUM</h1>
          
          <div className="bg-white text-gray-900 p-12 rounded-[2rem] shadow-2xl border-b-[12px] border-gray-200 min-w-[340px] transform hover:scale-105 transition-transform duration-500">
            <p className="text-2xl text-gray-400 font-bold mb-4 uppercase tracking-wider">{nickname}</p>
            <div className="text-8xl font-black text-[#46178F] mb-2">{score}</div>
            <div className="bg-[#46178F] text-white inline-block px-4 py-1 rounded-full text-sm font-black uppercase tracking-widest">Total Points</div>
          </div>

          <button 
            onClick={onExit} 
            className="px-12 py-5 bg-gray-900 text-white font-black rounded-full shadow-xl hover:bg-black transition-all hover:scale-105"
          >
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans overflow-hidden">
      {/* Top Bar */}
      <div className="bg-white px-6 py-4 flex justify-between items-center shadow-sm z-20 border-b border-gray-200">
        <div className="flex items-center gap-4">
           <div className="bg-purple-100 text-purple-700 px-4 py-1.5 rounded-full text-xl font-black tracking-wide">
             {currentQuestionIndex + 1}<span className="text-purple-300 mx-1">/</span>{currentQuiz?.questions.length}
           </div>
        </div>
        <div className="bg-gray-900 text-white px-6 py-2 rounded-lg font-black text-2xl tracking-tighter shadow-md">
          {score}
        </div>
      </div>

      {/* Main Game Area */}
      <div className="flex-grow flex flex-col items-center justify-center p-4 max-w-7xl mx-auto w-full relative">
        
        {/* Question Card */}
        <div className="w-full bg-white p-8 md:p-20 rounded-2xl shadow-xl text-center mb-6 relative overflow-visible border border-gray-100">
          {/* Double Points Indicator */}
          {isDoublePoints && (
            <div className="absolute -top-4 right-8 bg-yellow-400 text-yellow-900 px-6 py-2 rounded-lg font-black text-sm uppercase flex items-center gap-2 shadow-lg animate-bounce border-2 border-yellow-200 rotate-2">
              <Zap size={18} fill="currentColor" /> Double Points
            </div>
          )}
          
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">{currentQuestion?.question}</h2>
        </div>

        {/* Timer Bar */}
        <div className="w-full h-3 bg-gray-200 rounded-full mb-8 overflow-hidden">
          <div 
             className="h-full bg-purple-600 transition-all duration-1000 linear"
             style={{ width: `${(timeLeft / (currentQuestion?.timeLimit || 20)) * 100}%` }}
          ></div>
        </div>

        {/* Feedback Overlay */}
        {gameState === 'feedback' && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center backdrop-blur-md bg-black/60 rounded-3xl animate-in fade-in duration-200">
             {selectedOption && currentQuestion?.options.find(o => o.id === selectedOption)?.isCorrect ? (
               <div className="text-center animate-bounce-in bg-white p-12 rounded-3xl shadow-2xl">
                 <h2 className="text-6xl font-black mb-4 text-[#26890C]">Correct!</h2>
                 
                 <div className="bg-gray-900 p-8 rounded-2xl min-w-[240px] transform rotate-2">
                   <div className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Points Earned</div>
                   <div className="text-6xl font-black text-white">+{lastPoints}</div>
                 </div>
               </div>
             ) : (
                <div className="text-center animate-shake bg-white p-12 rounded-3xl shadow-2xl max-w-2xl mx-4">
                  <h2 className="text-6xl font-black mb-6 text-[#FF3355]">Wrong</h2>
                  <div className="bg-gray-100 p-6 rounded-2xl">
                    <p className="text-lg text-gray-500 font-bold uppercase mb-2">The correct answer was</p>
                    <p className="text-3xl font-black text-[#26890C]">{currentQuestion?.options.find(o => o.isCorrect)?.text}</p>
                  </div>
                </div>
             )}
             <button 
                onClick={nextQuestion}
                className="mt-8 px-12 py-4 bg-[#46178F] text-white font-black text-2xl rounded-xl shadow-[0_6px_0_#25076B] hover:scale-105 active:translate-y-1 active:shadow-none transition-all"
             >
               Next
             </button>
          </div>
        )}

        {/* Options Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion?.options.map((option, idx) => (
            <button
              key={option.id}
              onClick={() => handleAnswer(option.id)}
              disabled={gameState !== 'playing'}
              className={`
                ${getColor(idx)} h-28 md:h-36 rounded-xl flex items-center p-6 text-white 
                transition-all active:translate-y-1 active:shadow-none relative overflow-hidden group
              `}
            >
              <div className="bg-black/20 w-14 h-14 md:w-16 md:h-16 rounded-lg flex items-center justify-center mr-6 shrink-0 group-hover:scale-110 transition-transform">
                {getShape(idx)}
              </div>
              <span className="text-2xl md:text-3xl font-bold text-left leading-tight drop-shadow-md">{option.text}</span>
            </button>
          ))}
        </div>
      </div>
      
      <button onClick={onExit} className="absolute bottom-4 left-4 text-gray-400 hover:text-gray-600 text-xs font-bold uppercase tracking-widest z-30">
        Quit Game
      </button>
    </div>
  );
};

export default KahootGame;