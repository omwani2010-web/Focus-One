
import React, { useState, useEffect } from 'react';
import { Priority, UserProfile } from '../types';
import { Link } from 'react-router-dom';
import OverwhelmModal from './OverwhelmModal';

interface HomeProps {
  priorities: Priority[];
  setPriorities: React.Dispatch<React.SetStateAction<Priority[]>>;
  profile: UserProfile | null;
  priorityHistory: number[];
  focusSessionsCount: number;
  onPriorityToggle: (completed: boolean) => void;
}

const Home: React.FC<HomeProps> = ({ priorities, setPriorities, profile, priorityHistory, focusSessionsCount, onPriorityToggle }) => {
  const [inputValue, setInputValue] = useState('');
  const [isOverwhelmed, setIsOverwhelmed] = useState(false);
  const [tip, setTip] = useState('');

  const tips = [
    "To choose your priorities, simply ask: 'If I only did one thing today to feel at peace, what would it be?'",
    "Try picking just one thing to do first. The rest can wait.",
    "Your worth isn't measured by your output today.",
    "If it feels too big, break it into 2-minute steps.",
    "A 5-minute break is often more productive than pushing through.",
    "Notice your breath for 10 seconds. You are here, and you are okay."
  ];

  useEffect(() => {
    // Show the priority choice tip first if it's a fresh start, otherwise random
    if (priorities.length === 0) {
      setTip(tips[0]);
    } else {
      setTip(tips[Math.floor(Math.random() * tips.length)]);
    }
  }, [priorities.length]);

  const addPriority = () => {
    if (inputValue.trim() && priorities.length < 3) {
      const newPriority: Priority = {
        id: Date.now().toString(),
        text: inputValue.trim(),
        completed: false
      };
      setPriorities([...priorities, newPriority]);
      setInputValue('');
    }
  };

  const togglePriority = (id: string) => {
    setPriorities(priorities.map(p => {
      if (p.id === id) {
        const nextCompletedState = !p.completed;
        if (nextCompletedState) onPriorityToggle(true);
        return { ...p, completed: nextCompletedState };
      }
      return p;
    }));
  };

  const removePriority = (id: string) => {
    setPriorities(priorities.filter(p => p.id !== id));
  };

  const completedCount = priorities.filter(p => p.completed).length;

  // Calculate weekly stats
  const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const completedThisWeek = priorityHistory.filter(timestamp => timestamp > oneWeekAgo).length;

  return (
    <div className="max-w-2xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <OverwhelmModal isOpen={isOverwhelmed} onClose={() => setIsOverwhelmed(false)} />
      
      <header className="flex justify-between items-start">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold text-slate-900">Welcome back.</h1>
          <p className="text-slate-400 font-medium">One step at a time.</p>
        </div>
        <button
          onClick={() => setIsOverwhelmed(true)}
          className="bg-rose-50 text-rose-600 px-5 py-3 rounded-2xl font-bold hover:bg-rose-100 transition-all text-sm flex items-center gap-2 border border-rose-100 shadow-sm"
        >
          <span>🆘</span> Feeling Overwhelmed?
        </button>
      </header>

      {/* Gentle Progress Insight */}
      <div className="bg-teal-50 border border-teal-100 p-6 rounded-3xl flex items-center gap-6">
        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-2xl shadow-sm">
          {completedCount === 3 ? '🎉' : '🌱'}
        </div>
        <div>
          <h3 className="font-bold text-teal-800">
            {completedCount === 0 && "Ready for a fresh start?"}
            {completedCount === 1 && "You've found your rhythm."}
            {completedCount === 2 && "Almost there. Steady pace."}
            {completedCount === 3 && "You've honored your priorities today."}
          </h3>
          <p className="text-teal-600 text-sm">
            {completedCount === 3 
              ? "Consider resting your mind now." 
              : `Focusing on ${3 - completedCount} more small things.`}
          </p>
        </div>
      </div>

      <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
        <div className="flex justify-between items-end">
          <h2 className="text-2xl font-semibold text-slate-800 italic">Top 3 Priorities</h2>
          <span className="text-slate-400 font-medium">{priorities.length} / 3</span>
        </div>

        <div className="space-y-4">
          {priorities.map((p) => (
            <div key={p.id} className="flex items-center gap-4 group">
              <button
                onClick={() => togglePriority(p.id)}
                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                  p.completed ? 'bg-teal-500 border-teal-500 text-white' : 'border-slate-200 hover:border-teal-400'
                }`}
              >
                {p.completed && <span>✓</span>}
              </button>
              <span className={`flex-1 text-xl ${p.completed ? 'text-slate-300 line-through' : 'text-slate-700'}`}>
                {p.text}
              </span>
              <button
                onClick={() => removePriority(p.id)}
                className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-400 p-1"
              >
                ✕
              </button>
            </div>
          ))}

          {priorities.length < 3 && (
            <div className="flex gap-3 pt-4 border-t border-slate-50">
              <input
                type="text"
                placeholder="What matters right now?"
                className="flex-1 bg-transparent border-none text-xl focus:ring-0 placeholder-slate-300 py-2"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addPriority()}
              />
              <button
                onClick={addPriority}
                disabled={!inputValue.trim()}
                className="bg-teal-50 text-teal-600 px-6 py-2 rounded-xl font-medium hover:bg-teal-100 disabled:opacity-50 transition-colors"
              >
                Focus
              </button>
            </div>
          )}
        </div>
      </section>

      {/* NEW Progress Insights Section */}
      <section className="space-y-4">
        <h2 className="text-sm uppercase font-bold text-slate-400 tracking-widest pl-2">Your Gentle Progress</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white border border-slate-100 p-6 rounded-3xl space-y-2 shadow-sm">
            <span className="text-2xl">✨</span>
            <p className="text-3xl font-bold text-slate-800">{completedThisWeek}</p>
            <p className="text-xs text-slate-400 font-medium">Priorities completed this week</p>
          </div>
          <div className="bg-white border border-slate-100 p-6 rounded-3xl space-y-2 shadow-sm">
            <span className="text-2xl">⚡</span>
            <p className="text-3xl font-bold text-slate-800">{focusSessionsCount}</p>
            <p className="text-xs text-slate-400 font-medium">Focus sessions completed</p>
          </div>
        </div>
      </section>

      {/* Micro-Tips for Clarity */}
      <div className="text-center p-6 border-y border-slate-100 bg-white/50 rounded-2xl">
         <span className="text-xs uppercase font-bold text-slate-300 tracking-widest block mb-2">Micro-Tips for Clarity</span>
         <p className="text-slate-600 italic">"{tip}"</p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8">
        <Link to="/focus" className="bg-slate-900 text-white p-8 rounded-3xl flex flex-col justify-between hover:scale-[1.02] transition-transform shadow-lg group">
          <div className="text-3xl group-hover:animate-pulse">🧘</div>
          <div>
            <h3 className="text-xl font-bold">Deep Focus</h3>
            <p className="text-slate-400 text-sm">Quiet the digital noise</p>
          </div>
        </Link>
        <Link to="/summary" className="bg-teal-600 text-white p-8 rounded-3xl flex flex-col justify-between hover:scale-[1.02] transition-transform shadow-lg group">
          <div className="text-3xl group-hover:rotate-12 transition-transform">⚡</div>
          <div>
            <h3 className="text-xl font-bold">Quick Summary</h3>
            <p className="text-teal-100 text-sm">Turn complex into simple</p>
          </div>
        </Link>
      </section>
    </div>
  );
};

export default Home;
