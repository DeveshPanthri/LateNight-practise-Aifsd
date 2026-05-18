import React, { useState } from 'react';
import { UserPlus } from 'lucide-react';

function CandidateForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    skills: '',
    experience: '',
    bio: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      skills: formData.skills.split(',').map(s => s.trim()),
      experience: Number(formData.experience)
    };
    onSubmit(payload);
    setFormData({ name: '', email: '', skills: '', experience: '', bio: '' });
  };

  return (
    <div className="card">
      <h2><UserPlus size={20} /> Add Candidate</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input 
            type="text" 
            required 
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
            placeholder="e.g. Jane Doe"
          />
        </div>
        <div className="form-group">
          <label>Email Address</label>
          <input 
            type="email" 
            required 
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
            placeholder="jane@example.com"
          />
        </div>
        <div className="form-group">
          <label>Skills (comma separated)</label>
          <input 
            type="text" 
            required 
            value={formData.skills}
            onChange={e => setFormData({...formData, skills: e.target.value})}
            placeholder="React, Node.js, Python"
          />
        </div>
        <div className="form-group">
          <label>Experience (Years)</label>
          <input 
            type="number" 
            required 
            min="0"
            value={formData.experience}
            onChange={e => setFormData({...formData, experience: e.target.value})}
            placeholder="3"
          />
        </div>
        <div className="form-group">
          <label>Projects / Bio</label>
          <textarea 
            rows="3"
            value={formData.bio}
            onChange={e => setFormData({...formData, bio: e.target.value})}
            placeholder="Tell us about your projects or bio..."
          ></textarea>
        </div>
        <button type="submit" className="btn">Add Candidate</button>
      </form>
    </div>
  );
}

export default CandidateForm;
