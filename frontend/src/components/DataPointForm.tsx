import React, { useState } from 'react';
import './DataPointForm.css';

interface DataPointFormProps {
  onSubmit: (name: string, value: string) => void;
}

function DataPointForm({ onSubmit }: DataPointFormProps) {
  const [name, setName] = useState('');
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !value.trim()) return;

    setLoading(true);
    try {
      await onSubmit(name, value);
      setName('');
      setValue('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="data-point-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Label *</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., January, Day 1"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="value">Value *</label>
        <input
          id="value"
          type="number"
          step="0.01"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter numeric value"
          required
        />
      </div>
      <button type="submit" className="btn btn-primary btn-small" disabled={loading}>
        {loading ? 'Adding...' : 'Add Data Point'}
      </button>
    </form>
  );
}

export default DataPointForm;
