import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CandidateForm from './components/CandidateForm';
import JobRequirementForm from './components/JobRequirementForm';
import CandidateList from './components/CandidateList';
import ShortlistedCandidates from './components/ShortlistedCandidates';
import { Sparkles } from 'lucide-react';
import './index.css';

const API_URL = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/api` 
  : 'http://localhost:5000/api';

function App() {
  const [candidates, setCandidates] = useState([]);
  const [shortlisted, setShortlisted] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const res = await axios.get(`${API_URL}/candidates`);
      setCandidates(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddCandidate = async (candidateData) => {
    try {
      await axios.post(`${API_URL}/candidates`, candidateData);
      fetchCandidates();
    } catch (err) {
      console.error(err);
    }
  };

  const handleShortlist = async (jobData) => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/match/ai/shortlist`, jobData);
      setShortlisted(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1><Sparkles size={36} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '10px' }} /> AI Candidate Matcher</h1>
        <p>Intelligent shortlisting powered by OpenRouter AI</p>
      </header>

      <div className="grid">
        <div className="left-panel">
          <CandidateForm onSubmit={handleAddCandidate} />
          <div style={{ marginTop: '2rem' }}>
            <JobRequirementForm onSubmit={handleShortlist} loading={loading} />
          </div>
        </div>
        <div className="right-panel">
          {shortlisted.length > 0 ? (
            <ShortlistedCandidates candidates={shortlisted} />
          ) : (
            <CandidateList candidates={candidates} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
