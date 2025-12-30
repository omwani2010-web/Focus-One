
import React, { useState } from 'react';
import { UserProfile } from '../types';

interface Props {
  onComplete: (profile: UserProfile) => void;
}

const Onboarding: React.FC<Props> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<UserProfile>({
    stressTrigger: 'Information overload',
    workType: 'Creative',
    distractionTime: 'Mornings'
  });

  const steps = [
    {
      title: "Let's personalize your quiet space.",
      question: "What stresses you most during the day?",
      key: 'stressTrigger',
      options: ['Information overload', 'Too many small tasks', 'Procrastination', 'Deadlines']
    },
    {
      title: "Tell us about your flow.",
      question: "What type of work do you usually do?",
      key: 'workType',
      options: ['Creative', 'Analytical', 'Communication', 'Management']
    },
    {
      title: "Identify the noise.",
      question: "When do you usually feel most distracted?",
      key: 'distractionTime',
      options: ['Mornings', 'Afternoons', 'Evenings', 'Late at night']
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete(profile);
    }
  };

  const currentStep = steps[step];

  return (
    <div className="fixed inset-0 bg-white z-[200] flex items-center justify-center p-8">
      <div className="max-w-md w-full space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="space-y-4 text-center">
          <div className="flex justify-center gap-1 mb-4">
            {steps.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all ${i <= step ? 'w-8 bg-teal-500' : 'w-2 bg-slate-100'}`} />
            ))}
          </div>
          <h1 className="text-3xl font-bold text-slate-800">{currentStep.title}</h1>
          <p className="text-slate-500">{currentStep.question}</p>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {currentStep.options.map((option) => (
            <button
              key={option}
              onClick={() => setProfile({ ...profile, [currentStep.key]: option })}
              className={`p-5 rounded-2xl text-left transition-all border-2 ${
                (profile as any)[currentStep.key] === option
                  ? 'border-teal-500 bg-teal-50 text-teal-700 font-medium'
                  : 'border-slate-100 hover:border-slate-200 text-slate-600'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <button
          onClick={handleNext}
          className="w-full bg-slate-900 text-white py-5 rounded-2xl text-xl font-medium shadow-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
        >
          {step === steps.length - 1 ? "Enter your sanctuary" : "Next step"}
          <span>→</span>
        </button>
        
        <p className="text-center text-xs text-slate-300">Your answers stay on your device and are only used to help you focus.</p>
      </div>
    </div>
  );
};

export default Onboarding;
