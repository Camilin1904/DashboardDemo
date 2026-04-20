import React, { useState, useEffect } from 'react';
import './App.css';
import ProjectList from './components/ProjectList';
import ProjectForm from './components/ProjectForm';
import ProjectDetail from './components/ProjectDetail';
import api from './services/api';

interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  graphs: any[];
}

function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await api.get('/projects');
      setProjects(response.data);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (name: string, description: string) => {
    try {
      await api.post('/projects', { name, description });
      setShowForm(false);
      fetchProjects();
    } catch (error) {
      console.error('Failed to create project:', error);
    }
  };

  const handleDeleteProject = async (id: string) => {
    try {
      await api.delete(`/projects/${id}`);
      setSelectedProject(null);
      fetchProjects();
    } catch (error) {
      console.error('Failed to delete project:', error);
    }
  };

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    setShowForm(false);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📊 Dashboard Energia</h1>
        <p>Create and manage your data projects</p>
      </header>

      <div className="app-container">
        <div className="sidebar">
          <button
            className="btn btn-primary btn-new"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? '✕ Cancel' : '+ New Project'}
          </button>

          {showForm && (
            <ProjectForm onSubmit={handleCreateProject} />
          )}

          <ProjectList
            projects={projects}
            selectedId={selectedProject?.id}
            onSelect={handleSelectProject}
            loading={loading}
          />
        </div>

        <div className="main-content">
          {selectedProject && (
            <ProjectDetail
              project={selectedProject}
              onUpdate={fetchProjects}
              onDelete={handleDeleteProject}
            />
          )}
          {!selectedProject && !showForm && (
            <div className="empty-state">
              <div className="empty-icon">📁</div>
              <h2>No project selected</h2>
              <p>Create a new project or select one from the list to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
