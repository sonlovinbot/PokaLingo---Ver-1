import React from 'react';
import { Lesson } from '../../types';

interface LearningPathProps {
  lessons: Lesson[];
  activeLessonId: string | null;
  completedLessonIds: string[];
  onStartLesson: (lesson: Lesson) => void;
}

export const LearningPath: React.FC<LearningPathProps> = ({ lessons, activeLessonId, completedLessonIds, onStartLesson }) => {
  return (
    <div className="flex flex-col items-center py-12 w-full max-w-md mx-auto relative">
      
      {lessons.map((lesson, index) => {
        const isCompleted = completedLessonIds.includes(lesson.id);
        const isActive = !isCompleted && !lesson.isLocked;
        const isLocked = lesson.isLocked && !isCompleted;

        // Color Mapping
        const bgColors: any = { 'brand-green': '#58CC02', 'brand-blue': '#1CB0F6', 'brand-red': '#FF4B4B', 'brand-yellow': '#FFC800' };
        const activeColor = bgColors[lesson.color] || '#58CC02';

        // Offset for zig-zag
        const xOffset = lesson.position.x; 

        return (
            <div key={lesson.id} className="relative z-10 mb-8" style={{ transform: `translateX(${xOffset}px)` }}>
                
                {/* Tooltip (Title) */}
                {isActive && (
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white border-2 border-gray-200 py-2 px-4 rounded-xl shadow-sm whitespace-nowrap font-bold text-gray-700 animate-bounce">
                        {lesson.title}
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b-2 border-r-2 border-gray-200 rotate-45"></div>
                    </div>
                )}

                {/* Circular Node */}
                <button 
                    onClick={() => !isLocked && onStartLesson(lesson)}
                    disabled={isLocked}
                    className={`
                        w-20 h-20 rounded-full flex items-center justify-center relative transition-transform
                        ${isLocked ? 'bg-gray-200 shadow-none cursor-not-allowed' : 'cursor-pointer active:translate-y-1 active:shadow-none'}
                    `}
                    style={{
                        backgroundColor: isLocked ? '#E5E5E5' : activeColor,
                        boxShadow: isLocked ? 'none' : `0px 8px 0px rgba(0,0,0,0.2)`,
                    }}
                >
                    {isCompleted ? (
                         <span className="material-symbols-rounded text-4xl text-yellow-300 drop-shadow-md">check</span>
                    ) : (
                        <span className="material-symbols-rounded text-4xl text-white drop-shadow-md">
                            {isLocked ? 'lock' : 'star'}
                        </span>
                    )}
                    
                    {/* Inner Shine Effect */}
                    <div className="absolute top-2 left-3 w-6 h-3 bg-white opacity-20 rounded-full -rotate-45"></div>
                </button>

                {/* Crown for completed */}
                {isCompleted && (
                    <div className="absolute -top-6 -right-4 text-4xl text-yellow-400 drop-shadow-sm animate-pulse">
                        👑
                    </div>
                )}
            </div>
        );
      })}
    </div>
  );
};
