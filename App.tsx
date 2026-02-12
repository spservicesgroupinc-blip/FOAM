import React, { useState, useEffect, useRef } from 'react';
import { SectionData, AppSettings, Project } from './types';
import { DEFAULT_SETTINGS } from './constants';
import Header from './components/Header';
import Summary from './components/Summary';
import SectionList from './components/SectionList';
import AddSectionForm from './components/AddSectionForm';
import SettingsModal from './components/SettingsModal';
import ProjectList from './components/ProjectList';
import NewProjectModal from './components/NewProjectModal';
import Login from './components/Login';
import { auth, db } from './lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, onSnapshot, setDoc, collection, query, orderBy, deleteDoc } from 'firebase/firestore';
import { Plus, CloudCheck, CloudOff, RefreshCw, FolderOpen, UserCircle } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'synced' | 'syncing' | 'error'>('synced');
  
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAddingSection, setIsAddingSection] = useState(false);
  const [isNewProjectOpen, setIsNewProjectOpen] = useState(false);
  const [showProjectList, setShowProjectList] = useState(true);

  // Authentication Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
      if (!currentUser) {
        setProjects([]);
        setCurrentProjectId(null);
        setIsDataLoaded(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // Firestore Sync - Load All Projects
  useEffect(() => {
    if (!user) return;

    const projectsRef = collection(db, 'users', user.uid, 'projects');
    const q = query(projectsRef, orderBy('updatedAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const projectsData: Project[] = [];
      snapshot.forEach((doc) => {
        projectsData.push(doc.data() as Project);
      });
      setProjects(projectsData);
      setIsDataLoaded(true);
    }, (error) => {
      console.error("Firestore Sync Error:", error);
      setSyncStatus('error');
    });

    return () => unsubscribe();
  }, [user]);

  const activeProject = projects.find(p => p.id === currentProjectId);

  // Auto-save logic for the active project
  useEffect(() => {
    if (!user || !activeProject || !currentProjectId) return;

    const saveTimeout = setTimeout(async () => {
      setSyncStatus('syncing');
      try {
        const projectDoc = doc(db, 'users', user.uid, 'projects', currentProjectId);
        await setDoc(projectDoc, {
          ...activeProject,
          updatedAt: new Date().toISOString()
        }, { merge: true });
        setSyncStatus('synced');
      } catch (err) {
        setSyncStatus('error');
      }
    }, 1000);

    return () => clearTimeout(saveTimeout);
  }, [activeProject, user, currentProjectId]);

  const handleCreateProject = async (name: string, customer: string) => {
    if (!user) return;
    const id = crypto.randomUUID();
    const newProject: Project = {
      id,
      name,
      customerName: customer,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      sections: [],
      settings: DEFAULT_SETTINGS
    };
    
    const projectDoc = doc(db, 'users', user.uid, 'projects', id);
    await setDoc(projectDoc, newProject);
    setCurrentProjectId(id);
    setShowProjectList(false);
  };

  const handleDeleteProject = async (id: string) => {
    if (!user) return;
    if (window.confirm("Delete this project and all its data?")) {
      await deleteDoc(doc(db, 'users', user.uid, 'projects', id));
      if (currentProjectId === id) setCurrentProjectId(null);
    }
  };

  const updateActiveProject = (updates: Partial<Project>) => {
    if (!currentProjectId) return;
    setProjects(prev => prev.map(p => p.id === currentProjectId ? { ...p, ...updates } : p));
  };

  if (authLoading) return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-slate-400 font-medium animate-pulse">Initializing Terminal...</p>
      </div>
    </div>
  );

  if (!user) return <Login />;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-20 font-sans">
      <Header 
        user={user} 
        onOpenSettings={() => setIsSettingsOpen(true)}
        onShowProjects={() => setShowProjectList(true)}
        activeProjectName={activeProject?.name}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        
        {showProjectList ? (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Active Projects</h2>
                <p className="text-slate-500 font-medium">Manage and access customer estimates</p>
              </div>
              <button 
                onClick={() => setIsNewProjectOpen(true)}
                className="bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 px-8 rounded-2xl shadow-xl shadow-brand-600/20 transition-all flex items-center gap-2"
              >
                <Plus size={20} />
                New Estimate
              </button>
            </div>
            
            {!isDataLoaded ? (
              <div className="py-20 text-center"><RefreshCw className="animate-spin mx-auto text-slate-300" size={32} /></div>
            ) : (
              <ProjectList 
                projects={projects} 
                onSelect={(id) => { setCurrentProjectId(id); setShowProjectList(false); }}
                onDelete={handleDeleteProject}
              />
            )}
          </div>
        ) : activeProject ? (
          <div className="space-y-8">
            {/* Project Context Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                  <UserCircle size={32} className="text-brand-500" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-brand-100 text-brand-700 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">Active File</span>
                    <div className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ${syncStatus === 'synced' ? 'text-emerald-500' : 'text-blue-500'}`}>
                      {syncStatus === 'synced' ? <><CloudCheck size={12} /> Cloud Secure</> : <><RefreshCw size={12} className="animate-spin" /> Syncing</>}
                    </div>
                  </div>
                  <h2 className="text-2xl font-black text-slate-900">{activeProject.name}</h2>
                  <p className="text-sm text-slate-500 font-medium">Customer: <span className="text-slate-800 font-bold">{activeProject.customerName}</span></p>
                </div>
              </div>

              <div className="flex gap-2">
                 <button 
                   onClick={() => setShowProjectList(true)}
                   className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2"
                 >
                   <FolderOpen size={16} /> All Projects
                 </button>
                 {!isAddingSection && (
                   <button 
                     onClick={() => setIsAddingSection(true)}
                     className="px-6 py-2.5 bg-brand-600 text-white rounded-xl text-xs font-bold hover:bg-brand-700 transition-all flex items-center gap-2 shadow-lg shadow-brand-500/20"
                   >
                     <Plus size={16} /> New Section
                   </button>
                 )}
              </div>
            </div>

            <Summary sections={activeProject.sections} settings={activeProject.settings} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                {isAddingSection ? (
                  <AddSectionForm 
                    onAdd={(s) => {
                      updateActiveProject({ sections: [...activeProject.sections, s] });
                      setIsAddingSection(false);
                    }} 
                    onCancel={() => setIsAddingSection(false)} 
                  />
                ) : (
                  <SectionList 
                    sections={activeProject.sections} 
                    onRemove={(id) => updateActiveProject({ sections: activeProject.sections.filter(s => s.id !== id) })} 
                  />
                )}
              </div>
              <div className="hidden lg:block">
                 {/* Tips & Meta Info could go here */}
                 <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
                   <h3 className="font-bold text-slate-900 mb-4">Project Summary</h3>
                   <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Created:</span>
                        <span className="font-medium text-slate-600">{new Date(activeProject.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Total Sections:</span>
                        <span className="font-medium text-slate-600">{activeProject.sections.length}</span>
                      </div>
                      <div className="h-px bg-slate-50" />
                      <p className="text-xs text-slate-400 italic">This estimate is automatically linked to your account and accessible from any device.</p>
                   </div>
                 </div>
              </div>
            </div>
          </div>
        ) : null}

      </main>

      {/* Modals */}
      <NewProjectModal 
        isOpen={isNewProjectOpen} 
        onClose={() => setIsNewProjectOpen(false)} 
        onCreate={handleCreateProject}
      />
      
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        settings={activeProject?.settings || DEFAULT_SETTINGS} 
        onSave={(s) => updateActiveProject({ settings: s })} 
      />
    </div>
  );
};

export default App;