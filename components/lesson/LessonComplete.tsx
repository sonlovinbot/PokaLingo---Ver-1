import React, { useEffect } from 'react';
import { Button3D } from '../ui/Button3D';

interface LessonCompleteProps {
    xpEarned: number;
    hearts: number;
    accuracy: number;
    onContinue: () => void;
}

export const LessonComplete: React.FC<LessonCompleteProps> = ({ xpEarned, hearts, accuracy, onContinue }) => {
    
    useEffect(() => {
        // Trigger confetti
        if ((window as any).confetti) {
            (window as any).confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#58CC02', '#1CB0F6', '#FFC800']
            });
        }
    }, []);

    return (
        <div className="flex flex-col h-full w-full items-center justify-center p-6 bg-white">
            <div className="text-center mb-8">
                <span className="material-symbols-rounded text-8xl text-yellow-400 mb-4 animate-bounce">emoji_events</span>
                <h2 className="text-4xl font-extrabold text-brand-yellow mb-2">Lesson Complete!</h2>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full max-w-sm mb-8">
                <div className="bg-brand-yellow/10 border-2 border-brand-yellow rounded-2xl p-4 flex flex-col items-center">
                    <span className="text-sm font-bold text-brand-yellow uppercase">Total XP</span>
                    <span className="text-3xl font-extrabold text-brand-yellowDark">{xpEarned}</span>
                </div>
                 <div className="bg-brand-green/10 border-2 border-brand-green rounded-2xl p-4 flex flex-col items-center">
                    <span className="text-sm font-bold text-brand-green uppercase">Accuracy</span>
                    <span className="text-3xl font-extrabold text-brand-greenDark">{accuracy}%</span>
                </div>
            </div>

             <div className="w-full max-w-sm space-y-4">
                <div className="flex justify-between items-center bg-gray-100 p-4 rounded-2xl border-2 border-gray-200">
                    <div className="flex items-center gap-3">
                         <div className="bg-brand-red p-2 rounded-xl text-white">
                             <span className="material-symbols-rounded">favorite</span>
                         </div>
                         <span className="font-bold text-gray-700">Hearts Left</span>
                    </div>
                    <span className="font-extrabold text-xl text-gray-700">{hearts}</span>
                </div>

                 <Button3D variant="green" fullWidth onClick={onContinue}>
                    CONTINUE
                 </Button3D>
             </div>
        </div>
    );
};