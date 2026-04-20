import React, { useState, useEffect } from 'react';
import './ProjectDetail.css';
import GraphList from './GraphList';
import GraphForm from './GraphForm';
import GraphViewer from './GraphViewer';
import api from '../services/api';

interface Project {
  id: string;
  name: string;
  description: string;
  graphs: Graph[];
}

interface Graph {
  id: string;
  title: string;
  type: string;
  dataPoints: DataPoint[];
}

interface DataPoint {
  id: string;
  name: string;
  value: number;
  timestamp: string;
}

interface ProjectDetailProps {
  project: Project;
  onUpdate: () => void;
  onDelete: (id: string) => void;
}

function ProjectDetail({ project, onUpdate, onDelete }: ProjectDetailProps) {
  const [showGraphForm, setShowGraphForm] = useState(false);
  const [selectedGraph, setSelectedGraph] = useState<Graph | null>(null);
  const [projectData, setProjectData] = useState<Project>(project);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setProjectData(project);
    setSelectedGraph(null);
  }, [project]);

  const fetchProjectDetail = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/projects/${project.id}`);
      setProjectData(response.data);
    } catch (error) {
      console.error('Failed to fetch project details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateGraph = async (title: string, type: string) => {
    try {
      await api.post('/graphs', { title, type, projectId: project.id });
      setShowGraphForm(false);
      fetchProjectDetail();
    } catch (error) {
      console.error('Failed to create graph:', error);
    }
  };

  const handleDeleteGraph = async (graphId: string) => {
    try {
      await api.delete(`/graphs/${graphId}`);
      setSelectedGraph(null);
      fetchProjectDetail();
    } catch (error) {
      console.error('Failed to delete graph:', error);
    }
  };

  const handleDeleteProject = () => {
    if (window.confirm(`Delete project "${projectData.name}"? This cannot be undone.`)) {
      onDelete(project.id);
    }
  };

  return (
    <div className="project-detail">
      <div className="project-header">
        <div>
          <h2>{projectData.name}</h2>
          {projectData.description && <p className="description">{projectData.description}</p>}
          <p className="meta">Created: {new Date(projectData.createdAt || '').toLocaleDateString()}</p>
        </div>
        <button
          className="btn btn-danger"
          onClick={handleDeleteProject}
        >
          🗑️ Delete Project
        </button>
      </div>

      <div className="project-content">
        <div className="graphs-sidebar">
          <div className="graphs-header">
            <h3>Graphs ({projectData.graphs?.length || 0})</h3>
            <button
              className="btn btn-primary btn-small"
              onClick={() => setShowGraphForm(!showGraphForm)}
            >
              {showGraphForm ? '✕' : '+'}
            </button>
          </div>

          {showGraphForm && (
            <GraphForm onSubmit={handleCreateGraph} />
          )}

          <GraphList
            graphs={projectData.graphs || []}
            selectedId={selectedGraph?.id}
            onSelect={setSelectedGraph}
          />
        </div>

        <div className="graph-viewer-container">
          {selectedGraph ? (
            <GraphViewer
              graph={selectedGraph}
              onDelete={handleDeleteGraph}
              onUpdate={fetchProjectDetail}
            />
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📈</div>
              <h3>No graph selected</h3>
              <p>Create a new graph or select one from the list</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectDetail;
