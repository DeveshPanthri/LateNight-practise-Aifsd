import React, { useState } from 'react';
import { Target } from 'lucide-react';

function JobRequirementForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    requiredSkills: '',
    minExperience: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      requiredSkills: formData.requiredSkills,
      minExperience: Number(formData.minExperience)
    });
  };

  return (
    <div className="card" style={{ borderTop: '3px solid var(--primary)' }}>
      <h2><Target size={20} /> Job Requirements</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Required Skills (comma separated)</label>
          <input 
            type="text" 
            required 
            value={formData.requiredSkills}
            onChange={e => setFormData({...formData, requiredSkills: e.target.value})}
            placeholder="e.g. React, Node.js"
          />
        </div>
        <div className="form-group">
          <label>Minimum Experience (Years)</label>
          <input 
            type="number" 
            required 
            min="0"
            value={formData.minExperience}
            onChange={e => setFormData({...formData, minExperience: e.target.value})}
            placeholder="2"
          />
        </div>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'AI is matching...' : 'Shortlist Candidates'}
        </button>
      </form>
    </div>
  );
}

export default JobRequirementForm;
