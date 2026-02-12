import React from 'react';
import { Project } from '../types';
import { Folder, User, Calendar, ArrowRight, Trash2, Box } from 'lucide-react';

interface ProjectListProps {
  projects: Project[];
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

const ProjectList: React.FC<ProjectListProps> = ({ projects, onSelect, onDelete }) => {
  if (projects.length === 0) {
    return (
      <div className="text-center py-24 bg-white rounded-[3rem] border border-slate-100 shadow-sm">
        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
          <Box size={40} />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">No Projects Found</h3>
        <p className="text-slate-500 mb-8 max-w-sm mx-auto">Create your first professional estimate to begin tracking customer data.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <div 
          key={project.id}
          className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
          onClick={() => onSelect(project.id)}
        >
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-brand-50 text-brand-600 rounded-2xl group-hover:bg-brand-600 group-hover:text-white transition-colors">
              <Folder size={24} />
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); onDelete(project.id); }}
              className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <h3 className="text-xl font-black text-slate-900 mb-1 group-hover:text-brand-600 transition-colors">
            {project.name}
          </h3>
          
          <div className="space-y-2 mb-6">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <User size={14} className="text-slate-400" />
              <span className="font-bold text-slate-700">{project.customerName}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Calendar size={14} />
              {new Date(project.updatedAt).toLocaleDateString()}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-50">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              {project.sections.length} Sections
            </span>
            <div className="flex items-center gap-1 text-brand-600 text-xs font-bold">
              Open Estimate <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectList;