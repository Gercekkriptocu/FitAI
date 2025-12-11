import React from 'react';
import { Dumbbell } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="w-full p-6 flex justify-between items-center bg-slate-800/50 backdrop-blur-md sticky top-0 z-50 border-b border-white/5">
      <div className="flex items-center gap-2 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400 cursor-pointer" onClick={() => window.location.reload()}>
        <Dumbbell className="text-blue-500" />
        AI FitPlan
      </div>
      <div className="text-sm text-slate-400 hidden sm:block">Scientifically Backed. AI Powered.</div>
    </nav>
  );
};

export default Navbar;