import React, { useState, useEffect } from 'react';
import { SectionData, SectionType, FoamType } from '../types';
import { calculateSection } from '../utils';
import { PITCH_FACTORS } from '../constants';
import { 
  Plus as PlusIcon, 
  Ruler as RulerIcon, 
  Box as BoxIcon, 
  ArrowUpRight as ArrowUpRightIcon, 
  Check as CheckIcon, 
  AlertTriangle as AlertTriangleIcon,
  Layers,
  Zap
} from 'lucide-react';

interface AddSectionFormProps {
  onAdd: (section: SectionData) => void;
  onCancel: () => void;
}

const AddSectionForm: React.FC<AddSectionFormProps> = ({ onAdd, onCancel }) => {
  const [type, setType] = useState<SectionType>(SectionType.Wall);
  const [foamType, setFoamType] = useState<FoamType>(FoamType.ClosedCell);
  
  // Form fields
  const [name, setName] = useState('');
  const [length, setLength] = useState<string>('');
  const [width, setWidth] = useState<string>(''); 
  const [height, setHeight] = useState<string>('');
  const [pitch, setPitch] = useState<number>(4);
  const [depth, setDepth] = useState<string>('3'); // Default 3 inches
  const [isCorrugatedMetal, setIsCorrugatedMetal] = useState(false);

  // Preview
  const [preview, setPreview] = useState<{ area: number, volume: number }>({ area: 0, volume: 0 });

  useEffect(() => {
    if (type === SectionType.Custom && width !== '1') {
      setWidth('1');
    }
  }, [type, width]);

  useEffect(() => {
    // Calculate live preview
    const data: Partial<SectionData> = {
      type,
      length: parseFloat(length) || 0,
      width: parseFloat(width) || 0,
      height: parseFloat(height) || 0,
      pitch,
      depth: parseFloat(depth) || 0,
      isCorrugatedMetal
    };
    setPreview(calculateSection(data));
  }, [type, length, width, height, pitch, depth, isCorrugatedMetal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const finalName = name || `${type.charAt(0) + type.slice(1).toLowerCase()} Section`;
    
    const newSection: SectionData = {
      id: crypto.randomUUID(),
      name: finalName,
      type,
      foamType,
      length: parseFloat(length) || 0,
      width: parseFloat(width) || 0,
      height: parseFloat(height) || 0,
      pitch,
      depth: parseFloat(depth) || 0,
      isCorrugatedMetal,
      areaSqFt: preview.area,
      volumeBdFt: preview.volume
    };

    onAdd(newSection);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 animate-in slide-in-from-bottom-4 duration-300">
      <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <PlusIcon className="text-brand-400" size={20} />
          New Structural Section
        </h3>
        <button type="button" onClick={onCancel} className="text-slate-400 hover:text-white text-sm font-medium transition-colors">
          Discard
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        
        {/* Type Selector */}
        <div className="grid grid-cols-4 gap-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
          {[SectionType.Wall, SectionType.Gable, SectionType.Roof, SectionType.Custom].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`py-2.5 px-1 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                type === t 
                  ? 'bg-white text-brand-600 shadow-md ring-1 ring-black/5' 
                  : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Name & Foam Type */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Label</label>
            <input
              type="text"
              placeholder="e.g. Master Bedroom Exterior"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3.5 bg-slate-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-brand-500 outline-none transition-all font-medium text-slate-800"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Material Spec</label>
            <div className="flex bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
              <button
                type="button"
                onClick={() => setFoamType(FoamType.ClosedCell)}
                className={`flex-1 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${foamType === FoamType.ClosedCell ? 'bg-white shadow-md text-brand-600 ring-1 ring-black/5' : 'text-slate-400'}`}
              >
                Closed Cell
              </button>
              <button
                type="button"
                onClick={() => setFoamType(FoamType.OpenCell)}
                className={`flex-1 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${foamType === FoamType.OpenCell ? 'bg-white shadow-md text-brand-600 ring-1 ring-black/5' : 'text-slate-400'}`}
              >
                Open Cell
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Inputs */}
        <div className="grid grid-cols-2 gap-6">
          
          {type === SectionType.Wall && (
            <>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Length (ft)</label>
                <div className="relative">
                  <RulerIcon className="absolute left-4 top-4 text-slate-300" size={18} />
                  <input required type="number" step="0.1" value={length} onChange={e => setLength(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-brand-500 outline-none transition-all font-mono" placeholder="0.0" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Height (ft)</label>
                <div className="relative">
                  <ArrowUpRightIcon className="absolute left-4 top-4 text-slate-300" size={18} />
                  <input required type="number" step="0.1" value={height} onChange={e => setHeight(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-brand-500 outline-none transition-all font-mono" placeholder="0.0" />
                </div>
              </div>
            </>
          )}

          {type === SectionType.Gable && (
            <>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Base Width (ft)</label>
                <div className="relative">
                  <RulerIcon className="absolute left-4 top-4 text-slate-300" size={18} />
                  <input required type="number" step="0.1" value={width} onChange={e => setWidth(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-brand-500 outline-none transition-all font-mono" placeholder="0.0" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Roof Pitch</label>
                <select value={pitch} onChange={e => setPitch(Number(e.target.value))} className="w-full px-4 py-3.5 bg-slate-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-brand-500 outline-none transition-all font-bold text-slate-700">
                  {PITCH_FACTORS.map(p => (
                    <option key={p.pitch} value={p.pitch}>{p.pitch}/12 Pitch</option>
                  ))}
                </select>
              </div>
            </>
          )}

          {type === SectionType.Roof && (
            <>
              <div className="space-y-1.5 col-span-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Footprint Length (ft)</label>
                <input required type="number" step="0.1" value={length} onChange={e => setLength(e.target.value)} className="w-full px-4 py-3.5 bg-slate-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-brand-500 outline-none transition-all font-mono" placeholder="0.0" />
              </div>
              <div className="space-y-1.5 col-span-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Footprint Width (ft)</label>
                <input required type="number" step="0.1" value={width} onChange={e => setWidth(e.target.value)} className="w-full px-4 py-3.5 bg-slate-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-brand-500 outline-none transition-all font-mono" placeholder="0.0" />
              </div>
              <div className="space-y-1.5 col-span-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Roof Pitch</label>
                <select value={pitch} onChange={e => setPitch(Number(e.target.value))} className="w-full px-4 py-3.5 bg-slate-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-brand-500 outline-none transition-all font-bold text-slate-700">
                  {PITCH_FACTORS.map(p => (
                    <option key={p.pitch} value={p.pitch}>{p.pitch}/12 Slope Factor</option>
                  ))}
                </select>
              </div>
            </>
          )}

          {type === SectionType.Custom && (
            <div className="space-y-1.5 col-span-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Total Surface Area (sq ft)</label>
              <input required type="number" step="0.1" value={length} onChange={e => setLength(e.target.value)} className="w-full px-4 py-3.5 bg-slate-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-brand-500 outline-none transition-all font-mono" placeholder="0.0" />
            </div>
          )}

          <div className="space-y-1.5 col-span-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Target Thickness (Inches)</label>
            <div className="relative">
              <BoxIcon className="absolute left-4 top-4 text-slate-300" size={18} />
              <input required type="number" step="0.5" value={depth} onChange={e => setDepth(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-brand-500 outline-none transition-all font-mono" placeholder="0.0" />
            </div>
          </div>
        </div>

        {/* Professional "To Metal" Button Component */}
        <div 
          onClick={() => setIsCorrugatedMetal(!isCorrugatedMetal)}
          className={`cursor-pointer rounded-2xl p-5 border-2 transition-all flex items-center justify-between group shadow-sm ${isCorrugatedMetal ? 'border-brand-500 bg-brand-50/50' : 'border-slate-100 bg-white hover:border-slate-200'}`}
        >
          <div className="flex items-center gap-4">
             <div className={`p-3 rounded-xl transition-all ${isCorrugatedMetal ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/20 rotate-12' : 'bg-slate-100 text-slate-400 group-hover:scale-110'}`}>
                {isCorrugatedMetal ? <Zap size={20} /> : <AlertTriangleIcon size={20} />}
             </div>
             <div>
               <p className={`font-black text-sm uppercase tracking-tight ${isCorrugatedMetal ? 'text-brand-700' : 'text-slate-600'}`}>To Metal Mode</p>
               <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Adds 15% for corrugated surface expansion</p>
             </div>
          </div>
          <div className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${isCorrugatedMetal ? 'bg-brand-600' : 'bg-slate-200'}`}>
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 shadow-sm ${isCorrugatedMetal ? 'left-7' : 'left-1'}`} />
          </div>
        </div>

        {/* Engineering Summary Preview */}
        <div className="bg-slate-900 rounded-2xl p-6 text-white flex justify-between items-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/10 rounded-full -mr-8 -mt-8 blur-xl" />
            <div className="relative z-10">
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Estimated Volume</p>
              <p className="text-2xl font-black">{preview.volume.toLocaleString(undefined, { maximumFractionDigits: 1 })} <span className="text-xs text-brand-400 font-bold">BD FT</span></p>
            </div>
            <div className="text-right relative z-10">
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Surface Area</p>
              <p className="text-2xl font-black">{preview.area.toLocaleString(undefined, { maximumFractionDigits: 1 })} <span className="text-xs text-brand-400 font-bold">SQ FT</span></p>
            </div>
        </div>

        <button
          type="submit"
          disabled={preview.area <= 0}
          className="w-full bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brand-700 text-white font-black py-4.5 rounded-2xl shadow-2xl shadow-brand-600/30 active:scale-95 transition-all flex items-center justify-center gap-3 group"
        >
          <Layers size={20} className="group-hover:translate-y-[-2px] transition-transform" />
          Add To Project Build
        </button>

      </form>
    </div>
  );
};

export default AddSectionForm;