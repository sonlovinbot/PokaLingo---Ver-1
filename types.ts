
export type QuestionType = 'translation' | 'matching' | 'fill-blank' | 'flashcard' | 'listening' | 'speaking';

export interface WordPair {
  id: string;
  english: string;
  vietnamese: string;
  audio?: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  prompt: string; // The instruction (e.g., "Translate this sentence")
  content: any; // Flexible payload depending on type
  correctAnswer: any; 
  options?: string[]; // For multiple choice / word bank
  context?: string; // For AI explanation context
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  icon: string; // Material symbol name
  color: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'; // Added level for filtering
  questions: Question[];
  isLocked: boolean;
  isCompleted: boolean;
  position: { x: number; y: number }; // Visual position on the path
}

export interface UserState {
  name: string;
  username: string;
  hearts: number;
  gems: number;
  streak: number;
  xp: number;
  activeLessonId: string | null;
  completedLessonIds: string[];
  avatarUrl?: string;
}

export interface LeaderboardEntry {
    id: string;
    name: string;
    xp: number;
    avatar: string;
    isCurrentUser?: boolean;
}

// Structure for the 3000 word database
export interface VocabItem {
    id: string;
    word: string; // English
    meaning: string; // Vietnamese
    level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
    topic?: string;
    exampleSentence: string;
    exampleTranslation: string;
    audio?: string;
}
