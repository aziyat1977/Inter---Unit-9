import React from 'react';
import { ChevronLeft, ChevronRight, Globe, Keyboard } from 'lucide-react';

interface ControlsProps {
  currentSlide: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
  showTranslations: boolean;
  onToggleTranslations: () => void;
}

const Controls: React.FC<ControlsProps> = ({
  currentSlide,
  totalSlides,
  onNext,
  onPrev,
  showTranslations,
  onToggleTranslations,
}) => {
  const isFirst = currentSlide === 0;
  const isLast = currentSlide === totalSlides - 1;

  return (
    <div className="fixed bottom-6 left-0 right-0 flex justify-center z-50 pointer-events-none">
      <div className="bg-white/90 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-2 flex items-center gap-2 pointer-events-auto transform transition-all hover:scale-105 duration-300 ring-1 ring-black/5">
        
        {/* Previous Button */}
        <div className="group relative">
          <button
            onClick={onPrev}
            disabled={isFirst}
            className={`
              p-3 rounded-xl flex items-center justify-center transition-all duration-200
              ${isFirst 
                ? 'opacity-30 cursor-not-allowed text-slate-400' 
                : 'hover:bg-slate-100 text-slate-700 active:scale-95'
              }
            `}
            aria-label="Previous Slide"
          >
            <ChevronLeft size={24} />
          </button>
          {!isFirst && (
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black/80 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Left Arrow
            </div>
          )}
        </div>

        {/* Slide Counter */}
        <div className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-bold text-slate-600 font-mono min-w-[80px] text-center shadow-inner">
          {currentSlide + 1} <span className="text-slate-400 mx-1">/</span> {totalSlides}
        </div>

        {/* Next Button */}
        <div className="group relative">
          <button
            onClick={onNext}
            disabled={isLast}
            className={`
              p-3 rounded-xl flex items-center justify-center transition-all duration-200
              ${isLast 
                ? 'opacity-30 cursor-not-allowed text-slate-400' 
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 active:scale-95'
              }
            `}
            aria-label="Next Slide"
          >
            <ChevronRight size={24} />
          </button>
          {!isLast && (
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black/80 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Right Arrow
            </div>
          )}
        </div>

        <div className="w-[1px] h-8 bg-slate-200 mx-1"></div>

        {/* Translation Toggle */}
        <button
          onClick={onToggleTranslations}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200
            ${showTranslations 
              ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
              : 'text-slate-500 hover:bg-slate-100'
            }
          `}
        >
          <Globe size={18} />
          <span className="hidden sm:inline">{showTranslations ? 'ON' : 'OFF'}</span>
        </button>
        
        {/* Helper Hint */}
        <div className="hidden lg:flex items-center gap-1.5 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-l border-slate-200 ml-1">
          <Keyboard size={14} />
          <span>Nav enabled</span>
        </div>
      </div>
    </div>
  );
};

export default Controls;