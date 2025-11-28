
import React, { useState, useEffect } from 'react';
import { GapFillContentItem } from '../types';
import { Check, RotateCcw, X } from 'lucide-react';
import { playSound } from '../utils/audio';

interface Props {
  data: GapFillContentItem;
}

const InteractiveGapFill: React.FC<Props> = ({ data }) => {
  const [answers, setAnswers] = useState<{ [index: number]: string }>({});
  const [feedback, setFeedback] = useState<{ [index: number]: 'correct' | 'wrong' }>({});
  const [showResult, setShowResult] = useState(false);

  // Identify which segments are gaps
  const gapIndices = data.parts
    .map((part, idx) => (part.isGap ? idx : -1))
    .filter((idx) => idx !== -1);

  // Available options logic: We only want to hide options that are strictly single-use
  // But usually in these drag drops, you can pull words back.
  // We will check which values are currently used in answers.
  const usedWords = Object.values(answers);

  const handleWordClick = (word: string) => {
    if (showResult) return;
    
    // Find first empty gap
    const firstEmptyIndex = gapIndices.find(idx => !answers[idx]);
    
    if (firstEmptyIndex !== undefined) {
      setAnswers(prev => ({ ...prev, [firstEmptyIndex]: word }));
      playSound('click');
    }
  };

  const handleGapClick = (index: number) => {
    if (showResult) return;
    // Remove answer from this gap
    if (answers[index]) {
      const newAnswers = { ...answers };
      delete newAnswers[index];
      setAnswers(newAnswers);
      playSound('click');
    }
  };

  const checkAnswers = () => {
    const newFeedback: { [index: number]: 'correct' | 'wrong' } = {};
    let allCorrect = true;

    gapIndices.forEach(idx => {
      const part = data.parts[idx];
      if (answers[idx] === part.correctAnswer) {
        newFeedback[idx] = 'correct';
      } else {
        newFeedback[idx] = 'wrong';
        allCorrect = false;
      }
    });

    setFeedback(newFeedback);
    setShowResult(true);
    
    if (allCorrect) {
      playSound('success');
      if (window.confetti) window.confetti({ spread: 70, origin: { y: 0.7 } });
    } else {
      playSound('failure');
    }
  };

  const reset = () => {
    setAnswers({});
    setFeedback({});
    setShowResult(false);
  };

  const isFull = gapIndices.every(idx => !!answers[idx]);

  return (
    <div className="bg-white rounded-xl border border-indigo-100 p-6 shadow-sm">
      {data.label && (
        <div className="text-xs font-bold uppercase tracking-wider text-indigo-500 mb-2">
          {data.label}
        </div>
      )}
      
      <p className="text-gray-600 mb-6 italic">{data.instruction}</p>

      {/* Text Area */}
      <div className="text-lg md:text-xl leading-loose text-gray-800 mb-8">
        {data.parts.map((part, idx) => {
          if (!part.isGap) {
            return <span key={idx}>{part.text}</span>;
          }

          const userAnswer = answers[idx];
          const status = feedback[idx];
          
          let styleClass = "border-b-2 border-gray-300 bg-gray-50 text-gray-400"; // Empty state
          if (userAnswer) {
             styleClass = "border-b-2 border-indigo-500 bg-indigo-50 text-indigo-700 font-bold";
             if (status === 'correct') styleClass = "border-b-2 border-green-500 bg-green-100 text-green-800 font-bold";
             if (status === 'wrong') styleClass = "border-b-2 border-red-500 bg-red-100 text-red-800 font-bold line-through";
          }

          return (
            <span key={idx} className="mx-1 inline-block align-baseline">
              <button
                onClick={() => handleGapClick(idx)}
                className={`
                  min-w-[80px] px-2 py-1 rounded transition-all
                  ${styleClass}
                  hover:bg-opacity-80
                `}
              >
                {userAnswer || "______"}
              </button>
            </span>
          );
        })}
      </div>

      {/* Controls */}
      {!showResult && (
        <div className="mb-6">
          <div className="text-sm text-gray-500 mb-2 font-bold uppercase">Word Bank</div>
          <div className="flex flex-wrap gap-2">
            {data.options.map((word, i) => {
              // Count how many times this word appears in options vs used
              // Simple check: disable if fully used up (assuming unique options for this specific exercise)
              const isUsed = usedWords.includes(word);
              
              return (
                <button
                  key={i}
                  onClick={() => handleWordClick(word)}
                  disabled={isUsed}
                  className={`
                    px-4 py-2 rounded-lg font-medium shadow-sm border transition-all
                    ${isUsed 
                      ? 'bg-gray-100 text-gray-300 border-gray-100 cursor-default' 
                      : 'bg-white text-indigo-600 border-indigo-200 hover:bg-indigo-50 hover:border-indigo-300 hover:-translate-y-0.5'
                    }
                  `}
                >
                  {word}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-4">
        {!showResult ? (
          <button
            onClick={checkAnswers}
            disabled={!isFull}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-white transition-all
              ${isFull 
                ? 'bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:-translate-y-0.5' 
                : 'bg-gray-300 cursor-not-allowed'
              }
            `}
          >
            <Check size={20} />
            Check Answers
          </button>
        ) : (
          <button
            onClick={reset}
            className="flex items-center gap-2 px-6 py-3 rounded-lg font-bold bg-white border-2 border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all"
          >
            <RotateCcw size={20} />
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};

export default InteractiveGapFill;
