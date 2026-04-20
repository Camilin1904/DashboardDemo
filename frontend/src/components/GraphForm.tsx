import React, { useState } from 'react';
import './GraphForm.css';

interface GraphFormProps {
  onSubmit: (title: string, type: string) => void;
}

function GraphForm({ onSubmit }: GraphFormProps) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('line');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    try {
      await onSubmit(title, type);
      setTitle('');
      setType('line');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="graph-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Graph Title *</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter graph title"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="type">Chart Type</label>
        <select
          id="type"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="line">Line Chart</option>
          <option value="bar">Bar Chart</option>
          <option value="area">Area Chart</option>
        </select>
      </div>
      <button type="submit" className="btn btn-primary btn-small" disabled={loading}>
        {loading ? 'Creating...' : 'Create Graph'}
      </button>
    </form>
  );
}

export default GraphForm;
