import React, { useRef, useState, useEffect } from 'react';
import { FullPlan, ExerciseLog, ProgressHistory, Exercise } from '../types';
import { Printer, RefreshCw, Flame, Beef, Activity, Info, Shuffle, Save, History, LayoutGrid, List, BarChart3, X, Calendar, Heart, Scale, Edit2, Check } from 'lucide-react';

interface PlanDisplayProps {
  plan: FullPlan;
  onReset: () => void;
  goalImage: string;
}

const STORAGE_KEY = 'ai_fitplan_progress';
const DAY_NAMES_KEY = 'ai_fitplan_daynames';

const PlanDisplay: React.FC<PlanDisplayProps> = ({ plan, onReset, goalImage }) => {
  const componentRef = useRef<HTMLDivElement>(null);
  const [history, setHistory] = useState<ProgressHistory>({});
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [dayNames, setDayNames] = useState<Record<number, string>>({});
  const [editingDay, setEditingDay] = useState<number | null>(null);
  const [tempDayName, setTempDayName] = useState('');

  // Load history and custom day names
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setHistory(JSON.parse(saved));

    const savedNames = localStorage.getItem(DAY_NAMES_KEY);
    if (savedNames) setDayNames(JSON.parse(savedNames));
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const saveLog = (exerciseName: string, weight: number, reps: number) => {
    const newLog: ExerciseLog = { date: new Date().toISOString(), weight, reps };
    const updatedHistory = { ...history };
    
    if (!updatedHistory[exerciseName]) {
      updatedHistory[exerciseName] = [];
    }
    updatedHistory[exerciseName].push(newLog);
    
    setHistory(updatedHistory);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
  };

  const saveDayName = (index: number) => {
    const newNames = { ...dayNames, [index]: tempDayName };
    setDayNames(newNames);
    localStorage.setItem(DAY_NAMES_KEY, JSON.stringify(newNames));
    setEditingDay(null);
  };

  const getRecentLogs = () => {
    const logs: {name: string, log: ExerciseLog}[] = [];
    Object.keys(history).forEach(key => {
        const items = history[key];
        if(items.length > 0) {
            logs.push({ name: key, log: items[items.length - 1] });
        }
    });
    return logs.sort((a,b) => new Date(b.log.date).getTime() - new Date(a.log.date).getTime());
  };

  return (
    <div className="space-y-10 animate-fade-in pb-20 max-w-7xl mx-auto">
      
      {/* Motivational Quote */}
      <div className="text-center py-4 px-6 bg-slate-800/30 rounded-full border border-slate-700/50 inline-block mx-auto w-full backdrop-blur-sm">
        <p className="italic text-slate-300">"{plan.motivationQuote}"</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="glass-panel p-5 rounded-2xl border-l-4 border-yellow-500 relative overflow-hidden group hover:bg-slate-800/60 transition-all">
            <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Calories</h3>
            <div className="text-2xl font-bold text-white mb-1">{plan.calories}</div>
            <p className="text-[10px] text-slate-500">Daily Target</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border-l-4 border-blue-500 relative overflow-hidden group hover:bg-slate-800/60 transition-all">
            <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Protein</h3>
            <div className="text-2xl font-bold text-white mb-1">{plan.protein}g</div>
            <p className="text-[10px] text-slate-500">Daily Target</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border-l-4 border-emerald-500 relative overflow-hidden group hover:bg-slate-800/60 transition-all lg:col-span-2">
            <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Split</h3>
            <div className="text-xl font-bold text-white mb-1 leading-tight truncate">{plan.splitName}</div>
            <p className="text-[10px] text-slate-500">Training Frequency</p>
        </div>

         <div className="glass-panel p-5 rounded-2xl border-l-4 border-purple-500 relative overflow-hidden group hover:bg-slate-800/60 transition-all">
            <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">BMI</h3>
            <div className="text-2xl font-bold text-white mb-1">{plan.bmi}</div>
            <p className="text-[10px] text-slate-500 truncate">{plan.bmiCategory}</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border-l-4 border-red-500 relative overflow-hidden group hover:bg-slate-800/60 transition-all">
             <div className="absolute top-1 right-2 p-1 opacity-20">
                <Heart size={24} />
            </div>
            <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Max HR</h3>
            <div className="text-2xl font-bold text-white mb-1">{plan.maxHeartRate}</div>
            <p className="text-[10px] text-slate-500">BPM (Est.)</p>
        </div>

         <div className="glass-panel p-5 rounded-2xl border-l-4 border-pink-500 relative overflow-hidden group hover:bg-slate-800/60 transition-all xl:col-span-6 flex justify-between items-center px-8">
            <div>
              <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Ideal Weight Range</h3>
              <div className="text-2xl font-bold text-white mb-1">{plan.idealWeight}</div>
              <p className="text-[10px] text-slate-500">Based on Devine Formula</p>
            </div>
             <Scale className="text-pink-500 opacity-50" size={48} />
        </div>
      </div>

      {/* Hero Image for Result */}
      <div className="bg-slate-800 rounded-3xl overflow-hidden shadow-2xl relative print:hidden border border-slate-700/50 group">
        <div className="relative h-48 md:h-64">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10"></div>
            <img src={goalImage} alt="Fitness Goal" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute bottom-0 left-0 p-8 z-20">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Your Personalized Routine</h2>
                <div className="flex gap-2 flex-wrap">
                    {plan.nutritionTips.slice(0, 3).map((tip, idx) => (
                         <span key={idx} className="bg-slate-800/80 backdrop-blur-sm text-xs px-3 py-1 rounded-full border border-slate-600 text-slate-300">
                            {tip}
                         </span>
                    ))}
                </div>
            </div>
        </div>
      </div>
      
      {/* View Toggles & Actions */}
      <div className="flex flex-wrap justify-between items-center print:hidden gap-4">
         <h2 className="text-2xl font-bold text-white flex items-center gap-2"><Calendar className="text-blue-500" /> Schedule</h2>
         <div className="flex gap-3">
             <button 
                onClick={() => setShowHistoryModal(true)}
                className="bg-slate-800 border border-slate-700 text-slate-300 hover:text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
             >
                <History size={18} /> History
             </button>
             <div className="bg-slate-800 p-1 rounded-lg border border-slate-700 flex gap-1">
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                >
                  <List size={20} />
                </button>
                <button 
                  onClick={() => setViewMode('calendar')}
                  className={`p-2 rounded-md transition-colors ${viewMode === 'calendar' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                >
                  <LayoutGrid size={20} />
                </button>
             </div>
         </div>
      </div>

      {/* Workout Schedule */}
      <div ref={componentRef} className="print:text-black print:bg-white">
        <div className={viewMode === 'calendar' ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' : 'space-y-6'}>
            {plan.workoutRoutine.map((day, index) => (
                <div key={index} className={`glass-panel p-0 rounded-2xl overflow-hidden border border-slate-700/50 print:border-gray-300 print:shadow-none print:break-inside-avoid ${viewMode === 'calendar' ? 'flex flex-col h-full' : ''}`}>
                    <div className="bg-slate-800/50 p-4 border-b border-slate-700/50 flex items-center justify-between print:bg-gray-100 print:border-gray-300 group/header">
                        <div className="flex items-center gap-3 w-full">
                            <div className="bg-blue-600 w-1.5 h-8 rounded-full print:bg-black"></div>
                            <div className="flex-grow">
                                {editingDay === index ? (
                                  <div className="flex items-center gap-2">
                                    <input 
                                      className="bg-slate-900 border border-slate-600 rounded px-2 py-1 text-white text-sm outline-none focus:border-blue-500 w-full"
                                      value={tempDayName}
                                      onChange={(e) => setTempDayName(e.target.value)}
                                      autoFocus
                                    />
                                    <button onClick={() => saveDayName(index)} className="text-emerald-500 hover:text-emerald-400"><Check size={18} /></button>
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-2">
                                    <h3 className="text-lg font-bold text-white print:text-black cursor-pointer hover:text-blue-400 transition-colors" onClick={() => { setEditingDay(index); setTempDayName(dayNames[index] || day.dayName); }}>
                                      {dayNames[index] || day.dayName}
                                    </h3>
                                    <Edit2 size={12} className="opacity-0 group-hover/header:opacity-50 text-slate-400" />
                                  </div>
                                )}
                                <p className="text-sm text-blue-400 print:text-gray-600">{day.focusArea}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="p-2 sm:p-4 flex-grow">
                        {day.exercises.length > 0 ? (
                            <div className="grid gap-4">
                              {day.exercises.map((ex, i) => (
                                <ExerciseCard 
                                  key={i} 
                                  exercise={ex} 
                                  history={history[ex.name] || []} 
                                  onSaveLog={(w, r) => saveLog(ex.name, w, r)} 
                                  mini={viewMode === 'calendar'}
                                  exerciseIndex={i}
                                  dayIndex={index}
                                />
                              ))}
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center p-6 text-center text-slate-500 print:text-gray-500 italic min-h-[150px]">
                                Active Recovery / Rest Day
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6 print:hidden">
        <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-8 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-slate-900/50"
        >
            <Printer size={18} /> Print / Save PDF
        </button>
        <button 
            onClick={onReset}
            className="flex items-center gap-2 text-slate-400 hover:text-white px-6 py-3 rounded-xl font-medium transition-colors"
        >
            <RefreshCw size={18} /> Start Over
        </button>
      </div>

      {/* History Modal */}
      {showHistoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
            <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col shadow-2xl">
                <div className="p-6 border-b border-slate-700 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-2"><BarChart3 className="text-emerald-500" /> Progress Log</h2>
                    <button onClick={() => setShowHistoryModal(false)} className="text-slate-400 hover:text-white bg-slate-800 p-2 rounded-full hover:bg-slate-700 transition-colors"><X size={20} /></button>
                </div>
                <div className="p-6 overflow-y-auto">
                    {getRecentLogs().length === 0 ? (
                        <div className="text-center py-10 text-slate-500">
                            <History size={48} className="mx-auto mb-4 opacity-50" />
                            <p>No workouts logged yet. Start tracking your lifts!</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {getRecentLogs().map((item, idx) => (
                                <div key={idx} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 flex justify-between items-center">
                                    <div>
                                        <h4 className="font-bold text-white">{item.name}</h4>
                                        <p className="text-xs text-slate-400">{new Date(item.log.date).toLocaleDateString()} • {new Date(item.log.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-2xl font-bold text-emerald-400">{item.log.weight}</span> <span className="text-sm text-slate-500">kg</span>
                                        <div className="text-xs text-slate-400">{item.log.reps} reps</div>
                                    </div>
                                </div>
                            ))}
                             <button 
                                onClick={() => { localStorage.removeItem(STORAGE_KEY); setHistory({}); }}
                                className="w-full mt-4 py-3 text-sm text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-xl border border-transparent hover:border-red-900/50 transition-all"
                             >
                                Clear History
                             </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
      )}

    </div>
  );
};

// Robust image mapping based on muscle/type + hashing to ensure variety
const getMuscleImage = (exerciseName: string, target?: string, dayIndex: number = 0, exIndex: number = 0) => {
  const name = exerciseName.toLowerCase();
  const t = target?.toLowerCase() || '';

  // Specific high-quality IDs matching exercise form/type
  const map: Record<string, string[]> = {
    chest: ['photo-1571019614242-c5c5dee9f50b', 'photo-1534438327276-14e5300c3a48', 'photo-1581009146145-b5ef050c2e1e'], // Bench, Press
    back: ['photo-1603287681836-e174ce71808e', 'photo-1521804906057-1df8fdb718b7', 'photo-1598971639058-211a74a96ded'], // Rows, Pullups
    legs: ['photo-1574680096145-d05b474e2155', 'photo-1434608519344-49d77a699ded', 'photo-1579758629938-03607ccdbaba'], // Squats, Lunges
    arms: ['photo-1581009146145-b5ef050c2e1e', 'photo-1605296867304-46d5465a13f1', 'photo-1583454110551-21f2fa2afe61'], // Curls, Extensions
    shoulders: ['photo-1541534741688-6078c6bfb5c5', 'photo-1532029837206-abbe2b7620e3', 'photo-1599058945522-28d584b6f0ff'], // Press, Lateral Raise
    cardio: ['photo-1538805060512-e282813563bd', 'photo-1552674605-db6ffd4facb5', 'photo-1594882645126-14020914d58d'], // Running, HIIT
    abs: ['photo-1571019613454-1cb2f99b2d8b', 'photo-1609600122976-96b541a7924c', 'photo-1599058945522-28d584b6f0ff'], // Plank, Crunch
    stretch: ['photo-1518611012118-696072aa579a', 'photo-1552196563-55cd4e45efb3', 'photo-1544367563-12123d896889'] // Yoga
  };

  let pool = [...map.chest, ...map.back, ...map.legs]; // default fallback

  // Keyword priority matching
  if (name.includes('squat') || name.includes('leg press') || name.includes('lunge')) pool = map.legs;
  else if (name.includes('deadlift')) pool = ['photo-1517836357463-d25dfeac3438', 'photo-1603287681836-e174ce71808e']; // Specific deadlift vibe
  else if (name.includes('bench') || name.includes('push up') || name.includes('chest')) pool = map.chest;
  else if (name.includes('pull') || name.includes('row') || name.includes('lat')) pool = map.back;
  else if (name.includes('curl') || name.includes('tricep') || name.includes('extension') || name.includes('dip')) pool = map.arms;
  else if (name.includes('press') || name.includes('raise') || name.includes('deltoid')) pool = map.shoulders;
  else if (name.includes('run') || name.includes('jump') || name.includes('cardio') || name.includes('hiit')) pool = map.cardio;
  else if (name.includes('plank') || name.includes('crunch') || name.includes('sit up') || name.includes('core')) pool = map.abs;
  else if (name.includes('yoga') || name.includes('stretch')) pool = map.stretch;
  // Fallback to target muscle provided by AI
  else if (t.includes('chest')) pool = map.chest;
  else if (t.includes('back')) pool = map.back;
  else if (t.includes('leg')) pool = map.legs;
  else if (t.includes('arm')) pool = map.arms;
  else if (t.includes('shoulder')) pool = map.shoulders;
  else if (t.includes('cardio')) pool = map.cardio;
  else if (t.includes('core') || t.includes('abs')) pool = map.abs;

  // Use hashing logic to pick a consistent but "random" image from the pool based on the name
  const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) + dayIndex + exIndex;
  const imageId = pool[hash % pool.length];
  
  return `https://images.unsplash.com/${imageId}?q=80&w=600&auto=format&fit=crop`;
};

// Sub-component for individual exercises
const ExerciseCard: React.FC<{
  exercise: Exercise;
  history: ExerciseLog[];
  onSaveLog: (w: number, r: number) => void;
  mini?: boolean;
  exerciseIndex: number;
  dayIndex: number;
}> = ({ exercise, history, onSaveLog, mini, exerciseIndex, dayIndex }) => {
  const [showVariations, setShowVariations] = useState(false);
  const [showLogger, setShowLogger] = useState(false);
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');

  const lastLog = history.length > 0 ? history[history.length - 1] : null;

  const handleSave = () => {
    if(weight && reps) {
      onSaveLog(parseFloat(weight), parseFloat(reps));
      setWeight('');
      setReps('');
      setShowLogger(false);
    }
  };

  // Pass dayIndex and exerciseIndex to ensures different visuals even for similar items if pool allows
  const exerciseImage = getMuscleImage(exercise.name, exercise.targetMuscle, dayIndex, exerciseIndex);

  return (
    <div className="bg-slate-800/40 rounded-xl overflow-hidden border border-slate-700/50 hover:border-slate-600 transition-all print:border-gray-200 group">
      <div className={`flex ${mini ? 'flex-col' : 'flex-row'} gap-4`}>
        
        {/* Exercise Image */}
        <div className={`${mini ? 'w-full h-32' : 'w-24 h-24 sm:w-32 sm:h-32'} flex-shrink-0 bg-slate-900 relative overflow-hidden`}>
          <img 
            src={exerciseImage} 
            alt={exercise.name} 
            loading="lazy"
            className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" 
          />
        </div>

        {/* Content */}
        <div className="flex-grow p-4 pt-0 sm:pt-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
            <div>
               <h4 className="font-bold text-white text-lg flex items-center gap-2 print:text-black leading-tight">
                 {exercise.name}
                 {exercise.variations && exercise.variations.length > 0 && (
                   <button 
                    onClick={() => setShowVariations(!showVariations)}
                    className="text-slate-500 hover:text-blue-400 transition-colors print:hidden" 
                    title="Show Variations"
                   >
                     <Shuffle size={16} />
                   </button>
                 )}
               </h4>
               <p className="text-xs text-blue-400 font-medium uppercase tracking-wide mt-0.5">{exercise.targetMuscle}</p>
               
               <div className="flex flex-wrap items-center gap-2 mt-2 text-sm text-slate-300 print:text-gray-700">
                 <span className="bg-slate-700/50 px-2 py-0.5 rounded border border-slate-600 print:bg-gray-100 print:text-black">{exercise.sets} sets</span>
                 <span className="bg-slate-700/50 px-2 py-0.5 rounded border border-slate-600 print:bg-gray-100 print:text-black">{exercise.reps} reps</span>
               </div>
               
               {lastLog && (
                 <div className="mt-2 text-xs text-emerald-400 flex items-center gap-1 print:hidden bg-emerald-900/20 px-2 py-1 rounded inline-flex">
                   <History size={12} /> Last: {lastLog.weight}kg x {lastLog.reps}
                 </div>
               )}
            </div>

            <div className="flex items-center gap-2 print:hidden mt-2 sm:mt-0">
               <button 
                 onClick={() => setShowLogger(!showLogger)}
                 className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${showLogger ? 'bg-blue-600 border-blue-500 text-white' : 'bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700'}`}
               >
                 {showLogger ? 'Cancel' : 'Log'}
               </button>
            </div>
          </div>

          {/* Variations Dropdown */}
          {showVariations && exercise.variations && (
            <div className="mt-3 p-3 bg-slate-900/50 rounded-lg text-sm border border-slate-700/50 print:block print:bg-transparent print:border-0">
              <p className="text-slate-400 mb-2 text-xs uppercase tracking-wider">Alternative Options:</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                {exercise.variations.map((v, idx) => (
                  <li key={idx}>{v}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Logger Input */}
          {showLogger && (
            <div className="mt-3 p-3 bg-slate-700/30 rounded-lg flex items-end gap-3 animate-fade-in print:hidden">
               <div>
                 <label className="text-[10px] text-slate-400 uppercase block mb-1">Weight</label>
                 <input 
                   type="number" 
                   className="w-16 bg-slate-900 border border-slate-600 rounded p-1.5 text-white text-sm focus:border-blue-500 outline-none" 
                   value={weight}
                   onChange={e => setWeight(e.target.value)}
                 />
               </div>
               <div>
                 <label className="text-[10px] text-slate-400 uppercase block mb-1">Reps</label>
                 <input 
                   type="number" 
                   className="w-14 bg-slate-900 border border-slate-600 rounded p-1.5 text-white text-sm focus:border-blue-500 outline-none" 
                   value={reps}
                   onChange={e => setReps(e.target.value)}
                 />
               </div>
               <button 
                 onClick={handleSave}
                 className="bg-emerald-600 hover:bg-emerald-500 text-white p-2 rounded-lg transition-colors"
               >
                 <Save size={16} />
               </button>
            </div>
          )}
          
          {exercise.notes && !mini && (
            <p className="mt-2 text-xs text-slate-500 italic print:text-gray-500">{exercise.notes}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlanDisplay;