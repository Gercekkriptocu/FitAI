import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import InputForm from './components/InputForm';
import PlanDisplay from './components/PlanDisplay';
import LoadingScreen from './components/LoadingScreen';
import { UserProfile, Gender, Goal, Frequency, FullPlan } from './types';
import { calculateStats } from './utils/calculations';
import { generateWorkoutPlan } from './services/geminiService';

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>({
    age: '',
    gender: Gender.Male,
    weight: '',
    height: '',
    goal: Goal.FatLoss,
    frequency: Frequency.ThreeDays,
  });

  const [plan, setPlan] = useState<FullPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [heroImageIndex, setHeroImageIndex] = useState(0);

  // Rotating images for the main landing page visual
  const heroImages = [
    "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1200&auto=format&fit=crop", // Male Bodybuilder
    "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1200&auto=format&fit=crop"  // Aesthetic Female
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async () => {
    if (!profile.age || !profile.weight || !profile.height) return;

    setLoading(true);
    setError(null);

    // Scroll top to ensure loading screen is visible nicely
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      // 1. Calculate deterministic stats (Calories/Macros)
      const stats = calculateStats(profile);

      // 2. Generate AI Workout Plan
      const aiResponse = await generateWorkoutPlan(profile);

      // 3. Combine
      const fullPlan: FullPlan = {
        ...stats,
        ...aiResponse,
      };

      setPlan(fullPlan);
    } catch (err) {
      console.error(err);
      setError("Failed to generate plan. Please verify your API key and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setPlan(null);
    setCurrentStep(1);
    window.scrollTo(0, 0);
  };

  const resultHeroImage = profile.goal === Goal.MuscleGain || profile.goal === Goal.Strength
    ? 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1200&auto=format&fit=crop' // Hotter Male/Muscles
    : 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1200&auto=format&fit=crop'; // Hotter Female/Abs

  return (
    <div className="bg-slate-950 min-h-screen flex flex-col font-sans selection:bg-blue-500/30">
      <Navbar />

      <main className="flex-grow container mx-auto px-4 py-8 md:py-12 max-w-6xl">
        {!plan ? (
          <>
            {/* Header Content */}
            {!loading && (
              <div className="space-y-4 mb-10 text-center md:text-left animate-fade-in">
                 <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
                  Use Science to <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Build Your Dream Body.</span>
                </h1>
                <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-2xl">
                  Our AI algorithm analyzes your biometrics to create the perfect workout split and nutritional strategy tailored specifically for you.
                </p>
                {error && (
                  <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-xl text-sm max-w-lg">
                    {error}
                  </div>
                )}
              </div>
            )}

            {/* Main Interactive Area */}
            {loading ? (
               <LoadingScreen goal={profile.goal} />
            ) : (
               <section className={`animate-fade-in transition-all duration-500 ${currentStep > 1 ? 'max-w-4xl mx-auto' : 'grid md:grid-cols-2 gap-8 md:gap-12 items-stretch'}`}>
                {/* Wizard Form */}
                <div className="bg-slate-900/50 border border-slate-800/50 p-6 md:p-8 rounded-[2rem] shadow-2xl backdrop-blur-sm">
                  <InputForm 
                    profile={profile} 
                    setProfile={setProfile} 
                    onSubmit={handleSubmit}
                    isLoading={loading}
                    onStepChange={(s) => setCurrentStep(s)}
                  />
                </div>

                {/* Static visual for the right side - ONLY visible on step 1 (Gender) */}
                {currentStep === 1 && (
                  <div className="hidden md:block relative min-h-[500px] rounded-[2rem] overflow-hidden shadow-2xl border border-slate-700/30 group animate-fade-in">
                    {heroImages.map((img, index) => (
                      <div 
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === heroImageIndex ? 'opacity-100' : 'opacity-0'}`}
                      >
                         <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                         <img 
                            src={img} 
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90" 
                            alt="Fitness Motivation" 
                          />
                      </div>
                    ))}
                    
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent p-10 z-20">
                      <p className="text-white font-semibold text-lg border-l-4 border-blue-500 pl-4">"Discipline is the bridge between goals and accomplishment."</p>
                    </div>
                  </div>
                )}
              </section>
            )}
          </>
        ) : (
          <PlanDisplay plan={plan} onReset={handleReset} goalImage={resultHeroImage} />
        )}
      </main>

       {/* Footer */}
       <footer className="w-full py-8 text-center text-slate-600 text-sm border-t border-slate-800/50 mt-auto">
        <p>&copy; {new Date().getFullYear()} AI FitPlan. Powered by Gemini.</p>
      </footer>
    </div>
  );
};

export default App;