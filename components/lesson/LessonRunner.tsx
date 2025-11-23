
import React, { useState, useEffect } from 'react';
import { Lesson, Question } from '../../types';
import { TranslationQuestion, MatchingQuestion, FillBlankQuestion, FlashcardQuestion, ListeningQuestion, SpeakingQuestion } from './QuestionComponents';
import { Button3D } from '../ui/Button3D';
import { LessonIntro } from './LessonIntro';
import { LessonComplete } from './LessonComplete';
import { getExplanation } from '../../services/geminiService';

interface LessonRunnerProps {
  lesson: Lesson;
  onComplete: (score: number) => void;
  onExit: () => void;
}

export const LessonRunner: React.FC<LessonRunnerProps> = ({ lesson, onComplete, onExit }) => {
  const [phase, setPhase] = useState<'intro' | 'quiz' | 'complete'>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [selectedAnswer, setSelectedAnswer] = useState<any>(null);
  const [feedbackStatus, setFeedbackStatus] = useState<'none' | 'correct' | 'incorrect'>('none');
  const [aiExplanation, setAiExplanation] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);

  const currentQuestion = lesson.questions[currentIndex];
  const progress = ((currentIndex) / lesson.questions.length) * 100;

  const playSound = (type: 'correct' | 'wrong') => {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'correct') {
      // High pitched 'ding'
      osc.type = 'sine';
      osc.frequency.setValueAtTime(550, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1000, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } else {
      // Low pitched 'buzz'
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    }
  };

  const handleCheck = async () => {
    if (!selectedAnswer && currentQuestion.type !== 'flashcard') return;

    let isCorrect = false;

    if (currentQuestion.type === 'translation') {
       const answerString = (selectedAnswer as string[]).join(' ');
       const correctString = (currentQuestion.correctAnswer as string[]).join(' ');
       isCorrect = answerString === correctString;
    } else if (currentQuestion.type === 'matching') {
       isCorrect = selectedAnswer === true;
    } else if (currentQuestion.type === 'fill-blank' || currentQuestion.type === 'listening' || currentQuestion.type === 'speaking') {
       isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    } else if (currentQuestion.type === 'flashcard') {
       isCorrect = true;
    }

    if (isCorrect) {
        setFeedbackStatus('correct');
        playSound('correct');
        setCorrectAnswersCount(prev => prev + 1);
    } else {
        setFeedbackStatus('incorrect');
        setHearts(h => Math.max(0, h - 1));
        playSound('wrong');

        if (currentQuestion.context || currentQuestion.type === 'translation') {
            setLoadingAi(true);
            const userAnswerStr = Array.isArray(selectedAnswer) ? selectedAnswer.join(' ') : String(selectedAnswer);
            const explanation = await getExplanation(
                currentQuestion.prompt + (currentQuestion.content.source ? `: ${currentQuestion.content.source}` : ''),
                Array.isArray(currentQuestion.correctAnswer) ? currentQuestion.correctAnswer.join(' ') : String(currentQuestion.correctAnswer),
                userAnswerStr
            );
            setAiExplanation(explanation);
            setLoadingAi(false);
        }
    }
  };

  const handleContinue = () => {
    if (currentIndex < lesson.questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setSelectedAnswer(null);
        setFeedbackStatus('none');
        setAiExplanation('');
    } else {
        setPhase('complete');
    }
  };

  if (hearts === 0) {
     return (
         <div className="flex flex-col items-center justify-center h-full p-8 text-center">
             <span className="material-symbols-rounded text-8xl text-gray-300 mb-4">heart_broken</span>
             <h2 className="text-3xl font-bold text-gray-700 mb-4">Out of hearts!</h2>
             <p className="text-gray-500 mb-8">You made too many mistakes. Practice makes perfect!</p>
             <Button3D variant="blue" onClick={onExit} fullWidth>Quit Lesson</Button3D>
         </div>
     )
  }

  if (phase === 'intro') {
      return <LessonIntro lesson={lesson} onStart={() => setPhase('quiz')} onClose={onExit} />;
  }

  if (phase === 'complete') {
      return (
        <LessonComplete 
            xpEarned={hearts * 20} 
            hearts={hearts} 
            accuracy={Math.round((correctAnswersCount / lesson.questions.length) * 100)}
            onContinue={() => onComplete(hearts * 20)} 
        />
      );
  }

  const getButtonText = () => {
      if (currentQuestion.type === 'flashcard') return 'GOT IT';
      return 'CHECK';
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto w-full">
      {/* Header */}
      <div className="flex items-center gap-4 p-4 sm:pt-8">
        <button onClick={onExit} className="text-gray-400 hover:text-gray-600">
            <span className="material-symbols-rounded text-3xl">close</span>
        </button>
        <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
            <div 
                className="h-full bg-brand-green transition-all duration-500 ease-out rounded-full" 
                style={{ width: `${progress}%` }}
            />
        </div>
        <div className="flex items-center text-brand-red font-bold text-xl gap-1">
            <span className="material-symbols-rounded text-3xl filled">favorite</span>
            {hearts}
        </div>
      </div>

      {/* Question Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-32">
        {currentQuestion.type === 'translation' && (
            <TranslationQuestion question={currentQuestion} onAnswer={setSelectedAnswer} />
        )}
        {currentQuestion.type === 'matching' && (
            <MatchingQuestion question={currentQuestion} onAnswer={(val) => { setSelectedAnswer(val); if(val) handleCheck(); }} />
        )}
        {currentQuestion.type === 'fill-blank' && (
            <FillBlankQuestion question={currentQuestion} onAnswer={setSelectedAnswer} />
        )}
        {currentQuestion.type === 'flashcard' && (
            <FlashcardQuestion question={currentQuestion} onAnswer={setSelectedAnswer} />
        )}
        {currentQuestion.type === 'listening' && (
            <ListeningQuestion question={currentQuestion} onAnswer={setSelectedAnswer} />
        )}
        {currentQuestion.type === 'speaking' && (
            <SpeakingQuestion question={currentQuestion} onAnswer={setSelectedAnswer} />
        )}
      </div>

      {/* Footer Area (Button or Feedback Sheet) */}
      <div className="fixed bottom-0 left-0 w-full border-t-2 border-gray-200 bg-white p-4 sm:p-8 pb-8 z-10">
         <div className="max-w-4xl mx-auto flex justify-between items-center">
             {feedbackStatus === 'none' ? (
                 <Button3D 
                    variant={selectedAnswer || currentQuestion.type === 'flashcard' ? 'green' : 'gray'} 
                    fullWidth 
                    disabled={!selectedAnswer && currentQuestion.type !== 'flashcard'}
                    onClick={handleCheck}
                >
                    {getButtonText()}
                </Button3D>
             ) : null}
         </div>
      </div>

      {/* Feedback Sheets */}
      {feedbackStatus === 'correct' && (
        <div className="fixed bottom-0 left-0 w-full bg-green-100 border-t-2 border-none p-4 sm:p-8 animate-slide-up z-20">
             <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-4 mb-2 sm:mb-0">
                    <div className="bg-white rounded-full p-2 text-brand-green">
                        <span className="material-symbols-rounded text-4xl">check</span>
                    </div>
                    <div className="text-brand-green font-extrabold text-2xl">Excellent!</div>
                </div>
                <Button3D variant="green" onClick={handleContinue} className="w-full sm:w-48">CONTINUE</Button3D>
             </div>
        </div>
      )}

      {feedbackStatus === 'incorrect' && (
        <div className="fixed bottom-0 left-0 w-full bg-red-100 border-t-2 border-none p-4 sm:p-8 animate-slide-up z-20">
             <div className="max-w-4xl mx-auto flex flex-col gap-4">
                <div className="flex items-center gap-4">
                    <div className="bg-white rounded-full p-2 text-brand-red">
                        <span className="material-symbols-rounded text-4xl">close</span>
                    </div>
                    <div className="text-brand-red font-extrabold text-2xl">Incorrect</div>
                </div>
                
                <div className="text-brand-redDark font-bold text-lg">
                    Correct solution: <br/>
                    <span className="font-normal text-gray-800">
                         {Array.isArray(currentQuestion.correctAnswer) 
                            ? currentQuestion.correctAnswer.join(' ') 
                            : currentQuestion.correctAnswer || "Matching all pairs"}
                    </span>
                </div>

                {/* AI Explanation Block */}
                {loadingAi ? (
                     <div className="flex items-center gap-2 text-gray-500 animate-pulse">
                        <span className="material-symbols-rounded">smart_toy</span>
                        <span>AI is analyzing your mistake...</span>
                     </div>
                ) : aiExplanation && (
                    <div className="bg-white/50 p-4 rounded-xl border border-red-200 text-gray-700 text-sm">
                         <div className="flex items-center gap-2 font-bold text-brand-blue mb-1">
                            <span className="material-symbols-rounded text-lg">smart_toy</span>
                            AI Explanation
                         </div>
                         {aiExplanation}
                    </div>
                )}

                <Button3D variant="red" onClick={handleContinue} fullWidth>GOT IT</Button3D>
             </div>
        </div>
      )}
    </div>
  );
};
