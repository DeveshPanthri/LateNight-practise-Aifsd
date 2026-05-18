import React from 'react';
import { Star, CheckCircle } from 'lucide-react';

function ShortlistedCandidates({ candidates }) {
  return (
    <div className="card" style={{ borderColor: 'var(--success)' }}>
      <h2><Star size={20} color="var(--success)" /> AI Shortlisted Results</h2>
      
      {candidates.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>No matching candidates found.</p>
      ) : (
        <div>
          {candidates.map((c, i) => (
            <div key={i} className="candidate-item" style={{ animation: `fadeIn 0.5s ease-out ${i * 0.1}s both` }}>
              <div className="candidate-header">
                <h3>{i + 1}. {c.name}</h3>
                <div className="match-score">
                  {c.matchScore}% Match
                </div>
              </div>
              
              <div className="skills-list" style={{ marginTop: '0.5rem' }}>
                {c.skills.map((skill, idx) => {
                  const isMatched = c.matchedSkills && c.matchedSkills.some(s => s.toLowerCase() === skill.toLowerCase());
                  return (
                    <span 
                      key={idx} 
                      className="skill-tag"
                      style={isMatched ? { borderColor: 'var(--success)', color: 'var(--success)' } : {}}
                    >
                      {isMatched && <CheckCircle size={10} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />}
                      {skill}
                    </span>
                  );
                })}
              </div>

              {c.aiExplanation && (
                <div className="ai-recommendation">
                  <strong>AI Insights:</strong> {c.aiExplanation}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ShortlistedCandidates;
