import React from 'react';
import './ProjectList.css';

interface Project {
  id: string;
  name: string;
  description: string;
  graphs: any[];
}

interface ProjectListProps {
  projects: Project[];
  selectedId?: string;
  onSelect: (project: Project) => void;
  loading: boolean;
}

function ProjectList({ projects, selectedId, onSelect, loading }: ProjectListProps) {
  if (loading) {
    return (
      <div className="project-list">
        <p className="loading">Loading projects...</p>
      </div>
    );
  }

  return (
    <div className="project-list">
      <h3>Projects ({projects.length})</h3>
      {projects.length === 0 ? (
        <p className="no-projects">No projects yet</p>
      ) : (
        <ul>
          {projects.map((project) => (
            <li key={project.id}>
              <button
                className={`project-item ${selectedId === project.id ? 'active' : ''}`}
                onClick={() => onSelect(project)}
              >
                <div className="project-name">{project.name}</div>
                <div className="project-meta">
                  {project.graphs?.length || 0} graphs
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ProjectList;
