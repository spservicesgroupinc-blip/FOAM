import React from 'react';
import { AppSettings } from '../types';
import { X, Settings as SettingsIcon, Save } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onSave: (newSettings: AppSettings) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, settings, onSave }) => {
  const [localSettings, setLocalSettings] = React.useState<AppSettings>(settings);

  React.useEffect(() => {
    setLocalSettings(settings);
  }, [settings, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(localSettings);
    onClose();
  };

  const handleChange = (category: 'openCell' | 'closedCell', field: 'yield' | 'costPerSet', value: string) => {
    const numValue = parseFloat(value) || 0;
    setLocalSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: numValue
      }
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-100 rounded-lg text-slate-700">
              <SettingsIcon size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Configuration</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-8">
          
          {/* Open Cell Settings */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Open Cell Foam</h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Yield per Set (Board Feet)</label>
                <input
                  type="number"
                  value={localSettings.openCell.yield}
                  onChange={(e) => handleChange('openCell', 'yield', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all font-mono text-slate-800"
                />
                <p className="text-xs text-slate-400">Standard: ~16,000 bd ft</p>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Cost per Set ($)</label>
                <input
                  type="number"
                  value={localSettings.openCell.costPerSet}
                  onChange={(e) => handleChange('openCell', 'costPerSet', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all font-mono text-slate-800"
                />
              </div>
            </div>
          </div>

          <div className="h-px bg-slate-100" />

          {/* Closed Cell Settings */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Closed Cell Foam</h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Yield per Set (Board Feet)</label>
                <input
                  type="number"
                  value={localSettings.closedCell.yield}
                  onChange={(e) => handleChange('closedCell', 'yield', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all font-mono text-slate-800"
                />
                <p className="text-xs text-slate-400">Standard: ~4,500 - 5,000 bd ft</p>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Cost per Set ($)</label>
                <input
                  type="number"
                  value={localSettings.closedCell.costPerSet}
                  onChange={(e) => handleChange('closedCell', 'costPerSet', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all font-mono text-slate-800"
                />
              </div>
            </div>
          </div>

        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50">
          <button
            onClick={handleSave}
            className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-lg shadow-brand-500/30 active:scale-95"
          >
            <Save size={18} />
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
