import React from 'react';
import { AppSettings, SectionData } from '../types';
import { calculateTotals, formatCurrency } from '../utils';
import { Droplet, DollarSign, PieChart, Activity } from 'lucide-react';

interface SummaryProps {
  sections: SectionData[];
  settings: AppSettings;
}

const Summary: React.FC<SummaryProps> = ({ sections, settings }) => {
  const totals = calculateTotals(sections, settings);

  if (sections.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      
      {/* Total Cost Card */}
      <div className="bg-slate-900 rounded-[2rem] p-8 text-white shadow-2xl shadow-slate-900/30 relative overflow-hidden group border border-slate-800">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-110 transition-transform duration-500" />
        <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">
          <DollarSign size={14} className="text-brand-400" />
          Estimate Total
        </div>
        <h2 className="text-4xl font-black tracking-tighter">
          {formatCurrency(totals.totalCost, settings.currencySymbol)}
        </h2>
        <div className="mt-6 flex items-center gap-2">
           <div className="h-1 flex-1 bg-slate-800 rounded-full overflow-hidden">
             <div className="h-full bg-brand-500 w-full animate-pulse" />
           </div>
           <span className="text-[10px] text-slate-500 font-bold uppercase">Locked</span>
        </div>
      </div>

      {/* Yield Sets Card */}
      <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-6">
           <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
             <Droplet size={14} className="text-blue-500" />
             Material Sets
           </div>
           <div className="p-2 bg-blue-50 text-blue-500 rounded-lg"><Activity size={16} /></div>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-end">
             <span className="text-sm font-bold text-slate-400 uppercase tracking-tighter">Open Cell</span>
             <span className="font-black text-2xl text-slate-900 leading-none">
               {totals.openSets.toFixed(1)} <span className="text-xs text-slate-400 ml-1">SET</span>
             </span>
          </div>
          <div className="h-px bg-slate-50" />
          <div className="flex justify-between items-end">
             <span className="text-sm font-bold text-slate-400 uppercase tracking-tighter">Closed Cell</span>
             <span className="font-black text-2xl text-slate-900 leading-none">
               {totals.closedSets.toFixed(1)} <span className="text-xs text-slate-400 ml-1">SET</span>
             </span>
          </div>
        </div>
      </div>

      {/* Volume Card */}
      <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-6">
           <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
             <PieChart size={14} className="text-purple-500" />
             Total Volume
           </div>
        </div>
        <div>
          <h3 className="text-4xl font-black text-slate-900 tracking-tighter mb-1">
            {(totals.totalOpenVolume + totals.totalClosedVolume).toLocaleString()} 
          </h3>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">Board Feet</p>
        </div>
        <div className="mt-4 flex gap-1">
          <div className="h-1.5 flex-[2] bg-purple-100 rounded-full" />
          <div className="h-1.5 flex-[1] bg-slate-100 rounded-full" />
        </div>
      </div>

      {/* Surface Card */}
      <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-6">
           <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
             <Activity size={14} className="text-emerald-500" />
             Coverage
           </div>
        </div>
        <div>
          <h3 className="text-4xl font-black text-slate-900 tracking-tighter mb-1">
            {totals.totalArea.toLocaleString()} 
          </h3>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">Square Feet</p>
        </div>
        <p className="mt-4 text-[10px] text-slate-400 font-medium">Total sprayable footprint calculated.</p>
      </div>

    </div>
  );
};

export default Summary;