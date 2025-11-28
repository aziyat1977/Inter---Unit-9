import React, { useState, useEffect } from 'react';
import { SLIDES } from './constants';
import SlideCard from './components/SlideCard';
import Controls from './components/Controls';
import KahootGame from './components/KahootGame';
import LessonPlanModal from './components/LessonPlanModal';
import StudentDashboard from './components/StudentDashboard';
import StudentQuizSession from './components/StudentQuizSession';
import { BookOpen, GraduationCap, Users, Gamepad2, ArrowLeft, FileText, ChevronRight } from 'lucide-react';
import { StudentProfile, LevelData, QuizResult } from './types';

type AppMode = 'home' | 'teacher' | 'student' | 'kahoot';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>('home');
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showTranslations, setShowTranslations] = useState(true);
  const [isLessonPlanOpen, setIsLessonPlanOpen] = useState(false);
  
  // Student Gamification State
  const [studentProfile, setStudentProfile] = useState<StudentProfile>({
    name: 'New Student',
    xp: 0,
    coins: 0,
    badges: ['Novice'],
    level: 1,
    streak: 0,
    completedLevels: {},
    preferences: {
      theme: 'dark',
      mode: 'extrovert'
    }
  });
  const [activeLevel, setActiveLevel] = useState<LevelData | null>(null);

  // Reset slide index when mode changes
  useEffect(() => {
    setCurrentSlideIndex(0);
    setShowTranslations(true);
    setIsLessonPlanOpen(false);
    setActiveLevel(null);
  }, [mode]);

  const currentSlide = SLIDES[currentSlideIndex];
  // Improved progress calculation
  const progress = ((currentSlideIndex + 1) / SLIDES.length) * 100;

  // Keyboard navigation for Slides (Teacher Mode)
  useEffect(() => {
    if (mode !== 'teacher') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't navigate if modal is open
      if (isLessonPlanOpen) return;
      
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex, mode, isLessonPlanOpen]);

  const handleNext = () => {
    if (currentSlideIndex < SLIDES.length - 1) {
      setCurrentSlideIndex(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // --- VIEW: KAHOOT ---
  if (mode === 'kahoot') {
    return <KahootGame onExit={() => setMode('home')} />;
  }

  // --- VIEW: ULTRA STUDENT DASHBOARD ---
  if (mode === 'student') {
    if (activeLevel) {
      return (
        <StudentQuizSession 
          level={activeLevel}
          preferences={studentProfile.preferences}
          onExit={() => setActiveLevel(null)}
          onComplete={(result: QuizResult) => {
            // Update profile
            setStudentProfile(prev => {
               const newCompleted = { ...prev.completedLevels };
               // Only update stars if better
               if ((newCompleted[activeLevel.id] || 0) < result.stars) {
                 newCompleted[activeLevel.id] = result.stars;
               }
               
               // Unlock next level if stars > 0 and it was the current max level
               let nextLevel = prev.level;
               if (result.stars > 0 && activeLevel.id === prev.level && prev.level < 30) {
                 nextLevel = prev.level + 1;
               }

               // New Badges logic
               const newBadges = [...prev.badges];
               if (result.stars === 3 && !newBadges.includes('Sharpshooter')) newBadges.push('Sharpshooter');
               if (prev.streak > 5 && !newBadges.includes('Streak')) newBadges.push('Streak');
               if (nextLevel === 30 && !newBadges.includes('Master')) newBadges.push('Master');

               return {
                 ...prev,
                 xp: prev.xp + result.xpEarned,
                 coins: prev.coins + result.coinsEarned,
                 badges: newBadges,
                 streak: prev.streak + (result.stars > 0 ? 1 : 0),
                 completedLevels: newCompleted,
                 level: nextLevel
               };
            });
            setActiveLevel(null);
          }}
        />
      );
    }

    return (
      <StudentDashboard 
        profile={studentProfile} 
        setProfile={setStudentProfile}
        onStartLevel={setActiveLevel}
        onExit={() => setMode('home')}
      />
    );
  }

  // --- VIEW: HOME (Mode Selection) ---
  if (mode === 'home') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 z-0 opacity-40">
           <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
           <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
           <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-6xl w-full z-10 relative">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-block animate-bounce-in">
              <span className="bg-white/50 backdrop-blur border border-white/40 px-4 py-1.5 rounded-full text-indigo-900 font-bold text-xs uppercase tracking-widest shadow-sm">
                Interactive Lesson 9.3
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none bg-clip-text text-transparent bg-gradient-to-r from-indigo-900 to-slate-800">
              Verbs & <br className="hidden md:block" /> Prepositions
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 font-light max-w-2xl mx-auto leading-relaxed">
              Master the art of connecting words in English through an immersive, gamified experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Teacher Card */}
            <button 
              onClick={() => setMode('teacher')}
              className="group relative bg-white/60 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/50 hover:bg-white hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300 text-left flex flex-col overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Users size={100} className="text-indigo-600" />
              </div>
              <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all shadow-inner">
                <Users size={28} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Teacher Mode</h2>
              <p className="text-slate-500 leading-relaxed text-sm mb-6 flex-grow">
                Complete lesson plan, pedagogical notes, and answer keys. Optimized for classroom projection.
              </p>
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform">
                Start Lesson <ChevronRight size={16} />
              </div>
            </button>

            {/* Student Card */}
            <button 
              onClick={() => setMode('student')}
              className="group relative bg-slate-900/90 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-slate-700 hover:bg-slate-900 hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300 text-left flex flex-col overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <GraduationCap size={100} className="text-teal-400" />
              </div>
              <div className="w-14 h-14 bg-teal-500/20 text-teal-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-all shadow-inner border border-teal-500/30">
                <GraduationCap size={28} />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Student Ultra</h2>
              <p className="text-slate-400 leading-relaxed text-sm mb-6 flex-grow">
                Personalized gamified dashboard. Track XP, earn badges, and conquer 30 interactive levels.
              </p>
              <div className="flex items-center gap-2 text-teal-400 font-bold text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform">
                Enter Dashboard <ChevronRight size={16} />
              </div>
            </button>

             {/* Kahoot Card */}
             <button 
              onClick={() => setMode('kahoot')}
              className="group relative bg-gradient-to-br from-purple-600 to-indigo-700 text-white p-8 rounded-3xl shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-[1.02] transition-all duration-300 text-left flex flex-col overflow-hidden"
            >
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-30 transition-opacity">
                <Gamepad2 size={100} className="text-white" />
              </div>
              <div className="w-14 h-14 bg-white/20 text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all shadow-inner border border-white/20">
                <Gamepad2 size={28} />
              </div>
              <h2 className="text-2xl font-bold mb-2">Kahoot! Mode</h2>
              <p className="text-purple-100 leading-relaxed text-sm mb-6 flex-grow">
                High-energy group quizzes. Double points, leaderboards, and sound effects.
              </p>
              <div className="flex items-center gap-2 text-white font-bold text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform">
                Play Now <ChevronRight size={16} />
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW: LESSON (Teacher) ---
  const isTeacher = mode === 'teacher';
  
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Enhanced Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-2 bg-slate-200 z-[60]">
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 relative transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        >
          {/* Glowing Leading Edge */}
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-r from-transparent to-white/50"></div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-4 bg-white rounded-full shadow-lg border-2 border-purple-500"></div>
        </div>
      </div>

      {/* Modern Header */}
      <header className="fixed top-2 left-4 right-4 z-40 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 px-6 py-3 flex items-center justify-between transition-all">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setMode('home')}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors font-bold text-sm uppercase tracking-wide group"
          >
            <div className="p-1.5 bg-slate-100 rounded-lg group-hover:bg-slate-200 transition-colors">
               <ArrowLeft size={16} />
            </div>
            <span className="hidden sm:inline">Menu</span>
          </button>
          <div className="h-6 w-[1px] bg-slate-200 hidden sm:block"></div>
          <div className="flex flex-col">
             <span className="text-[10px] font-black uppercase text-indigo-500 tracking-widest">Lesson 9.3</span>
             <span className="text-sm font-bold text-slate-800">Verbs & Prepositions</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isTeacher && (
            <button 
              onClick={() => setIsLessonPlanOpen(true)}
              className="flex items-center gap-2 bg-indigo-50 text-indigo-600 border border-indigo-100 px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wide hover:bg-indigo-100 transition-colors"
            >
              <FileText size={16} />
              <span className="hidden md:inline">Lesson Plan</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area with Padding for fixed header/footer */}
      <main className="flex-grow flex items-center justify-center p-4 md:p-6 pt-24 pb-28">
        <SlideCard 
          slide={currentSlide} 
          showTranslations={showTranslations} 
          mode="teacher"
        />
      </main>

      {/* Controls */}
      <Controls 
        currentSlide={currentSlideIndex}
        totalSlides={SLIDES.length}
        onNext={handleNext}
        onPrev={handlePrev}
        showTranslations={showTranslations}
        onToggleTranslations={() => setShowTranslations(prev => !prev)}
      />

      {/* Lesson Plan Modal */}
      {isTeacher && (
        <LessonPlanModal 
          isOpen={isLessonPlanOpen} 
          onClose={() => setIsLessonPlanOpen(false)} 
        />
      )}
    </div>
  );
};

export default App;