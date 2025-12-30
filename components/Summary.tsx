
import React, { useState } from 'react';
import { summarizeContent } from '../services/gemini';
import { SummaryResult } from '../types';

const Summary: React.FC = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState<SummaryResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSummarize = async () => {
    if (!text.trim()) return;
    setIsLoading(true);
    setError(null);
    try {
      const summaryData = await summarizeContent(text);
      setResult(summaryData);
    } catch (err) {
      setError("We couldn't process this text. Please try a shorter snippet.");
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setText('');
    setResult(null);
    setError(null);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold text-slate-800 italic">Quick Summary</h1>
        <p className="text-slate-500">Reduce long articles or messages into the essentials.</p>
      </header>

      {!result ? (
        <div className="space-y-4">
          <textarea
            className="w-full min-h-[300px] bg-white p-6 rounded-3xl shadow-sm border border-slate-100 focus:ring-4 focus:ring-teal-50 focus:border-teal-200 transition-all resize-none text-slate-700 leading-relaxed placeholder-slate-300"
            placeholder="Paste your long text, meeting notes, or article content here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          {error && <p className="text-red-500 text-center">{error}</p>}
          <button
            onClick={handleSummarize}
            disabled={!text.trim() || isLoading}
            className={`w-full py-5 rounded-2xl font-bold text-xl shadow-lg transition-all ${
              isLoading
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-teal-600 text-white hover:bg-teal-700 hover:-translate-y-1'
            }`}
          >
            {isLoading ? 'Processing Information...' : 'Summarize for Clarity'}
          </button>
        </div>
      ) : (
        <div className="space-y-6 animate-in slide-in-from-top-4 duration-500">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">The Core Essence</h3>
              <p className="text-xl text-slate-800 leading-relaxed">{result.summary}</p>
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-50">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Key Points</h3>
              <ul className="space-y-3">
                {result.keyPoints.map((point, idx) => (
                  <li key={idx} className="flex gap-4 items-start">
                    <span className="text-teal-500 mt-1">•</span>
                    <span className="text-slate-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-teal-50 p-6 rounded-2xl border border-teal-100 space-y-2">
              <h3 className="text-sm font-bold text-teal-700 uppercase tracking-widest">One Step Forward</h3>
              <p className="text-teal-900 font-medium italic">{result.takeaway}</p>
            </div>
          </div>

          <button
            onClick={reset}
            className="w-full py-4 text-slate-400 hover:text-slate-600 transition-colors font-medium"
          >
            ← Clear and start again
          </button>
        </div>
      )}

      {isLoading && (
        <div className="fixed inset-0 bg-white/60 backdrop-blur-sm z-10 flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-teal-700 font-medium italic">Refining the noise into clarity...</p>
        </div>
      )}
    </div>
  );
};

export default Summary;
