import React from 'react';
import { Lesson } from '../../types';
import { Button3D } from '../ui/Button3D';

interface LessonIntroProps {
    lesson: Lesson;
    onStart: () => void;
    onClose: () => void;
}

export const LessonIntro: React.FC<LessonIntroProps> = ({ lesson, onStart, onClose }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center animate-slide-up border-b-4 border-gray-200">
                <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 bg-${lesson.color.replace('brand-', '')}-100`}>
                    <span className={`material-symbols-rounded text-6xl text-${lesson.color.replace('brand-', '')}-500`}>
                        {lesson.icon}
                    </span>
                </div>
                
                <h2 className="text-2xl font-extrabold text-gray-700 mb-2">{lesson.title}</h2>
                <p className="text-gray-500 font-medium mb-8 text-lg">{lesson.description}</p>

                <div className="w-full space-y-3">
                    <Button3D variant="green" fullWidth onClick={onStart}>
                        START +10 XP
                    </Button3D>
                    <Button3D variant="outline" fullWidth onClick={onClose}>
                        NO THANKS
                    </Button3D>
                </div>
            </div>
        </div>
    );
};