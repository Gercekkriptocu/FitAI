import React, { useState, useEffect } from 'react';
import { Goal } from '../types';
import { Loader2, BrainCircuit } from 'lucide-react';

interface LoadingScreenProps {
  goal: Goal;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ goal }) => {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);

  // High quality aesthetic female fitness models
  const images = [
    "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1200&auto=format&fit=crop", // Yoga stretch/Flexibility
    "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1200&auto=format&fit=crop", // Moody lighting, focus
    "https://images.unsplash.com/photo-1609600122976-96b541a7924c?q=80&w=1200&auto=format&fit=crop", // Abs/Definition
    "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=1200&auto=format&fit=crop", // Sprinter/Runner
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop", // Squat/Lower Body
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop", // Core/Mat work
    "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1200&auto=format&fit=crop", // Gym setting/Weights
    "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=1200&auto=format&fit=crop", // Bicep/Strength
    "https://images.unsplash.com/photo-1434608519344-49d77a699ded?q=80&w=1200&auto=format&fit=crop", // Outdoor/Active
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop", // Warmup/Stretch
  ];

  // Scientifically accurate facts and motivational quotes
  const texts = [
    { t: "Analyzing metabolic rate...", s: "Optimizing your caloric baseline for results." },
    { t: "Protein has a high thermic effect", s: "Your body burns more calories digesting protein than carbs or fat." },
    { t: "Sleep is the anabolic window", s: "Muscle tissue repairs and grows primarily during deep sleep." },
    { t: "Progressive overload is king", s: "Consistently challenging your muscles is the only way to grow." },
    { t: "Compound movements drive efficiency", s: "Squats and deadlifts recruit the most muscle fibers at once." },
    { t: "The body achieves what the mind believes", s: "Your mindset determines your limit." },
    { t: "Hydration impacts strength", s: "Even 2% dehydration can reduce strength output by 10%." },
    { t: "Consistency beats intensity", s: "A mediocre plan followed consistently beats a perfect plan followed sporadically." },
    { t: "Discipline is freedom", s: "The freedom to be the best version of yourself." },
    { t: "Resistance training increases bone density", s: "Protecting your future self with every rep." },
    { t: "Muscle is metabolically active", s: "Building muscle increases your resting metabolic rate." },
    { t: "Recovery is part of training", s: "Overtraining leads to regression, not progression." },
    { t: "Motivation gets you started", s: "Habit is what keeps you going." },
    { t: "You don't have to be great to start", s: "But you have to start to be great." },
    { t: "Checking macronutrient ratios...", s: "Balancing proteins, fats, and carbs for your specific goal." },
    { t: "Suffer the pain of discipline", s: "Or suffer the pain of regret." },
    { t: "Creatine monohydrate works", s: "One of the most researched supplements for power output." },
    { t: "Neat Activity (NEAT) matters", s: "Daily walking burns significant calories without stress." },
    { t: "Your body is your most priceless possession", s: "Take care of it." },
    { t: "Designing your training split...", s: "Allocating volume to prioritize your weak points." },
    { t: "Strength is a skill", s: "Practice your lifts like you practice a sport." },
    { t: "Don't count the days", s: "Make the days count." },
    { t: "Post-workout nutrition aids recovery", s: "Replenishing glycogen and amino acids accelerates repair." },
    { t: "The only bad workout", s: "Is the one that didn't happen." },
    { t: "Calculating optimal volume...", s: "Ensuring you stimulate growth without burnout." }
  ];

  useEffect(() => {
    // Random initial start
    setQuoteIndex(Math.floor(Math.random() * texts.length));
    setImageIndex(Math.floor(Math.random() * images.length));
    
    const textInterval = setInterval(() => {
      setQuoteIndex(prev => {
        let next = Math.floor(Math.random() * texts.length);
        while (next === prev) next = Math.floor(Math.random() * texts.length);
        return next;
      });
    }, 4500);

    const imageInterval = setInterval(() => {
      setImageIndex(prev => (prev + 1) % images.length);
    }, 6000);

    return () => {
      clearInterval(textInterval);
      clearInterval(imageInterval);
    };
  }, []);

  return (
    <div className="relative w-full h-[600px] md:h-[700px] rounded-[2rem] overflow-hidden shadow-2xl bg-slate-900 border border-slate-700/50">
      
      {/* Background Image Layer with Crossfade Effect */}
      {images.map((img, index) => (
        <div 
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === imageIndex ? 'opacity-100' : 'opacity-0'}`}
        >
          <img 
            src={img} 
            alt="Fitness Motivation" 
            className="w-full h-full object-cover opacity-60 scale-105 animate-[pulse_15s_ease-in-out_infinite]"
          />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-slate-900/30"></div>
        </div>
      ))}

      {/* Content Layer */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-8 space-y-10">
        
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 animate-pulse"></div>
          <BrainCircuit size={80} className="text-blue-400 animate-bounce relative z-10 drop-shadow-[0_0_15px_rgba(59,130,246,0.6)]" />
        </div>

        <div className="space-y-4 max-w-3xl min-h-[180px] flex flex-col justify-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight animate-fade-in transition-all duration-500 leading-tight drop-shadow-2xl">
            {texts[quoteIndex].t}
          </h2>
          {texts[quoteIndex].s && (
             <p className="text-lg md:text-2xl text-blue-200 font-light italic animate-fade-in transition-all duration-500 drop-shadow-md">
              {texts[quoteIndex].s}
            </p>
          )}
        </div>

        <div className="absolute bottom-12 flex items-center gap-3 text-slate-200 bg-slate-900/40 px-8 py-3 rounded-full backdrop-blur-md border border-slate-600/50 shadow-xl">
           <Loader2 className="animate-spin text-blue-500" size={20} />
           <span className="text-xs md:text-sm font-semibold tracking-widest uppercase">AI Architect is designing your plan</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;