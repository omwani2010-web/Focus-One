
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './components/Home';
import Notes from './components/Notes';
import Focus from './components/Focus';
import Summary from './components/Summary';
import Settings from './components/Settings';
import Onboarding from './components/Onboarding';
import { Priority, Note, UserProfile } from './types';

const Navigation = () => {
  const location = useLocation();
  const navItems = [
    { path: '/', label: 'Today', icon: '☀️' },
    { path: '/notes', label: 'Notes', icon: '📝' },
    { path: '/focus', label: 'Focus', icon: '🧘' },
    { path: '/summary', label: 'Summarize', icon: '⚡' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-4 py-2 flex justify-around md:relative md:border-t-0 md:bg-transparent md:flex-col md:w-48 md:justify-start md:gap-4 md:pt-12">
      <div className="hidden md:block mb-8 px-4">
        <h1 className="text-2xl font-bold text-teal-700 italic">Focus One</h1>
      </div>
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`flex flex-col md:flex-row items-center gap-1 md:gap-3 px-4 py-2 rounded-xl transition-all ${
            location.pathname === item.path
              ? 'text-teal-600 bg-teal-50 font-medium'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <span className="text-xl">{item.icon}</span>
          <span className="text-[10px] md:text-base uppercase tracking-wider md:capitalize">{item.label}</span>
        </Link>
      ))}
      <Link
        to="/settings"
        className={`hidden md:flex items-center gap-3 px-4 py-2 mt-auto rounded-xl transition-all ${
          location.pathname === '/settings'
            ? 'text-teal-600 bg-teal-50 font-medium'
            : 'text-slate-400 hover:text-slate-600'
        }`}
      >
        <span>⚙️</span>
        <span>Settings</span>
      </Link>
    </nav>
  );
};

const App: React.FC = () => {
  const [hasOnboarded, setHasOnboarded] = useState<boolean>(() => {
    return localStorage.getItem('focus-one-onboarded') === 'true';
  });

  const [profile, setProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('focus-one-profile');
    return saved ? JSON.parse(saved) : null;
  });

  const [priorities, setPriorities] = useState<Priority[]>(() => {
    const saved = localStorage.getItem('focus-one-priorities');
    return saved ? JSON.parse(saved) : [];
  });

  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('focus-one-notes');
    return saved ? JSON.parse(saved) : [];
  });

  const [focusSessionsCount, setFocusSessionsCount] = useState<number>(() => {
    const saved = localStorage.getItem('focus-one-focus-count');
    return saved ? parseInt(saved) : 0;
  });

  const [priorityHistory, setPriorityHistory] = useState<number[]>(() => {
    const saved = localStorage.getItem('focus-one-priority-history');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('focus-one-priorities', JSON.stringify(priorities));
  }, [priorities]);

  useEffect(() => {
    localStorage.setItem('focus-one-notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('focus-one-focus-count', focusSessionsCount.toString());
  }, [focusSessionsCount]);

  useEffect(() => {
    localStorage.setItem('focus-one-priority-history', JSON.stringify(priorityHistory));
  }, [priorityHistory]);

  const handleOnboardingComplete = (newProfile: UserProfile) => {
    localStorage.setItem('focus-one-onboarded', 'true');
    localStorage.setItem('focus-one-profile', JSON.stringify(newProfile));
    setProfile(newProfile);
    setHasOnboarded(true);
  };

  const recordPriorityCompletion = (completed: boolean) => {
    if (completed) {
      setPriorityHistory(prev => [...prev, Date.now()]);
    } else {
      // Remove the latest one if uncompleted? Or just let it be. 
      // For simplicity, we just record every time one is checked.
    }
  };

  const incrementFocusSessions = () => {
    setFocusSessionsCount(prev => prev + 1);
  };

  return (
    <HashRouter>
      {!hasOnboarded && <Onboarding onComplete={handleOnboardingComplete} />}
      <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row max-w-6xl mx-auto shadow-sm">
        <Navigation />
        <main className="flex-1 px-6 pt-8 pb-24 md:pb-8 md:pt-12 overflow-y-auto">
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  priorities={priorities} 
                  setPriorities={setPriorities} 
                  profile={profile} 
                  priorityHistory={priorityHistory} 
                  focusSessionsCount={focusSessionsCount}
                  onPriorityToggle={recordPriorityCompletion}
                />
              } 
            />
            <Route path="/notes" element={<Notes notes={notes} setNotes={setNotes} />} />
            <Route path="/focus" element={<Focus onComplete={incrementFocusSessions} />} />
            <Route path="/summary" element={<Summary />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
