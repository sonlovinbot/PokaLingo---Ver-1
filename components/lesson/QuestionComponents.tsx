
import React, { useState, useEffect, useRef } from 'react';
import { Question } from '../../types';
import { Button3D } from '../ui/Button3D';

// --- Translation Component ---
interface TranslationProps {
  question: Question;
  onAnswer: (answer: string[]) => void;
}

export const TranslationQuestion: React.FC<TranslationProps> = ({ question, onAnswer }) => {
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>(question.content.blocks);

  const handleWordClick = (word: string, index: number, fromBank: boolean) => {
    if (fromBank) {
      setSelectedWords([...selectedWords, word]);
      const newAvailable = [...availableWords];
      newAvailable.splice(index, 1);
      setAvailableWords(newAvailable);
      onAnswer([...selectedWords, word]); 
    } else {
      const newSelected = [...selectedWords];
      newSelected.splice(index, 1);
      setSelectedWords(newSelected);
      setAvailableWords([...availableWords, word]);
      onAnswer(newSelected);
    }
  };

  const speak = (text: string) => {
     const utterance = new SpeechSynthesisUtterance(text);
     utterance.lang = 'vi-VN'; // Source is usually Vietnamese in translation prompt
     window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto mt-8 gap-8">
      <h2 className="text-2xl font-bold text-gray-700 self-start">{question.prompt}</h2>
      
      <div className="flex items-center gap-4 self-start mb-4">
        <button onClick={() => speak(question.content.source)} className="bg-brand-blue p-3 rounded-xl text-white shadow-btn-blue active:translate-y-1 active:shadow-none">
            <span className="material-symbols-rounded text-3xl">volume_up</span>
        </button>
        <div className="bg-white p-4 rounded-2xl text-gray-600 text-lg font-medium border-2 border-gray-200 relative shadow-sm after:content-[''] after:absolute after:top-1/2 after:-left-2 after:-translate-y-1/2 after:border-8 after:border-transparent after:border-r-white">
           {question.content.source}
        </div>
      </div>

      {/* Drop Zone */}
      <div className="w-full min-h-[80px] border-b-2 border-gray-200 flex flex-wrap gap-2 py-2 items-end transition-colors">
        {selectedWords.map((word, idx) => (
          <button 
            key={`${word}-${idx}`}
            onClick={() => handleWordClick(word, idx, false)}
            className="bg-white border-b-4 border-gray-200 border-t border-l border-r rounded-xl px-4 py-2 font-bold text-gray-700 shadow-sm hover:bg-gray-50 text-lg"
          >
            {word}
          </button>
        ))}
      </div>

      {/* Word Bank */}
      <div className="flex flex-wrap gap-2 justify-center mt-8">
        {availableWords.map((word, idx) => (
          <button 
            key={`${word}-${idx}`}
            onClick={() => handleWordClick(word, idx, true)}
            className="bg-white border-b-4 border-gray-200 border-t border-l border-r rounded-xl px-4 py-2 font-bold text-gray-700 shadow-sm hover:bg-gray-50 text-lg active:translate-y-1 active:border-b-0 active:mt-1 transition-all"
          >
            {word}
          </button>
        ))}
      </div>
    </div>
  );
};

// --- Listening Component ---
interface ListeningProps {
    question: Question;
    onAnswer: (answer: string) => void;
}

export const ListeningQuestion: React.FC<ListeningProps> = ({ question, onAnswer }) => {
    const [selected, setSelected] = useState<string | null>(null);

    const speak = () => {
        const utterance = new SpeechSynthesisUtterance(question.content.audioText);
        utterance.lang = 'en-US';
        window.speechSynthesis.speak(utterance);
    };

    const handleSelect = (opt: string) => {
        setSelected(opt);
        onAnswer(opt);
    }

    return (
        <div className="flex flex-col items-center w-full max-w-2xl mx-auto mt-8 gap-8">
            <h2 className="text-2xl font-bold text-gray-700 self-start">Listen and select the correct word</h2>
            
            <div className="w-full flex justify-center my-8">
                <button 
                    onClick={speak}
                    className="bg-brand-blue w-32 h-32 rounded-3xl text-white shadow-btn-blue active:translate-y-1 active:shadow-none flex items-center justify-center"
                >
                     <span className="material-symbols-rounded text-6xl">volume_up</span>
                </button>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
                {question.content.options.map((opt: string) => (
                     <div 
                        key={opt}
                        onClick={() => handleSelect(opt)}
                        className={`cursor-pointer p-4 rounded-2xl border-2 font-bold text-lg text-center transition-all ${
                            selected === opt 
                            ? 'border-brand-blue bg-brand-blue/10 text-brand-blue' 
                            : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                        }`}
                     >
                         {opt}
                     </div>
                ))}
            </div>
        </div>
    );
};


// --- Matching Component ---
interface MatchingProps {
    question: Question;
    onAnswer: (isCorrect: boolean) => void;
}

export const MatchingQuestion: React.FC<MatchingProps> = ({ question, onAnswer }) => {
    const [selectedLeft, setSelectedLeft] = useState<{id: string, pairId: string} | null>(null);
    const [selectedRight, setSelectedRight] = useState<{id: string, pairId: string} | null>(null);
    
    const [matchedIds, setMatchedIds] = useState<string[]>([]);
    const [leftItems, setLeftItems] = useState<{id: string, text: string, pairId: string}[]>([]);
    const [rightItems, setRightItems] = useState<{id: string, text: string, pairId: string}[]>([]);
    const [errorPair, setErrorPair] = useState<{leftId: string, rightId: string} | null>(null);

    useEffect(() => {
        const left: any[] = [];
        const right: any[] = [];
        
        question.content.pairs.forEach((pair: any, index: number) => {
            left.push({ id: `en-${index}`, text: pair.en, pairId: `pair-${index}` });
            right.push({ id: `vn-${index}`, text: pair.vn, pairId: `pair-${index}` });
        });

        // Shuffle randomly
        const shuffle = (array: any[]) => {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
            return array;
        };

        setLeftItems(shuffle([...left]));
        setRightItems(shuffle([...right]));
    }, [question]);

    const handleLeftClick = (item: {id: string, pairId: string}) => {
        if (matchedIds.includes(item.id) || errorPair) return;
        setSelectedLeft(item);
        checkMatch(item, selectedRight);
    };

    const handleRightClick = (item: {id: string, pairId: string}) => {
        if (matchedIds.includes(item.id) || errorPair) return;
        setSelectedRight(item);
        checkMatch(selectedLeft, item);
    };

    const checkMatch = (left: {id: string, pairId: string} | null, right: {id: string, pairId: string} | null) => {
        if (left && right) {
            if (left.pairId === right.pairId) {
                // Match!
                const newMatched = [...matchedIds, left.id, right.id];
                setMatchedIds(newMatched);
                setSelectedLeft(null);
                setSelectedRight(null);
                
                if (newMatched.length === (leftItems.length + rightItems.length)) {
                    onAnswer(true);
                }
            } else {
                // Error
                setErrorPair({ leftId: left.id, rightId: right.id });
                setTimeout(() => {
                    setErrorPair(null);
                    setSelectedLeft(null);
                    setSelectedRight(null);
                }, 800);
            }
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto mt-4">
             <h2 className="text-2xl font-bold text-gray-700 mb-6 text-center">{question.prompt}</h2>
             <div className="flex gap-8 justify-center">
                {/* Left Column (English) */}
                <div className="flex flex-col gap-4 flex-1">
                    {leftItems.map((item) => {
                        const isSelected = selectedLeft?.id === item.id;
                        const isMatched = matchedIds.includes(item.id);
                        const isError = errorPair?.leftId === item.id;
                        
                        let btnClass = "bg-white border-b-4 border-gray-200 border-t border-l border-r text-gray-700 hover:bg-gray-50";
                        
                        if (isSelected) btnClass = "bg-sky-100 border-brand-blue border-b-4 text-brand-blue";
                        if (isMatched) btnClass = "bg-brand-green/20 border-transparent text-brand-green opacity-0 cursor-default";
                        if (isError) btnClass = "bg-brand-red/20 border-brand-red text-brand-red animate-shake";

                        return (
                            <button
                                key={item.id}
                                onClick={() => handleLeftClick(item)}
                                disabled={isMatched}
                                className={`h-16 rounded-xl font-bold text-lg transition-all w-full ${btnClass} ${!isMatched && !isError && !isSelected ? 'active:mt-1 active:border-b-0' : ''}`}
                            >
                                {item.text}
                            </button>
                        )
                    })}
                </div>

                {/* Right Column (Vietnamese) */}
                <div className="flex flex-col gap-4 flex-1">
                    {rightItems.map((item) => {
                        const isSelected = selectedRight?.id === item.id;
                        const isMatched = matchedIds.includes(item.id);
                        const isError = errorPair?.rightId === item.id;
                        
                        let btnClass = "bg-white border-b-4 border-gray-200 border-t border-l border-r text-gray-700 hover:bg-gray-50";
                        
                        if (isSelected) btnClass = "bg-sky-100 border-brand-blue border-b-4 text-brand-blue";
                        if (isMatched) btnClass = "bg-brand-green/20 border-transparent text-brand-green opacity-0 cursor-default";
                        if (isError) btnClass = "bg-brand-red/20 border-brand-red text-brand-red animate-shake";

                        return (
                            <button
                                key={item.id}
                                onClick={() => handleRightClick(item)}
                                disabled={isMatched}
                                className={`h-16 rounded-xl font-bold text-lg transition-all w-full ${btnClass} ${!isMatched && !isError && !isSelected ? 'active:mt-1 active:border-b-0' : ''}`}
                            >
                                {item.text}
                            </button>
                        )
                    })}
                </div>
             </div>
        </div>
    )
}

// --- Fill Blank Component ---
interface FillBlankProps {
    question: Question;
    onAnswer: (word: string) => void;
}

export const FillBlankQuestion: React.FC<FillBlankProps> = ({ question, onAnswer }) => {
    const [selected, setSelected] = useState<string | null>(null);

    const handleSelect = (word: string) => {
        setSelected(word);
        onAnswer(word);
    }

    return (
        <div className="flex flex-col items-center w-full max-w-2xl mx-auto mt-8 gap-8">
            <h2 className="text-2xl font-bold text-gray-700 self-start">Complete the sentence</h2>
            
            <div className="w-full p-6 border-2 border-gray-200 rounded-2xl flex flex-wrap gap-2 items-center text-2xl text-gray-700 font-medium bg-white">
                {question.content.sentenceParts.map((part: string, idx: number) => (
                    <span key={idx} className={part === "___" ? "text-brand-blue font-bold underline underline-offset-4" : ""}>
                        {part === "___" ? (selected || "_______") : part}
                    </span>
                ))}
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
                {question.content.choices.map((choice: string) => (
                    <button 
                        key={choice}
                        onClick={() => handleSelect(choice)}
                        className={`py-4 rounded-xl border-b-4 border-t border-l border-r text-xl font-bold active:translate-y-1 active:border-b-0 active:mt-1 transition-all ${
                            selected === choice 
                            ? "border-brand-blue bg-brand-blue/10 text-brand-blue" 
                            : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                        }`}
                    >
                        {choice}
                    </button>
                ))}
            </div>
        </div>
    )
}

// --- Flashcard Component ---
interface FlashcardProps {
    question: Question;
    onAnswer: (val: string) => void;
}

export const FlashcardQuestion: React.FC<FlashcardProps> = ({ question, onAnswer }) => {
    const [flipped, setFlipped] = useState(false);

    useEffect(() => {
        setFlipped(false);
        onAnswer("true");
    }, [question, onAnswer]); // Important: run when question changes to reset state and enable button

    return (
        <div className="w-full max-w-lg mx-auto mt-12 perspective-1000 h-80 cursor-pointer" onClick={() => setFlipped(!flipped)}>
            <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${flipped ? 'rotate-y-180' : ''}`}>
                
                {/* Front */}
                <div className="absolute w-full h-full backface-hidden bg-brand-green rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 text-white">
                    <span className="material-symbols-rounded text-6xl mb-4">touch_app</span>
                    <h2 className="text-4xl font-bold">{question.content.front}</h2>
                    <p className="mt-4 opacity-80">Tap to flip</p>
                </div>

                {/* Back */}
                <div className="absolute w-full h-full backface-hidden bg-white border-2 border-brand-green rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 rotate-y-180">
                    <img src={question.content.image} className="w-24 h-24 rounded-full mb-4 object-cover border-4 border-gray-100" alt="" />
                    <h2 className="text-3xl font-bold text-gray-800">{question.content.back}</h2>
                    {question.content.example && <p className="text-gray-500 mt-2 italic">"{question.content.example}"</p>}
                </div>
            </div>
        </div>
    )
}

// --- Speaking Component ---
interface SpeakingProps {
    question: Question;
    onAnswer: (answer: string) => void;
}

export const SpeakingQuestion: React.FC<SpeakingProps> = ({ question, onAnswer }) => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState("");
    const [score, setScore] = useState<number | null>(null);

    // Check browser support
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    const startListening = () => {
        if (!SpeechRecognition) {
            alert("Your browser does not support voice recognition.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        setIsListening(true);
        setTranscript("");
        setScore(null);

        recognition.start();

        recognition.onresult = (event: any) => {
            const text = event.results[0][0].transcript;
            setTranscript(text);
            setIsListening(false);
            
            // Simple scoring logic
            const target = question.correctAnswer.toLowerCase().replace(/[.,?!]/g, '');
            const actual = text.toLowerCase().replace(/[.,?!]/g, '');
            
            // Exact match check or basic inclusion
            if (target === actual) {
                setScore(100);
                onAnswer(question.correctAnswer); // Pass correct answer to confirm validity
            } else if (actual.includes(question.content.targetWord.toLowerCase())) {
                setScore(80); // Good enough if target word is there
                onAnswer(question.correctAnswer);
            } else {
                setScore(40);
                onAnswer("incorrect_attempt"); // Pass dummy text that won't match correct answer
            }
        };

        recognition.onerror = (event: any) => {
            setIsListening(false);
            console.error("Speech error", event.error);
        };

        recognition.onend = () => {
            setIsListening(false);
        };
    };

    const playTarget = () => {
        const utterance = new SpeechSynthesisUtterance(question.content.sentence);
        utterance.lang = 'en-US';
        window.speechSynthesis.speak(utterance);
    };

    return (
        <div className="flex flex-col items-center w-full max-w-2xl mx-auto mt-8 gap-6 text-center">
            <h2 className="text-2xl font-bold text-gray-700">{question.prompt}</h2>
            
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 w-full flex flex-col items-center gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-gray-400 material-symbols-rounded cursor-pointer hover:text-brand-blue" onClick={playTarget}>volume_up</span>
                    <h3 className="text-2xl font-bold text-gray-800">{question.content.sentence}</h3>
                </div>
                <p className="text-gray-500 text-lg">{question.content.translation}</p>
            </div>

            <div className="relative">
                {isListening && (
                    <div className="absolute -inset-4 rounded-full bg-brand-blue/20 animate-ping"></div>
                )}
                <button 
                    onClick={startListening}
                    disabled={isListening}
                    className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-all ${
                        isListening ? 'bg-brand-red shadow-none' : 'bg-brand-blue shadow-btn-blue active:translate-y-1 active:shadow-none'
                    }`}
                >
                    <span className="material-symbols-rounded text-5xl text-white">
                        {isListening ? 'mic_off' : 'mic'}
                    </span>
                </button>
            </div>

            <div className="h-16">
                {isListening ? (
                    <p className="text-brand-blue font-bold animate-pulse">Listening...</p>
                ) : transcript ? (
                    <div className="flex flex-col items-center">
                        <p className="text-gray-600 italic">"{transcript}"</p>
                        {score !== null && (
                            <span className={`font-bold ${score > 70 ? 'text-brand-green' : 'text-brand-orange'}`}>
                                Score: {score}%
                            </span>
                        )}
                    </div>
                ) : (
                    <p className="text-gray-400">Tap microphone to speak</p>
                )}
            </div>
        </div>
    );
};
