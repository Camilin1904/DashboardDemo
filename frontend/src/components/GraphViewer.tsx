import React, { useState } from 'react';
import {
  LineChart,
  BarChart,
  AreaChart,
  Line,
  Bar,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import './GraphViewer.css';
import DataPointForm from './DataPointForm';
import api from '../services/api';

interface DataPoint {
  id: string;
  name: string;
  value: number;
  timestamp: string;
}

interface Graph {
  id: string;
  title: string;
  type: string;
  dataPoints: DataPoint[];
}

interface GraphViewerProps {
  graph: Graph;
  onDelete: (id: string) => void;
  onUpdate: () => void;
}

function GraphViewer({ graph, onDelete, onUpdate }: GraphViewerProps) {
  const [showForm, setShowForm] = useState(false);

  const handleAddDataPoint = async (name: string, value: string) => {
    try {
      await api.post('/data-points', {
        name,
        value: parseFloat(value),
        graphId: graph.id,
      });
      setShowForm(false);
      onUpdate();
    } catch (error) {
      console.error('Failed to add data point:', error);
    }
  };

  const handleDeleteGraph = () => {
    if (window.confirm(`Delete graph "${graph.title}"?`)) {
      onDelete(graph.id);
    }
  };

  const sortedData = [...(graph.dataPoints || [])].sort((a, b) => 
    new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );

  const chartData = sortedData.map((dp) => ({
    name: dp.name,
    value: dp.value,
  }));

  const renderChart = () => {
    const config = {
      width: '100%',
      height: 400,
      data: chartData,
      margin: { top: 5, right: 30, left: 0, bottom: 5 },
    };

    const commonProps = {
      dataKey: 'value',
      stroke: '#667eea',
      fill: '#667eea',
      isAnimationActive: true,
    };

    switch (graph.type) {
      case 'bar':
        return (
          <ResponsiveContainer {...config}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar {...commonProps} name="Value" />
            </BarChart>
          </ResponsiveContainer>
        );
      case 'area':
        return (
          <ResponsiveContainer {...config}>
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area {...commonProps} type="monotone" name="Value" />
            </AreaChart>
          </ResponsiveContainer>
        );
      default: // line
        return (
          <ResponsiveContainer {...config}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line {...commonProps} type="monotone" name="Value" />
            </LineChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <div className="graph-viewer">
      <div className="graph-header">
        <div>
          <h3>{graph.title}</h3>
          <p className="graph-type-label">Type: {graph.type}</p>
        </div>
        <button className="btn btn-danger btn-small" onClick={handleDeleteGraph}>
          Delete Graph
        </button>
      </div>

      <div className="chart-container">
        {chartData.length > 0 ? renderChart() : <p className="no-data">No data points yet</p>}
      </div>

      <div className="data-points-section">
        <div className="section-header">
          <h4>Data Points ({chartData.length})</h4>
          <button
            className="btn btn-primary btn-small"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? '✕' : '+'}
          </button>
        </div>

        {showForm && (
          <DataPointForm onSubmit={handleAddDataPoint} />
        )}

        <div className="data-points-list">
          {sortedData.length === 0 ? (
            <p className="no-points">No data points. Add one to get started!</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Label</th>
                  <th>Value</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {sortedData.map((dp) => (
                  <tr key={dp.id}>
                    <td>{dp.name}</td>
                    <td className="value">{dp.value}</td>
                    <td>{new Date(dp.timestamp).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default GraphViewer;
