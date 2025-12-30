
import React, { useState, useEffect, useRef } from 'react';
import { getFocusGuidance } from '../services/gemini';

interface FocusProps {
  onComplete?: () => void;
}

const Focus: React.FC<FocusProps> = ({ onComplete }) => {
  const [seconds, setSeconds] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [guidance, setGuidance] = useState('Welcome to Focus Mode.');
  const [isLoading, setIsLoading] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    fetchGuidance();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (isActive && seconds === 0) {
      if (timerRef.current) clearInterval(timerRef.current);
      setIsActive(false);
      if (onComplete) onComplete();
      alert("Well done. Take a moment to breathe before your next step.");
    }
  }, [seconds, isActive, onComplete]);

  const fetchGuidance = async () => {
    setIsLoading(true);
    try {
      const text = await getFocusGuidance();
      setGuidance(text || 'Breathe in, breathe out.');
    } catch (err) {
      setGuidance('Find your center. One task at a time.');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTimer = () => {
    if (isActive) {
      if (timerRef.current) clearInterval(timerRef.current);
    } else {
      timerRef.current = window.setInterval(() => {
        setSeconds(s => (s > 0 ? s - 1 : 0));
      }, 1000);
    }
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsActive(false);
    setSeconds(25 * 60);
  };

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[60vh] space-y-12 animate-in fade-in duration-700">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-slate-800">Deep Focus</h1>
        <p className={`text-xl italic font-light max-w-lg transition-all duration-500 ${isLoading ? 'opacity-30' : 'opacity-100'}`}>
          {guidance}
        </p>
      </div>

      <div className="relative flex items-center justify-center">
        {/* Simple animated ring */}
        <div className={`absolute w-[300px] h-[300px] rounded-full border-4 border-teal-50 transition-all duration-1000 ${isActive ? 'scale-110 opacity-100' : 'scale-100 opacity-20'}`} />
        <div className="text-8xl font-thin tracking-widest text-slate-800 font-mono">
          {formatTime(seconds)}
        </div>
      </div>

      <div className="flex gap-6 items-center">
        <button
          onClick={resetTimer}
          className="p-4 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
        >
          Reset
        </button>
        <button
          onClick={toggleTimer}
          className={`w-20 h-20 rounded-full flex items-center justify-center text-white shadow-xl transition-all transform hover:scale-105 active:scale-95 ${
            isActive ? 'bg-slate-800' : 'bg-teal-600'
          }`}
        >
          <span className="text-2xl">{isActive ? '⏸' : '▶'}</span>
        </button>
        <button
          onClick={fetchGuidance}
          className="p-4 rounded-full text-slate-400 hover:text-teal-600 transition-colors"
        >
          Refresh guidance
        </button>
      </div>

      <div className="p-8 bg-teal-50 rounded-3xl border border-teal-100 text-teal-800 space-y-4 text-center">
        <h3 className="font-bold">Distraction-Free Protocol</h3>
        <ul className="text-sm space-y-2 opacity-80">
          <li>• Phone in another room or Face Down</li>
          <li>• Only the necessary tab open</li>
          <li>• Water nearby</li>
          <li>• Focus on the breath if you get stuck</li>
        </ul>
      </div>
    </div>
  );
};

export default Focus;
