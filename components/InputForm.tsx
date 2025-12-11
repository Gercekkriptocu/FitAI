import React, { useState, useEffect } from 'react';
import { UserProfile, Gender, Goal, Frequency } from '../types';
import { ArrowRight, ArrowLeft, Check, CalendarDays, User, Target, Ruler, Weight, Clock } from 'lucide-react';

interface InputFormProps {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
  onSubmit: () => void;
  isLoading: boolean;
  onStepChange?: (step: number) => void;
}

const InputForm: React.FC<InputFormProps> = ({ profile, setProfile, onSubmit, isLoading, onStepChange }) => {
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (onStepChange) onStepChange(step);
  }, [step, onStepChange]);

  const updateField = (name: keyof UserProfile, value: any) => {
    setProfile({ ...profile, [name]: value });
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);
  
  // Total steps: Gender, Age, Weight, Height, Goal, Frequency
  const totalSteps = 6;

  // --- STEP 1: GENDER ---
  const renderGenderStep = () => (
    <div className="space-y-6 animate-fade-in h-full flex flex-col">
      <div className="text-center mb-4">
          <h2 className="text-3xl font-bold text-white flex items-center justify-center gap-2"><User className="text-blue-500" /> Select Your Physique</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow">
        {/* Male - Aesthetic */}
        <div 
          onClick={() => { updateField('gender', Gender.Male); nextStep(); }}
          className={`relative group cursor-pointer rounded-3xl overflow-hidden border-2 transition-all duration-300 h-[400px] md:h-auto ${profile.gender === Gender.Male ? 'border-blue-500 shadow-2xl shadow-blue-500/30' : 'border-slate-800 grayscale hover:grayscale-0'}`}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt="Male Fitness"
          />
          <div className="absolute bottom-0 left-0 p-8 z-20">
            <h3 className="text-4xl font-extrabold text-white uppercase italic tracking-tighter">Male</h3>
          </div>
        </div>

        {/* Female - Aesthetic */}
        <div 
          onClick={() => { updateField('gender', Gender.Female); nextStep(); }}
          className={`relative group cursor-pointer rounded-3xl overflow-hidden border-2 transition-all duration-300 h-[400px] md:h-auto ${profile.gender === Gender.Female ? 'border-pink-500 shadow-2xl shadow-pink-500/30' : 'border-slate-800 grayscale hover:grayscale-0'}`}
        >
           <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt="Female Fitness"
          />
          <div className="absolute bottom-0 left-0 p-8 z-20">
            <h3 className="text-4xl font-extrabold text-white uppercase italic tracking-tighter">Female</h3>
          </div>
        </div>
      </div>
    </div>
  );

  // --- STEP 2: AGE ---
  const renderAgeStep = () => (
    <div className="relative h-full flex flex-col justify-center items-center rounded-3xl overflow-hidden shadow-2xl border border-slate-700 animate-fade-in min-h-[500px] group">
      {/* Background - Real Image */}
      <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000" 
            alt="Age / Time" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/80 to-slate-900"></div>
      </div>
      
      <div className="relative z-10 w-full max-w-md text-center p-8">
        <Clock size={56} className="text-blue-500 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
        <h2 className="text-5xl font-bold mb-3 tracking-tight text-white drop-shadow-lg">Your Age</h2>
        <p className="text-slate-200 mb-10 text-lg drop-shadow-md">Optimizing for hormones & recovery.</p>
        
        <div className="relative mb-10">
            <input
                type="number"
                value={profile.age}
                onChange={(e) => updateField('age', e.target.value)}
                className="w-full bg-slate-900/60 backdrop-blur-md border border-slate-500 rounded-2xl p-6 text-5xl text-center text-white focus:ring-4 focus:ring-blue-500/50 outline-none transition-all placeholder-slate-600 shadow-xl"
                placeholder="25"
                autoFocus
            />
        </div>
        
        <div className="flex justify-between items-center gap-4">
            <button onClick={prevStep} className="px-6 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors backdrop-blur-sm bg-slate-900/30">Back</button>
            <button 
                onClick={nextStep} 
                disabled={!profile.age}
                className="flex-1 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/30 disabled:opacity-50 disabled:cursor-not-allowed border border-blue-400/20"
            >
                Continue
            </button>
        </div>
      </div>
    </div>
  );

  // --- STEP 3: WEIGHT ---
  const renderWeightStep = () => (
     <div className="relative h-full flex flex-col justify-center items-center rounded-3xl overflow-hidden shadow-2xl border border-slate-700 animate-fade-in min-h-[500px] group">
      <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1200&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000" 
            alt="Weights" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/80 to-slate-900"></div>
      </div>
      
      <div className="relative z-10 w-full max-w-md text-center p-8">
        <Weight size={56} className="text-emerald-500 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
        <h2 className="text-5xl font-bold mb-3 tracking-tight text-white drop-shadow-lg">Current Weight</h2>
        <p className="text-slate-200 mb-10 text-lg drop-shadow-md">Calibrating calorie & protein needs.</p>
        
        <div className="relative flex items-center justify-center mb-10">
            <input
                type="number"
                value={profile.weight}
                onChange={(e) => updateField('weight', e.target.value)}
                className="w-full bg-slate-900/60 backdrop-blur-md border border-slate-500 rounded-2xl p-6 text-5xl text-center text-white focus:ring-4 focus:ring-emerald-500/50 outline-none transition-all placeholder-slate-600 shadow-xl"
                placeholder="75"
                autoFocus
            />
            <span className="absolute right-8 text-slate-300 text-2xl font-bold">kg</span>
        </div>
        
        <div className="flex justify-between items-center gap-4">
            <button onClick={prevStep} className="px-6 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors backdrop-blur-sm bg-slate-900/30">Back</button>
            <button 
                onClick={nextStep} 
                disabled={!profile.weight}
                className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-emerald-600/30 disabled:opacity-50 disabled:cursor-not-allowed border border-emerald-400/20"
            >
                Continue
            </button>
        </div>
      </div>
    </div>
  );

  // --- STEP 4: HEIGHT ---
  const renderHeightStep = () => (
    <div className="relative h-full flex flex-col justify-center items-center rounded-3xl overflow-hidden shadow-2xl border border-slate-700 animate-fade-in min-h-[500px] group">
      <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1200&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000" 
            alt="Height" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/80 to-slate-900"></div>
      </div>
      
      <div className="relative z-10 w-full max-w-md text-center p-8">
        <Ruler size={56} className="text-purple-500 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
        <h2 className="text-5xl font-bold mb-3 tracking-tight text-white drop-shadow-lg">Your Height</h2>
        <p className="text-slate-200 mb-10 text-lg drop-shadow-md">Essential for accurate BMI & metabolic rate.</p>
        
        <div className="relative flex items-center justify-center mb-10">
            <input
                type="number"
                value={profile.height}
                onChange={(e) => updateField('height', e.target.value)}
                className="w-full bg-slate-900/60 backdrop-blur-md border border-slate-500 rounded-2xl p-6 text-5xl text-center text-white focus:ring-4 focus:ring-purple-500/50 outline-none transition-all placeholder-slate-600 shadow-xl"
                placeholder="180"
                autoFocus
            />
            <span className="absolute right-8 text-slate-300 text-2xl font-bold">cm</span>
        </div>
        
        <div className="flex justify-between items-center gap-4">
            <button onClick={prevStep} className="px-6 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors backdrop-blur-sm bg-slate-900/30">Back</button>
            <button 
                onClick={nextStep} 
                disabled={!profile.height}
                className="flex-1 bg-purple-600 hover:bg-purple-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-purple-600/30 disabled:opacity-50 disabled:cursor-not-allowed border border-purple-400/20"
            >
                Continue
            </button>
        </div>
      </div>
    </div>
  );

  // --- STEP 5: GOAL ---
  const renderGoalStep = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center mb-4">
        <h2 className="text-3xl font-bold text-white flex items-center justify-center gap-2"><Target className="text-red-500" /> Define Your Goal</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-[500px] md:h-[450px]">
        {[
          { id: Goal.FatLoss, title: 'Fat Loss', img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop', desc: 'Shredded, Lean', color: 'text-orange-400', border: 'border-orange-500' },
          { id: Goal.MuscleGain, title: 'Hypertrophy', img: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=600&auto=format&fit=crop', desc: 'Size, Mass', color: 'text-blue-400', border: 'border-blue-500' },
          { id: Goal.Strength, title: 'Strength', img: 'https://images.unsplash.com/photo-1627483262769-04d0a1401487?q=80&w=600&auto=format&fit=crop', desc: 'Arnold Style', color: 'text-emerald-400', border: 'border-emerald-500' },
          { id: Goal.Endurance, title: 'Athleticism', img: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=600&auto=format&fit=crop', desc: 'Stamina, Speed', color: 'text-yellow-400', border: 'border-yellow-500' },
        ].map((item) => (
          <div 
            key={item.id}
            onClick={() => { updateField('goal', item.id); nextStep(); }}
            className={`relative group cursor-pointer rounded-3xl overflow-hidden border-2 transition-all duration-300 ${profile.goal === item.id ? `${item.border} scale-[1.02] shadow-xl` : 'border-slate-800 hover:border-slate-600'}`}
          >
            <div className="absolute inset-0 bg-slate-900/60 group-hover:bg-slate-900/20 transition-all z-10"></div>
            <img src={item.img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={item.title} />
            <div className="absolute bottom-0 left-0 p-6 z-20 w-full bg-gradient-to-t from-slate-950 to-transparent">
               <h3 className={`text-xl font-bold ${item.color} mb-1 uppercase tracking-wider`}>{item.title}</h3>
               <p className="text-slate-300 text-xs font-medium">{item.desc}</p>
            </div>
            {profile.goal === item.id && <div className="absolute top-4 right-4 bg-white text-black rounded-full p-1"><Check size={16} /></div>}
          </div>
        ))}
      </div>
       <div className="flex justify-start">
         <button onClick={prevStep} className="text-slate-400 hover:text-white flex items-center gap-2 px-4 py-2 hover:bg-slate-800 rounded-lg transition-colors">
          <ArrowLeft size={20} /> Back
        </button>
      </div>
    </div>
  );

  // --- STEP 6: FREQUENCY ---
  const renderFrequencyStep = () => (
    <div className="space-y-6 animate-fade-in">
       <div className="text-center mb-4">
        <h2 className="text-3xl font-bold text-white flex items-center justify-center gap-2"><CalendarDays className="text-purple-500" /> Commitment Level</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-auto md:h-[450px]">
        {[
          { 
            val: Frequency.ThreeDays, 
            label: '3 Days', 
            sub: 'Balanced / Busy', 
            img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600&auto=format&fit=crop' // Female Abs
          },
          { 
            val: Frequency.FourDays, 
            label: '4 Days', 
            sub: 'Standard / Solid', 
            img: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=600&auto=format&fit=crop' // Athletic Female
          },
          { 
            val: Frequency.FiveDays, 
            label: '5 Days', 
            sub: 'Dedicated / Split', 
            img: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=600&auto=format&fit=crop' // Heavy Weight
          },
          { 
            val: Frequency.SixDays, 
            label: '6 Days', 
            sub: 'Athletic / Elite', 
            img: 'https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=600&auto=format&fit=crop' // Running
          },
        ].map((opt) => (
          <div
            key={opt.val}
            onClick={() => updateField('frequency', opt.val)}
            className={`relative group cursor-pointer rounded-2xl overflow-hidden border-2 transition-all duration-300 h-32 md:h-auto ${profile.frequency === opt.val ? 'border-purple-500 shadow-xl shadow-purple-500/20' : 'border-slate-800 hover:border-slate-600'}`}
          >
             {/* Image Background */}
            <div className="absolute inset-0 z-0">
                 <div className="absolute inset-0 bg-slate-900/60 group-hover:bg-slate-900/40 transition-all z-10"></div>
                 <img src={opt.img} className="w-full h-full object-cover" alt={opt.label} />
            </div>

            {/* Content */}
            <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center p-4">
              <span className="text-3xl font-extrabold text-white block tracking-tighter">{opt.label}</span>
              <span className="text-slate-300 text-sm uppercase tracking-widest font-semibold">{opt.sub}</span>
            </div>

            {profile.frequency === opt.val && <div className="absolute top-3 right-3 z-30 bg-purple-500 rounded-full p-1"><Check size={14} text-white /></div>}
          </div>
        ))}
      </div>

      <div className="flex justify-between pt-6">
        <button onClick={prevStep} className="text-slate-400 hover:text-white flex items-center gap-2 px-4 py-2 hover:bg-slate-800 rounded-lg transition-colors">
          <ArrowLeft size={20} /> Back
        </button>
        <button 
          onClick={onSubmit}
          disabled={isLoading}
          className="w-full ml-4 bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          Generate Plan 🚀
        </button>
      </div>
    </div>
  );

  return (
    <div className="w-full h-full flex flex-col justify-center">
      {/* Progress Bar */}
      <div className="flex gap-2 mb-8 justify-center">
        {Array.from({ length: totalSteps }).map((_, i) => (
          <div key={i} className={`h-1.5 w-16 rounded-full transition-all duration-500 ${i + 1 <= step ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-slate-800'}`}></div>
        ))}
      </div>

      <div className="flex-grow">
          {step === 1 && renderGenderStep()}
          {step === 2 && renderAgeStep()}
          {step === 3 && renderWeightStep()}
          {step === 4 && renderHeightStep()}
          {step === 5 && renderGoalStep()}
          {step === 6 && renderFrequencyStep()}
      </div>
    </div>
  );
};

export default InputForm;