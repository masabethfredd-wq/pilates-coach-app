
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import OnboardingScreen from './components/Onboarding';
import DashboardScreen from './components/Dashboard';
import ClassDetailScreen from './components/ClassDetail';
import { ExperienceLevel, UserState } from './types';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState<UserState>({
    name: 'Elena',
    level: ExperienceLevel.BEGINNER,
    progress: 3,
    weeklyHistory: [true, true, false, false, false, false, false]
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSetLevel = (level: ExperienceLevel) => {
    setUser(prev => ({ ...prev, level }));
  };

  return (
    <HashRouter>
      <div className="min-h-screen bg-background-light dark:bg-background-dark text-[#111818] dark:text-white transition-colors duration-300 flex justify-center">
        {/* Max width container simulating a mobile app */}
        <div className="w-full max-w-[480px] bg-white dark:bg-background-dark min-h-screen relative shadow-2xl flex flex-col overflow-x-hidden">
          
          {/* Dark Mode Toggle */}
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="fixed top-4 right-4 z-[100] bg-white dark:bg-zinc-800 p-2 rounded-full shadow-lg border border-zinc-200 dark:border-zinc-700 text-[#111818] dark:text-white"
            title="Toggle Dark Mode"
          >
            <span className="material-symbols-outlined">
              {darkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <Routes>
            <Route path="/" element={<OnboardingScreen onComplete={handleSetLevel} />} />
            <Route path="/dashboard" element={<DashboardScreen user={user} />} />
            <Route path="/class-detail/:id" element={<ClassDetailScreen />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </HashRouter>
  );
};

export default App;
