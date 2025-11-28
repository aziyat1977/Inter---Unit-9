import React from 'react';
import { SlideData, contentItem } from '../types';
import { Globe, Lightbulb, PenTool, Hash, Info } from 'lucide-react';
import InteractiveGapFill from './InteractiveGapFill';

interface SlideCardProps {
  slide: SlideData;
  showTranslations: boolean;
  mode: 'teacher' | 'student';
}

const SlideCard: React.FC<SlideCardProps> = ({ slide, showTranslations, mode }) => {
  const renderContentItem = (item: contentItem, index: number) => {
    // Student Mode: Filter out Teacher Actions/Notes
    if (mode === 'student' && item.type === 'note') {
       if (item.label?.includes('Teacher Action') || item.label?.includes('Board Focus')) {
         return null;
       }
    }

    const animationDelay = `${index * 100}ms`;

    switch (item.type) {
      case 'gap-fill':
        return (
          <div key={index} className="mb-8 animate-in slide-in-from-bottom-4 fade-in duration-500" style={{ animationDelay }}>
            <InteractiveGapFill data={item} />
          </div>
        );
      case 'heading':
        return (
          <div key={index} className="mb-8 animate-in slide-in-from-bottom-4 fade-in duration-500" style={{ animationDelay }}>
            <div className="flex items-center gap-2 mb-2">
              <span className="h-1 w-8 bg-indigo-500 rounded-full"></span>
              {item.label && <span className="text-xs font-bold uppercase tracking-widest text-indigo-500">{item.label}</span>}
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">{item.en}</h1>
            {showTranslations && (
              <div className="mt-4 pl-4 border-l-4 border-indigo-100 space-y-2">
                {item.ru && <p className="text-lg text-slate-600 font-serif italic"><span className="not-italic text-xs font-bold text-indigo-400 bg-indigo-50 px-1 py-0.5 rounded mr-2 align-middle">RU</span>{item.ru}</p>}
                {item.uz && <p className="text-lg text-slate-600 font-serif italic"><span className="not-italic text-xs font-bold text-emerald-400 bg-emerald-50 px-1 py-0.5 rounded mr-2 align-middle">UZ</span>{item.uz}</p>}
              </div>
            )}
          </div>
        );
      case 'subheading':
        return (
          <div key={index} className="mb-8 animate-in slide-in-from-bottom-4 fade-in duration-500" style={{ animationDelay }}>
            {item.label && <div className="text-xs font-bold uppercase tracking-widest text-blue-500 mb-1">{item.label}</div>}
            <h2 className="text-3xl font-bold text-slate-800">{item.en}</h2>
            {showTranslations && (
               <div className="mt-2 space-y-1 opacity-80">
               {item.ru && <p className="text-base text-slate-500 font-serif"><span className="text-[10px] font-bold text-slate-400 mr-2 uppercase">ru</span>{item.ru}</p>}
               {item.uz && <p className="text-base text-slate-500 font-serif"><span className="text-[10px] font-bold text-slate-400 mr-2 uppercase">uz</span>{item.uz}</p>}
             </div>
            )}
          </div>
        );
      case 'list':
        return (
          <div key={index} className="mb-6 group animate-in slide-in-from-bottom-4 fade-in duration-500" style={{ animationDelay }}>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all duration-300">
              {item.label && <span className="text-xs font-black uppercase tracking-widest text-teal-600 mb-3 block flex items-center gap-1"><Hash size={12}/>{item.label}</span>}
              <div className="text-xl text-slate-800 font-medium leading-relaxed">{item.en}</div>
              {showTranslations && (
                <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-1 gap-2">
                  {item.ru && <div className="flex gap-3 text-slate-600 font-serif"><span className="shrink-0 text-xs font-bold bg-slate-200 text-slate-500 px-1.5 py-0.5 rounded h-fit mt-1">RU</span>{item.ru}</div>}
                  {item.uz && <div className="flex gap-3 text-slate-600 font-serif"><span className="shrink-0 text-xs font-bold bg-slate-200 text-slate-500 px-1.5 py-0.5 rounded h-fit mt-1">UZ</span>{item.uz}</div>}
                </div>
              )}
            </div>
          </div>
        );
      case 'note':
        // Teacher specific notes get a "Sticky Note" look
        const isTeacherAction = item.label?.includes('Teacher Action') || item.label?.includes('Board Focus');
        
        if (isTeacherAction) {
          return (
            <div key={index} className="mb-6 transform -rotate-1 hover:rotate-0 transition-transform duration-300 animate-in slide-in-from-bottom-4 fade-in duration-500" style={{ animationDelay }}>
              <div className="bg-yellow-100 p-6 rounded-sm shadow-md border-l-4 border-yellow-400 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-8 h-8 bg-yellow-200/50 rounded-bl-xl"></div>
                <div className="flex items-center gap-2 text-yellow-800 font-black text-xs uppercase tracking-widest mb-2">
                  <Lightbulb size={14} /> Teacher Note
                </div>
                <p className="text-yellow-900 font-medium font-handwriting text-lg">{item.en}</p>
              </div>
            </div>
          );
        }

        // Standard Context/Warmup Notes
        return (
          <div key={index} className="mb-6 animate-in slide-in-from-bottom-4 fade-in duration-500" style={{ animationDelay }}>
            <div className="bg-gradient-to-r from-indigo-50 to-white p-6 rounded-2xl border border-indigo-100 flex gap-4">
              <div className="shrink-0 pt-1 text-indigo-400">
                <Info size={24} />
              </div>
              <div className="flex-grow">
                 {item.label && <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-1 block">{item.label}</span>}
                 <p className="text-lg text-slate-700 italic">{item.en}</p>
                 {showTranslations && (
                  <div className="mt-3 space-y-1">
                    {item.ru && <p className="text-sm text-slate-500 font-serif border-l-2 border-indigo-200 pl-2">{item.ru}</p>}
                    {item.uz && <p className="text-sm text-slate-500 font-serif border-l-2 border-indigo-200 pl-2">{item.uz}</p>}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      default: // text
        return (
          <div key={index} className="mb-6 animate-in slide-in-from-bottom-4 fade-in duration-500" style={{ animationDelay }}>
             {item.label && <span className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 block">{item.label}</span>}
            <p className="text-xl text-slate-800 leading-loose">{item.en}</p>
            {showTranslations && (
              <div className="mt-3 pl-4 border-l-2 border-slate-200 space-y-1">
                {item.ru && <p className="text-base text-slate-500 font-serif">{item.ru}</p>}
                {item.uz && <p className="text-base text-slate-500 font-serif">{item.uz}</p>}
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col h-full">
      {/* Slide Card */}
      <div className="bg-white rounded-3xl shadow-2xl border border-white/50 overflow-hidden flex flex-col h-full relative ring-1 ring-black/5">
        
        {/* Header Strip */}
        <div className={`
          h-2 w-full
          ${mode === 'teacher' ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500' : 'bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400'}
        `}></div>

        {/* Card Content Header */}
        <div className="px-8 pt-8 pb-4 flex justify-between items-end border-b border-slate-100 bg-slate-50/50">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${mode === 'teacher' ? 'bg-indigo-100 text-indigo-600' : 'bg-teal-100 text-teal-600'}`}>
                {mode === 'teacher' ? 'Instructional Mode' : 'Student View'}
              </span>
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Slide {slide.id}</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 truncate">{slide.title}</h2>
          </div>
          <div className="hidden md:block">
            {!showTranslations && (
              <div className="flex items-center gap-1.5 text-slate-400 text-xs font-bold uppercase tracking-wider bg-white px-3 py-1.5 rounded-full shadow-sm border border-slate-100">
                <Globe size={12} /> EN Only
              </div>
            )}
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-grow overflow-y-auto p-8 md:p-12 space-y-2 pb-32 custom-scrollbar">
          {slide.content.map((item, index) => renderContentItem(item, index))}
        </div>
      </div>
    </div>
  );
};

export default SlideCard;