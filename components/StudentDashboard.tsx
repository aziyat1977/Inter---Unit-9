import React, { useState } from 'react';
import { Trophy, Star, Lock, Play, Zap, User, Sun, Moon, Volume2, VolumeX, List, Map, Shield, Coins, Award } from 'lucide-react';
import { STUDENT_LEVELS } from '../quizContent';
import { StudentProfile, LevelData } from '../types';
import { playSound } from '../utils/audio';

interface StudentDashboardProps {
  profile: StudentProfile;
  setProfile: (p: StudentProfile) => void;
  onStartLevel: (level: LevelData) => void;
  onExit: () => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ profile, setProfile, onStartLevel, onExit }) => {
  const [nameInput, setNameInput] = useState(profile.name);
  const [isEditingName, setIsEditingName] = useState(!profile.name);
  const [viewMode, setViewMode] = useState<'map' | 'checklist'>('map');

  const { theme, mode } = profile.preferences;
  const isDark = theme === 'dark';

  const handleNameSave = () => {
    if (nameInput.trim()) {
      setProfile({ ...profile, name: nameInput });
      setIsEditingName(false);
      playSound('success');
    }
  };

  const toggleTheme = () => {
    setProfile({
      ...profile,
      preferences: { ...profile.preferences, theme: isDark ? 'light' : 'dark' }
    });
    playSound('click');
  };

  const toggleMode = () => {
    setProfile({
      ...profile,
      preferences: { ...profile.preferences, mode: mode === 'introvert' ? 'extrovert' : 'introvert' }
    });
    playSound('click');
  };

  // Styles based on theme
  const bgClass = isDark ? 'bg-slate-900' : 'bg-slate-50';
  const textClass = isDark ? 'text-white' : 'text-slate-900';
  const cardBg = isDark ? 'bg-slate-800' : 'bg-white';
  const borderColor = isDark ? 'border-slate-700' : 'border-slate-200';

  return (
    <div className={`min-h-screen ${bgClass} ${textClass} font-sans selection:bg-teal-500 selection:text-white transition-colors duration-300 overflow-x-hidden`}>
      {/* Top Bar */}
      <div className={`sticky top-0 z-30 ${isDark ? 'bg-slate-900/90' : 'bg-white/90'} backdrop-blur border-b ${borderColor} p-4 shadow-sm`}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button onClick={onExit} className={`px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors ${isDark ? 'bg-slate-800 hover:bg-slate-700 text-slate-400' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'}`}>
              ← Menu
            </button>
            <div className={`h-8 w-[1px] ${isDark ? 'bg-slate-700' : 'bg-slate-200'} hidden md:block`}></div>
            
            {/* Name Editor */}
            {isEditingName ? (
              <div className="flex gap-2">
                <input 
                  autoFocus
                  type="text" 
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className={`${isDark ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-900'} border-2 border-teal-500 rounded-lg px-3 py-1.5 outline-none font-bold`}
                  placeholder="Enter Name"
                />
                <button onClick={handleNameSave} className="bg-teal-500 px-4 rounded-lg font-bold text-white hover:bg-teal-400 shadow-lg shadow-teal-500/20">OK</button>
              </div>
            ) : (
              <div onClick={() => setIsEditingName(true)} className={`flex items-center gap-3 cursor-pointer hover:opacity-80 px-2 py-1 rounded transition-all`}>
                <div className="relative">
                  <div className="bg-gradient-to-tr from-teal-400 to-emerald-500 w-10 h-10 rounded-xl flex items-center justify-center font-black text-slate-900 shadow-lg shadow-teal-500/20 text-xl transform rotate-3">
                    {profile.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-yellow-400 text-[10px] font-black text-yellow-900 px-1.5 rounded-full border border-yellow-500">
                    {profile.level}
                  </div>
                </div>
                <div className="flex flex-col">
                   <span className="font-bold text-lg leading-tight">{profile.name}</span>
                   <span className="text-[10px] font-bold uppercase tracking-wider opacity-50">Student Profile</span>
                </div>
              </div>
            )}
          </div>

          {/* Stats & Toggles */}
          <div className="flex gap-4 md:gap-8 items-center w-full md:w-auto justify-around md:justify-end">
             <div className="flex items-center gap-3 bg-slate-800/50 p-1.5 pr-4 rounded-full border border-slate-700/50">
               <div className="bg-yellow-500/20 p-2 rounded-full text-yellow-500">
                 <Coins size={16} />
               </div>
               <div className="flex flex-col">
                 <span className="text-[10px] text-slate-400 font-bold uppercase leading-none">Coins</span>
                 <span className="text-sm font-black text-white leading-none">{profile.coins}</span>
               </div>
             </div>
             
             <div className="flex items-center gap-3 bg-slate-800/50 p-1.5 pr-4 rounded-full border border-slate-700/50">
               <div className="bg-indigo-500/20 p-2 rounded-full text-indigo-400">
                 <Zap size={16} />
               </div>
               <div className="flex flex-col">
                 <span className="text-[10px] text-slate-400 font-bold uppercase leading-none">XP</span>
                 <span className="text-sm font-black text-white leading-none">{profile.xp}</span>
               </div>
             </div>

             <div className={`h-8 w-[1px] ${isDark ? 'bg-slate-700' : 'bg-slate-200'}`}></div>

             {/* Toggles */}
             <div className="flex items-center gap-2">
                <button 
                  onClick={toggleTheme}
                  className={`p-2.5 rounded-xl ${isDark ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-slate-200 text-orange-500 hover:bg-slate-300'} transition-all`}
                >
                  {isDark ? <Moon size={18} /> : <Sun size={18} />}
                </button>
                <button 
                  onClick={toggleMode}
                  className={`p-2.5 rounded-xl ${mode === 'extrovert' ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30' : 'bg-teal-600 text-white shadow-lg shadow-teal-500/30'} transition-all`}
                >
                  {mode === 'extrovert' ? <Zap size={18} /> : <Volume2 size={18} />}
                </button>
             </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto p-4 md:p-8 pb-32">
        
        {/* Header Section */}
        <div className="text-center mb-12 relative">
          <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 via-blue-500 to-indigo-500">
              MISSION CONTROL
            </span>
          </h1>
          
          {/* Badges Display */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
             {['Novice', 'Streak', 'Master', 'Sharpshooter'].map((badge) => {
               const hasBadge = profile.badges.includes(badge);
               return (
                 <div key={badge} className={`
                    flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold border-2 transition-all duration-300
                    ${hasBadge 
                      ? 'bg-gradient-to-br from-yellow-500/10 to-orange-500/10 text-yellow-600 border-yellow-500/30 scale-105 shadow-lg shadow-yellow-500/10' 
                      : 'bg-slate-500/5 text-slate-400 border-slate-500/10 grayscale opacity-60'
                    }
                 `}>
                   <Award size={16} className={hasBadge ? "text-yellow-500" : ""} />
                   <span className="uppercase tracking-wider">{badge}</span>
                 </div>
               )
             })}
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center mb-12">
          <div className={`flex p-1.5 rounded-xl ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-slate-200'}`}>
            <button 
              onClick={() => { setViewMode('map'); playSound('click'); }}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-black text-sm uppercase tracking-wide transition-all ${viewMode === 'map' ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/20' : 'text-slate-500 hover:text-slate-400'}`}
            >
              <Map size={16} /> Level Map
            </button>
            <button 
              onClick={() => { setViewMode('checklist'); playSound('click'); }}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-black text-sm uppercase tracking-wide transition-all ${viewMode === 'checklist' ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/20' : 'text-slate-500 hover:text-slate-400'}`}
            >
              <List size={16} /> Checklist
            </button>
          </div>
        </div>

        {/* --- MAP VIEW --- */}
        {viewMode === 'map' && (
          <div className="space-y-8 relative max-w-2xl mx-auto">
            {/* Connecting Line */}
            <div className={`absolute left-8 md:left-1/2 top-0 bottom-0 w-1.5 -translate-x-1/2 rounded-full ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}></div>

            {STUDENT_LEVELS.map((level, index) => {
              const isLocked = level.id > profile.level;
              const stars = profile.completedLevels[level.id] || 0;
              const isNext = level.id === profile.level;
              const isCompleted = stars > 0;

              return (
                <div key={level.id} className={`relative flex items-center md:justify-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Node on line */}
                  <div className={`
                    absolute left-8 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full border-4 z-20
                    ${isCompleted ? 'bg-teal-500 border-teal-200' : isNext ? 'bg-white border-teal-500 animate-pulse' : 'bg-slate-700 border-slate-600'}
                  `}></div>

                  <div 
                    className={`
                      relative z-10 w-full md:w-[280px] group transition-all duration-300 transform ml-16 md:ml-0
                      ${isLocked ? 'opacity-50 grayscale' : 'hover:scale-105 cursor-pointer'}
                      ${isNext ? 'scale-105' : ''}
                    `}
                    onClick={() => {
                      if (!isLocked) {
                        playSound('click');
                        onStartLevel(level);
                      }
                    }}
                  >
                    <div className={`
                      rounded-2xl p-5 border-2 flex flex-col gap-3 shadow-xl relative overflow-hidden
                      ${cardBg}
                      ${isLocked ? borderColor : `border-teal-500/30 hover:border-teal-500`}
                      ${isNext ? 'ring-4 ring-teal-500/20 border-teal-500' : ''}
                    `}
                    >
                      {/* Level Number Badge */}
                      <div className="flex justify-between items-start">
                        <div className={`
                          w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg shadow-inner
                          ${isLocked ? 'bg-slate-700 text-slate-500' : 'bg-gradient-to-br from-teal-400 to-teal-600 text-white'}
                        `}>
                          {isLocked ? <Lock size={16} /> : level.id}
                        </div>
                        
                        {!isLocked && (
                          <div className="flex gap-0.5">
                            {[1, 2, 3].map(s => (
                              <Star key={s} size={14} className={`${s <= stars ? 'text-yellow-400 fill-current drop-shadow-sm' : 'text-slate-400/20'}`} />
                            ))}
                          </div>
                        )}
                      </div>

                      <div>
                        <div className="text-[10px] font-black uppercase tracking-widest opacity-50 mb-1">{level.topic}</div>
                        <h3 className={`font-bold text-base leading-tight ${textClass}`}>{level.title}</h3>
                      </div>

                      {isNext && (
                         <div className="absolute right-0 bottom-0 p-2 opacity-10">
                           <Play size={60} />
                         </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* --- CHECKLIST VIEW --- */}
        {viewMode === 'checklist' && (
          <div className={`rounded-3xl overflow-hidden border ${borderColor} ${cardBg} shadow-2xl`}>
            {STUDENT_LEVELS.map((level, idx) => {
               const isLocked = level.id > profile.level;
               const stars = profile.completedLevels[level.id] || 0;
               const isCompleted = stars > 0;
               const isNext = level.id === profile.level;

               return (
                 <div 
                    key={level.id}
                    onClick={() => !isLocked && onStartLevel(level)}
                    className={`
                      p-5 border-b ${borderColor} flex items-center justify-between transition-all group
                      ${isLocked ? 'opacity-40 cursor-not-allowed bg-slate-500/5' : 'cursor-pointer hover:bg-teal-500/5'}
                      ${isNext ? 'bg-teal-500/10' : ''}
                    `}
                 >
                   <div className="flex items-center gap-5">
                     <div className={`
                       w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-black shrink-0 transition-transform group-hover:scale-110
                       ${isCompleted ? 'bg-green-500 text-white shadow-lg shadow-green-500/30' : isLocked ? 'bg-slate-700 text-slate-500' : 'bg-teal-100 text-teal-600'}
                     `}>
                        {isCompleted ? <Trophy size={20} /> : level.id}
                     </div>
                     <div>
                       <div className={`font-bold ${textClass} text-lg mb-0.5`}>{level.topic}</div>
                       <div className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-2">
                         <span className={isCompleted ? "text-green-500" : ""}>{level.title}</span>
                         <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                         <span>{level.questions.length} Qs</span>
                       </div>
                     </div>
                   </div>

                   <div className="flex items-center gap-4">
                     {!isLocked && (
                       <div className="flex gap-1 bg-slate-900/10 p-1 rounded-lg">
                         {[1, 2, 3].map(s => (
                           <Star key={s} size={16} className={`${s <= stars ? 'text-yellow-500 fill-current' : 'text-slate-400/30'}`} />
                         ))}
                       </div>
                     )}
                     {isLocked && <Lock size={20} className="text-slate-500" />}
                     {isNext && (
                       <button className="px-5 py-2 bg-teal-500 text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-lg shadow-teal-500/30 hover:bg-teal-400 transition-all transform hover:scale-105 flex items-center gap-2">
                         <Play size={12} fill="currentColor" /> Play
                       </button>
                     )}
                   </div>
                 </div>
               )
            })}
          </div>
        )}

      </div>
    </div>
  );
};

export default StudentDashboard;