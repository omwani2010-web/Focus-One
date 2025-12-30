
import React from 'react';

const Settings: React.FC = () => {
  const clearAllData = () => {
    if (confirm("Are you sure? This will delete all your priorities and notes.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-12 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold text-slate-800 italic">Settings</h1>
        <p className="text-slate-500">Minimal. Transparent. Yours.</p>
      </header>

      <div className="space-y-6">
        <section className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-8 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🛡️</span>
                <h3 className="font-bold text-slate-800">Your Privacy Hub</h3>
              </div>
              <div className="grid grid-cols-1 gap-4 text-sm">
                <div className="p-4 bg-slate-50 rounded-2xl">
                  <p className="font-semibold text-slate-700 mb-1">Local Storage</p>
                  <p className="text-slate-500">Your notes and priorities never leave your phone/computer. We have no servers to store them on.</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl">
                  <p className="font-semibold text-slate-700 mb-1">Ethical AI</p>
                  <p className="text-slate-500">We use Google's Gemini to help summarize and decompress stress. Your data is sent for processing but not used to 'train' ads against you.</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl">
                  <p className="font-semibold text-slate-700 mb-1">No Tracking</p>
                  <p className="text-slate-500">No cookies, no pixels, no streaks that punish you for missing a day. Just focus.</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-8 border-t border-slate-50">
              <h3 className="font-bold text-slate-800">Management</h3>
              <button
                onClick={clearAllData}
                className="w-full bg-rose-50 text-rose-600 py-4 rounded-2xl font-bold hover:bg-rose-100 transition-colors"
              >
                Delete everything and start fresh
              </button>
            </div>
          </div>
        </section>

        <section className="bg-teal-900 text-white p-8 rounded-[2rem] space-y-4">
          <h3 className="text-xl font-bold italic">The Focus One Manifesto</h3>
          <p className="text-teal-100 text-sm leading-relaxed">
            We believe that productivity is a byproduct of peace, not pressure. 
            By choosing just three things, you honor your time. 
            By breaking down stress, you honor your mental health.
            Take it slow. One step at a time.
          </p>
        </section>
      </div>

      <div className="text-center text-slate-400 text-xs pb-12">
        Focus One v1.1.0 — Designed for Clarity.
      </div>
    </div>
  );
};

export default Settings;
