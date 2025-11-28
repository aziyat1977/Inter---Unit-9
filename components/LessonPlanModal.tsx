import React from 'react';
import { X, Clock, Users, BookOpen } from 'lucide-react';
import { TBL_LESSON_PLAN } from '../constants';

interface LessonPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LessonPlanModal: React.FC<LessonPlanModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="bg-indigo-900 text-white p-6 flex justify-between items-center shrink-0">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <BookOpen size={24} className="text-indigo-300" />
              TBL Lesson Plan
            </h2>
            <p className="text-indigo-200 text-sm mt-1">Teacher Guide • 45 Minutes • Intermediate</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 bg-indigo-800 hover:bg-indigo-700 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-6 bg-slate-50">
          {TBL_LESSON_PLAN.map((section, index) => (
            <div key={index} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden group hover:border-indigo-300 transition-colors">
              {/* Timeline decoration */}
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-indigo-100 group-hover:bg-indigo-500 transition-colors"></div>
              
              <div className="flex flex-col md:flex-row md:items-start gap-4 pl-3">
                {/* Time & Interaction Column */}
                <div className="md:w-32 shrink-0 flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-indigo-700 font-bold bg-indigo-50 px-2 py-1 rounded w-fit text-sm">
                    <Clock size={14} />
                    {section.time}
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-500 text-xs font-medium">
                    <Users size={14} />
                    {section.interaction}
                  </div>
                </div>

                {/* Content Column */}
                <div className="flex-grow">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{section.stage}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm md:text-base font-serif">
                    {section.procedure}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Footer Note */}
          <div className="text-center text-gray-400 text-sm italic mt-8 pb-4">
            End of Lesson Plan
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonPlanModal;