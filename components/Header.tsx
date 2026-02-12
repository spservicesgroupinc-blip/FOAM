import React from 'react';
import { Settings, ShieldCheck, LogOut, Grid, ChevronRight } from 'lucide-react';
import { User, signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';

interface HeaderProps {
  onOpenSettings: () => void;
  onShowProjects: () => void;
  user: User;
  activeProjectName?: string;
}

const Header: React.FC<HeaderProps> = ({ onOpenSettings, onShowProjects, user, activeProjectName }) => {
  const handleLogout = () => signOut(auth);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 py-3 flex items-center justify-between">
        
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={onShowProjects}>
            <div className="bg-brand-600 text-white p-2 rounded-xl shadow-lg shadow-brand-600/20 group-hover:scale-105 transition-transform">
              <ShieldCheck size={24} />
            </div>
            <div className="hidden xs:block">
              <h1 className="text-lg font-black tracking-tight text-slate-900 leading-none">
                Foam<span className="text-brand-600">Pro</span>
              </h1>
            </div>
          </div>
          
          {activeProjectName && (
            <div className="hidden sm:flex items-center gap-2 text-slate-300 px-4 border-l border-slate-100 ml-2">
              <ChevronRight size={16} />
              <span className="text-sm font-bold text-slate-500 truncate max-w-[150px]">{activeProjectName}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-3 pr-2 sm:pr-4 border-r border-slate-200">
            <button 
              onClick={onShowProjects}
              className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-all mr-1"
              title="Project Manager"
            >
              <Grid size={20} />
            </button>
            <img 
              src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || 'User')}`} 
              alt="Avatar" 
              className="w-8 h-8 rounded-full border-2 border-brand-100 hidden sm:block"
            />
            <div className="hidden md:block text-right">
              <p className="text-xs font-bold text-slate-900 leading-none">{user.displayName}</p>
              <button 
                onClick={handleLogout}
                className="text-[10px] text-slate-400 font-bold uppercase tracking-wider hover:text-red-500 transition-colors flex items-center gap-1 justify-end mt-0.5"
              >
                Logout <LogOut size={10} />
              </button>
            </div>
          </div>

          <button 
            onClick={onOpenSettings}
            className="p-2.5 text-slate-600 hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-all"
            aria-label="Settings"
          >
            <Settings size={22} />
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;