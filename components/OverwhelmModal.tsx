
import React, { useState } from 'react';
import { decompressStress } from '../services/gemini';
import { DecomposedStressor } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const OverwhelmModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<DecomposedStressor | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleDecompress = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const data = await decompressStress(input);
      setResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setInput('');
    setResult(null);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="bg-white max-w-lg w-full rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500">
        <div className="p-8 space-y-6">
          <div className="flex justify-between items-start">
            <h2 className="text-3xl font-bold text-slate-800">Breath. Let's simplify.</h2>
            <button onClick={onClose} className="text-slate-300 hover:text-slate-500 text-2xl">✕</button>
          </div>

          {!result ? (
            <div className="space-y-4">
              <p className="text-slate-500">What's weighing on your mind right now? Describe it simply.</p>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="I have too many emails and a deadline approaching..."
                className="w-full h-32 p-4 bg-rose-50 border-none rounded-2xl focus:ring-2 focus:ring-rose-100 placeholder-rose-200 text-slate-700 resize-none"
              />
              <button
                onClick={handleDecompress}
                disabled={!input.trim() || loading}
                className="w-full bg-rose-500 text-white py-4 rounded-2xl font-bold hover:bg-rose-600 transition-all disabled:opacity-50"
              >
                {loading ? 'Clarifying...' : 'Help me break this down'}
              </button>
            </div>
          ) : (
            <div className="space-y-6 animate-in slide-in-from-bottom-4">
              <div className="bg-teal-50 p-6 rounded-2xl border border-teal-100">
                <h3 className="text-teal-800 font-bold mb-2">Start here:</h3>
                <p className="text-teal-900 text-lg font-medium">{result.firstAction}</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Next 3 tiny steps:</h3>
                {result.tinySteps.map((step, idx) => (
                  <div key={idx} className="flex gap-3 items-center text-slate-600 bg-slate-50 p-3 rounded-xl">
                    <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-xs font-bold border border-slate-200">{idx + 1}</span>
                    <p>{step}</p>
                  </div>
                ))}
              </div>

              <p className="text-center italic text-slate-400 text-sm">"{result.encouragement}"</p>
              
              <button
                onClick={handleReset}
                className="w-full py-3 text-slate-400 hover:text-slate-600 text-sm"
              >
                Focus on something else
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OverwhelmModal;
