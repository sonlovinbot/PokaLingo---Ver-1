
import React, { useState, useEffect, useMemo } from 'react';
import { Layout } from './components/ui/Layout';
import { LearningPath } from './components/dashboard/LearningPath';
import { LessonRunner } from './components/lesson/LessonRunner';
import { AuthScreen } from './components/auth/AuthScreen';
import { Leaderboard } from './components/dashboard/Leaderboard';
import { Profile } from './components/dashboard/Profile';
import { LESSONS, LEADERBOARD_DATA, VOCABULARY_DATABASE } from './data/mockData';
import { Lesson, UserState, LeaderboardEntry, VocabItem } from './types';
import { getQuickTip } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<'auth' | 'dashboard' | 'lesson' | 'leaderboard' | 'profile'>('auth');
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<'A1' | 'A2' | 'B1' | 'B2'>('A1');
  
  // Application State - Reset on Reload (XP: 0, Streak: 0)
  const [user, setUser] = useState<UserState>({
    name: 'New Learner',
    username: 'learner_01',
    hearts: 5,
    gems: 0,
    streak: 0,
    xp: 0,
    activeLessonId: 'lesson-a1-greetings', // Matches the first ID in mockData generation
    completedLessonIds: []
  });
  
  // Lessons reset to default locked state on reload
  const [lessons, setLessons] = useState<Lesson[]>(LESSONS);
  
  // Leaderboard data state
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardEntry[]>(LEADERBOARD_DATA);
  
  const [vocabulary, setVocabulary] = useState<VocabItem[]>(VOCABULARY_DATABASE);
  const [dailyTip, setDailyTip] = useState("");

  // Sync Leaderboard with User State
  useEffect(() => {
      setLeaderboardData(prevData => {
          return prevData.map(entry => {
              if (entry.isCurrentUser) {
                  return {
                      ...entry,
                      name: user.name,
                      xp: user.xp,
                      avatar: user.avatarUrl || entry.avatar
                  };
              }
              return entry;
          });
      });
  }, [user.xp, user.name, user.avatarUrl]);

  // Filter lessons by current level selection
  const filteredLessons = useMemo(() => {
      return lessons.filter(l => l.level === selectedLevel);
  }, [lessons, selectedLevel]);

  useEffect(() => {
    const loadTip = async () => {
        const tip = await getQuickTip(`Learning English Level ${selectedLevel}`);
        setDailyTip(tip);
    };
    if (view === 'dashboard') {
      loadTip();
    }
  }, [view, selectedLevel]);

  const handleLogin = () => {
    setView('dashboard');
  };

  const handleStartLesson = (lesson: Lesson) => {
    if (user.hearts > 0) {
        setCurrentLesson(lesson);
        setView('lesson');
    } else {
        if (confirm("You are out of hearts! Refill for free to continue?")) {
             setUser(prev => ({ ...prev, hearts: 5 }));
             setCurrentLesson(lesson);
             setView('lesson');
        }
    }
  };

  const handleLessonComplete = (xpEarned: number) => {
    if (!currentLesson) return;

    // 1. Update Lessons State (Unlock next lesson)
    const currentIndex = lessons.findIndex(l => l.id === currentLesson.id);
    const updatedLessons = [...lessons];

    // Mark current as completed/unlocked
    updatedLessons[currentIndex] = { 
        ...updatedLessons[currentIndex], 
        isCompleted: true, 
        isLocked: false 
    };

    // Unlock the NEXT lesson if it exists
    let nextLessonId = user.activeLessonId;
    if (currentIndex < updatedLessons.length - 1) {
        updatedLessons[currentIndex + 1] = { 
            ...updatedLessons[currentIndex + 1], 
            isLocked: false 
        };
        nextLessonId = updatedLessons[currentIndex + 1].id;
    }
    
    setLessons(updatedLessons);

    // 2. Update User State
    setUser(prev => ({
        ...prev,
        xp: prev.xp + xpEarned,
        gems: prev.gems + 10,
        streak: prev.streak === 0 ? 1 : prev.streak, // Increment streak logic simplified
        // Only add ID if not already there
        completedLessonIds: prev.completedLessonIds.includes(currentLesson.id) 
            ? prev.completedLessonIds 
            : [...prev.completedLessonIds, currentLesson.id],
        activeLessonId: nextLessonId
    }));

    setView('dashboard');
    setCurrentLesson(null);
  };

  const handleLessonExit = () => {
      setView('dashboard');
      setCurrentLesson(null);
  };

  const handleUpdateProfile = (updatedUser: Partial<UserState>) => {
      setUser(prev => ({ ...prev, ...updatedUser }));
  };

  // --- Data Management Handlers ---
  const handleExportData = () => {
      const data = {
          user,
          lessons,
          leaderboardData,
          vocabulary
      };
      const jsonString = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const href = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = href;
      link.download = `pokalingo_backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (e) => {
          try {
              const json = JSON.parse(e.target?.result as string);
              if (json.user) setUser(json.user);
              if (json.lessons) setLessons(json.lessons);
              // Don't override leaderboard completely, just update entries or replace if structure matches
              if (json.leaderboardData) setLeaderboardData(json.leaderboardData);
              if (json.vocabulary) setVocabulary(json.vocabulary);
              alert('Data imported successfully!');
          } catch (error) {
              console.error('Import error:', error);
              alert('Failed to import data. Invalid JSON file.');
          }
      };
      reader.readAsText(file);
  };

  if (view === 'auth') {
      return <AuthScreen onLogin={handleLogin} />;
  }

  if (view === 'lesson' && currentLesson) {
    return (
        <LessonRunner 
            lesson={currentLesson} 
            onComplete={handleLessonComplete} 
            onExit={handleLessonExit} 
        />
    );
  }

  const NavItem = ({ icon, label, viewName }: { icon: string, label: string, viewName: string }) => (
      <button 
        onClick={() => setView(viewName as any)}
        className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors border-2 ${
            view === viewName 
            ? 'bg-brand-blue/10 border-brand-blue text-brand-blue' 
            : 'border-transparent hover:bg-gray-100 text-gray-500'
        }`}
      >
        <span className="material-symbols-rounded text-3xl">{icon}</span>
        <span className="font-extrabold uppercase text-sm tracking-wide hidden md:block">{label}</span>
      </button>
  );

  const HeaderStats = () => (
    <div className="flex gap-4 font-bold text-gray-700">
        <div className="flex items-center text-brand-orange hover:bg-gray-100 px-3 py-2 rounded-xl cursor-pointer">
            <span className="material-symbols-rounded mr-2 text-2xl">local_fire_department</span> {user.streak}
        </div>
        <div className="flex items-center text-brand-blue hover:bg-gray-100 px-3 py-2 rounded-xl cursor-pointer">
            <span className="material-symbols-rounded mr-2 text-2xl">diamond</span> {user.gems}
        </div>
        <div className="flex items-center text-brand-red hover:bg-gray-100 px-3 py-2 rounded-xl cursor-pointer">
            <span className="material-symbols-rounded mr-2 text-2xl">favorite</span> {user.hearts}
        </div>
    </div>
  );

  const LevelSelector = () => (
      <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-xl border-2 border-gray-200">
          {(['A1', 'A2', 'B1', 'B2'] as const).map((level) => (
              <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                      selectedLevel === level
                      ? 'bg-brand-blue text-white shadow-sm'
                      : 'text-gray-500 hover:bg-gray-200'
                  }`}
              >
                  {level}
              </button>
          ))}
      </div>
  )

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden">
      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 border-r-2 border-gray-200 p-4 gap-4">
        <h1 className="text-3xl font-extrabold text-brand-green tracking-tight pl-4 mb-4">PokaLingo</h1>
        <nav className="flex flex-col gap-2">
          <NavItem icon="home" label="Learn" viewName="dashboard" />
          <NavItem icon="leaderboard" label="Leaderboard" viewName="leaderboard" />
          <NavItem icon="person" label="Profile" viewName="profile" />
          <NavItem icon="store" label="Shop" viewName="shop" />
        </nav>
      </aside>

      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Mobile Header */}
        <header className="sticky top-0 bg-white/90 backdrop-blur-md border-b-2 border-gray-200 z-20 px-4 py-3 flex flex-col gap-2 md:hidden">
            <div className="flex justify-between items-center">
                <span className="text-brand-green font-extrabold text-xl">PokaLingo</span>
                <div className="flex gap-2 font-bold text-gray-700">
                    <div className="flex items-center text-brand-orange"><span className="material-symbols-rounded mr-1">local_fire_department</span> {user.streak}</div>
                    <div className="flex items-center text-brand-blue"><span className="material-symbols-rounded mr-1">diamond</span> {user.gems}</div>
                </div>
            </div>
            {/* Mobile Level Selector */}
            <div className="flex overflow-x-auto no-scrollbar pb-1">
                <LevelSelector />
            </div>
        </header>

        <div className="flex-1 overflow-y-auto no-scrollbar">
            {view === 'dashboard' && (
                <>
                   {/* Desktop Top Bar */}
                    <div className="hidden md:flex justify-between items-center p-6 max-w-5xl mx-auto w-full sticky top-0 bg-white/90 z-10 backdrop-blur-sm border-b border-gray-100">
                         <div className="flex items-center gap-4">
                             <div className="text-gray-400 font-bold text-lg">Course Level:</div>
                             <LevelSelector />
                         </div>
                         <HeaderStats />
                    </div>

                    <div className="flex flex-col md:flex-row max-w-5xl mx-auto w-full gap-8 p-4">
                        <div className="flex-1">
                            <LearningPath 
                                lessons={filteredLessons} 
                                activeLessonId={user.activeLessonId}
                                completedLessonIds={user.completedLessonIds}
                                onStartLesson={handleStartLesson}
                            />
                        </div>

                        {/* Right Sidebar (Stats) */}
                        <div className="hidden lg:flex flex-col w-80 gap-6 sticky top-24 h-fit">
                            <div className="border-2 border-gray-200 rounded-2xl p-4 bg-white">
                                <h3 className="font-bold text-gray-700 mb-2">Daily Tip</h3>
                                <p className="text-gray-600 text-sm italic">"{dailyTip || 'Loading...'}"</p>
                            </div>
                            <div className="border-2 border-gray-200 rounded-2xl p-4">
                                <h3 className="font-bold text-gray-700 mb-4 flex justify-between">
                                    XP Progress <span>{user.xp} XP</span>
                                </h3>
                                <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                                    <div className="h-full bg-brand-yellow w-3/4"></div>
                                </div>
                            </div>
                            <div className="border-2 border-gray-200 rounded-2xl p-4">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="font-bold text-gray-700">Daily Quests</h3>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-rounded text-3xl text-brand-orange">bolt</span>
                                    <div className="flex-1">
                                        <div className="text-gray-700 font-bold text-sm">Earn 50 XP</div>
                                        <div className="h-2 bg-gray-200 rounded-full mt-1 overflow-hidden"><div className="h-full bg-brand-orange w-1/2"></div></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {view === 'leaderboard' && (
                <div className="pt-8">
                     <Leaderboard data={leaderboardData} />
                </div>
            )}

            {view === 'profile' && (
                <div className="pt-8">
                    <Profile 
                        user={user} 
                        onExport={handleExportData} 
                        onImport={handleImportData}
                        onUpdateProfile={handleUpdateProfile}
                    />
                </div>
            )}

             {view === 'shop' && (
                <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                     <span className="material-symbols-rounded text-8xl text-gray-300 mb-4">storefront</span>
                     <h2 className="text-2xl font-bold text-gray-600">Shop coming soon!</h2>
                </div>
            )}
        </div>

        {/* Mobile Bottom Nav */}
        <div className="md:hidden flex justify-around items-center p-3 border-t-2 border-gray-200 bg-white">
             <button onClick={() => setView('dashboard')} className={view === 'dashboard' ? 'text-brand-blue' : 'text-gray-400'}><span className="material-symbols-rounded text-3xl">home</span></button>
             <button onClick={() => setView('leaderboard')} className={view === 'leaderboard' ? 'text-brand-blue' : 'text-gray-400'}><span className="material-symbols-rounded text-3xl">leaderboard</span></button>
             <button onClick={() => setView('profile')} className={view === 'profile' ? 'text-brand-blue' : 'text-gray-400'}><span className="material-symbols-rounded text-3xl">person</span></button>
             <button onClick={() => setView('shop')} className={view === 'shop' ? 'text-brand-blue' : 'text-gray-400'}><span className="material-symbols-rounded text-3xl">store</span></button>
        </div>
      </main>
    </div>
  );
};

export default App;
