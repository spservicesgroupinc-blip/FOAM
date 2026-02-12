import React from 'react';
import { SectionData, FoamType } from '../types';
import { Trash2, Layers, Maximize, Box } from 'lucide-react';

interface SectionListProps {
  sections: SectionData[];
  onRemove: (id: string) => void;
}

const SectionList: React.FC<SectionListProps> = ({ sections, onRemove }) => {
  if (sections.length === 0) {
    return (
      <div className="text-center py-12 px-4 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 text-slate-400 mb-4">
          <Layers size={32} />
        </div>
        <h3 className="text-lg font-bold text-slate-600 mb-1">No Sections Added</h3>
        <p className="text-slate-400 text-sm max-w-xs mx-auto">Start by adding a wall, gable, or roof section to build your estimate.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sections.map((section) => (
        <div key={section.id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between transition-all hover:shadow-md group section-card">
          
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-lg ${section.foamType === FoamType.ClosedCell ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-blue-600'}`}>
              <Layers size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{section.type}</span>
                {section.isCorrugatedMetal && (
                  <span className="text-[10px] bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded font-bold uppercase">Metal +15%</span>
                )}
              </div>
              <h4 className="text-lg font-bold text-slate-800 leading-tight">{section.name}</h4>
              <p className="text-sm text-slate-500 mt-1">
                {section.foamType === FoamType.ClosedCell ? 'Closed Cell' : 'Open Cell'} • {section.depth}" Depth
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 w-full md:w-auto border-t md:border-t-0 border-slate-50 pt-4 md:pt-0 mt-2 md:mt-0">
            <div className="flex-1 md:flex-none">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs font-semibold uppercase mb-0.5">
                <Maximize size={12} /> Area
              </div>
              <p className="text-base font-bold text-slate-700">{Math.round(section.areaSqFt).toLocaleString()} <span className="text-xs font-normal text-slate-400">sq ft</span></p>
            </div>
            
            <div className="h-8 w-px bg-slate-100 hidden md:block" />

            <div className="flex-1 md:flex-none">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs font-semibold uppercase mb-0.5">
                <Box size={12} /> Volume
              </div>
              <p className="text-base font-bold text-slate-700">{Math.round(section.volumeBdFt).toLocaleString()} <span className="text-xs font-normal text-slate-400">bd ft</span></p>
            </div>

            <button 
              onClick={() => onRemove(section.id)}
              className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors ml-auto md:ml-2"
              title="Remove Section"
            >
              <Trash2 size={20} />
            </button>
          </div>

        </div>
      ))}
    </div>
  );
};

export default SectionList;
