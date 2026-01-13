
import React, { useState, useEffect } from 'react';
import { Project } from './types';
import { storageService } from './services/storage';
import Dashboard from './components/Dashboard';
import Editor from './components/Editor';

const App: React.FC = () => {
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    setProjects(storageService.getProjects());
  }, []);

  const handleCreateProject = () => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      title: 'New Vetting Project',
      propertyDescription: '',
      location: '',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      entries: []
    };
    storageService.saveProject(newProject);
    setProjects(storageService.getProjects());
    setCurrentProjectId(newProject.id);
  };

  const handleSelectProject = (id: string) => {
    setCurrentProjectId(id);
  };

  const handleBackToDashboard = () => {
    setCurrentProjectId(null);
    setProjects(storageService.getProjects());
  };

  const currentProject = projects.find(p => p.id === currentProjectId);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {currentProject ? (
        <Editor 
          project={currentProject} 
          onBack={handleBackToDashboard} 
          onSave={(p) => {
            storageService.saveProject(p);
            setProjects(storageService.getProjects());
          }} 
        />
      ) : (
        <Dashboard 
          projects={projects} 
          onCreate={handleCreateProject} 
          onSelect={handleSelectProject} 
          onDelete={(id) => {
            storageService.deleteProject(id);
            setProjects(storageService.getProjects());
          }}
        />
      )}
    </div>
  );
};

export default App;
