import React from 'react';
import { Users } from 'lucide-react';

function CandidateList({ candidates }) {
  return (
    <div className="card">
      <h2><Users size={20} /> All Candidates</h2>
      {candidates.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>No candidates added yet.</p>
      ) : (
        <div>
          {candidates.map((c, i) => (
            <div key={i} className="candidate-item">
              <div className="candidate-header">
                <h3>{c.name}</h3>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{c.experience} yrs exp</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{c.email}</p>
              <div className="skills-list">
                {c.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CandidateList;
