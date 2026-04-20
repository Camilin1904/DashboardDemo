import React from 'react';
import './GraphList.css';

interface Graph {
  id: string;
  title: string;
  type: string;
  dataPoints: any[];
}

interface GraphListProps {
  graphs: Graph[];
  selectedId?: string;
  onSelect: (graph: Graph) => void;
}

function GraphList({ graphs, selectedId, onSelect }: GraphListProps) {
  if (graphs.length === 0) {
    return <p className="no-graphs">No graphs yet</p>;
  }

  return (
    <ul className="graph-list">
      {graphs.map((graph) => (
        <li key={graph.id}>
          <button
            className={`graph-item ${selectedId === graph.id ? 'active' : ''}`}
            onClick={() => onSelect(graph)}
          >
            <div className="graph-title">{graph.title}</div>
            <div className="graph-type">{graph.type}</div>
            <div className="graph-points">{graph.dataPoints?.length || 0} points</div>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default GraphList;
